import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type NextFunction, type Request, type Response } from 'express';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const CSRF_SECRET =
  process.env.CSRF_SECRET?.trim() || crypto.randomBytes(32).toString('hex');
const RECIPIENT_EMAIL =
  process.env.ENQUIRY_RECIPIENT_EMAIL?.trim() || 'sam.obliterate@outlook.com';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim()
  );
}

function createCsrfToken(): string {
  const issuedAt = Date.now().toString();
  const nonce = crypto.randomBytes(16).toString('hex');
  const payload = `${issuedAt}.${nonce}`;
  const signature = crypto
    .createHmac('sha256', CSRF_SECRET)
    .update(payload)
    .digest('hex');
  return `${payload}.${signature}`;
}

function verifyCsrfToken(token: string | undefined): boolean {
  if (!token || typeof token !== 'string' || token.length > 200) {
    return false;
  }
  const parts = token.split('.');
  if (parts.length !== 3) {
    return false;
  }
  const [issuedAtStr, nonce, providedSig] = parts;
  if (!issuedAtStr || !nonce || !providedSig || !/^[a-f0-9]+$/i.test(providedSig)) {
    return false;
  }
  const issuedAt = Number(issuedAtStr);
  if (!Number.isFinite(issuedAt)) {
    return false;
  }
  const ageMs = Date.now() - issuedAt;
  if (ageMs < 0 || ageMs > 2 * 60 * 60 * 1000) {
    return false;
  }
  const expectedSig = crypto
    .createHmac('sha256', CSRF_SECRET)
    .update(`${issuedAtStr}.${nonce}`)
    .digest('hex');

  const providedBuf = Buffer.from(providedSig, 'hex');
  const expectedBuf = Buffer.from(expectedSig, 'hex');
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

function sanitizeSingleLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value
    .replace(/[\r\n\t\x00-\x1F\x7F]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function sanitizeMultiline(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, maxLen);
}

function isSameOriginRequest(req: Request): boolean {
  const origin = req.get('origin');
  const forwardedHost = req.get('x-forwarded-host');
  const host = (forwardedHost || req.get('host') || '').split(',')[0].trim();

  if (!origin) {
    return req.get('x-requested-with') === 'XMLHttpRequest';
  }
  if (!host) {
    return false;
  }
  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host === host;
  } catch {
    return false;
  }
}

function getClientIp(req: Request): string {
  const forwarded = req.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetAt <= now) {
      rateLimitStore.delete(key);
    }
  }
  const existing = rateLimitStore.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (existing.count >= RATE_LIMIT_MAX) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }
  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

const ALLOWED_SERVICE_FOCUS = new Set([
  'Domestic Plumbing',
  'Drainage & Stormwater',
  '5.5-Tonne Excavator Work',
  'Plumbing + Drainage + Excavation',
]);

const ALLOWED_PROJECT_TYPES = new Set([
  'New Home Build',
  'Underslab & Rough-In',
  'Stormwater / Sewer / CCTV',
  'Site Works / Trenching',
  'Other Residential Project',
]);

const ALLOWED_EXCAVATION = new Set([
  'Yes — 5.5-tonne excavator required',
  'Unsure — advise based on site',
  'No excavation required',
]);

const ALLOWED_CONTACT_PREFERENCE = new Set(['Phone Call', 'Text Message (SMS)', 'Email']);

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/csrf-token', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({ token: createCsrfToken() });
  });

  app.get('/api/enquiry-config', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      smtpConfigured: isSmtpConfigured(),
      recipientDisplay: RECIPIENT_EMAIL,
    });
  });

  app.post('/api/enquiry', async (req: Request, res: Response) => {
    if (!isSameOriginRequest(req)) {
      res.status(403).json({ ok: false, message: 'Request origin is not permitted.' });
      return;
    }

    const csrfToken = req.get('x-csrf-token');
    if (!verifyCsrfToken(csrfToken)) {
      res.status(403).json({
        ok: false,
        message: 'Security token expired. Refresh the page and try again.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;

    // Honeypot check
    if (typeof body.website === 'string' && body.website.trim() !== '') {
      res.status(400).json({ ok: false, message: 'Invalid submission.' });
      return;
    }

    const clientIp = getClientIp(req);
    const rate = checkRateLimit(clientIp);
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      res.status(429).json({
        ok: false,
        message: 'Too many enquiries submitted recently. Please call or text 0430 230 198 directly.',
      });
      return;
    }

    const fullName = sanitizeSingleLine(body.fullName, 100);
    const phone = sanitizeSingleLine(body.phone, 40);
    const email = sanitizeSingleLine(body.email, 120);
    const projectLocation = sanitizeSingleLine(body.projectLocation, 120);
    const serviceFocus = sanitizeSingleLine(body.serviceFocus, 80);
    const projectType = sanitizeSingleLine(body.projectType, 80);
    const excavationRequirement = sanitizeSingleLine(body.excavationRequirement, 80);
    const preferredContact = sanitizeSingleLine(body.preferredContact, 40);
    const projectDescription = sanitizeMultiline(body.projectDescription, 2500);

    const errors: Record<string, string> = {};
    if (fullName.length < 2) {
      errors.fullName = 'Please enter your name.';
    }
    if (!/^[+0-9()\-\s]{8,25}$/.test(phone)) {
      errors.phone = 'Please enter a valid Australian contact number.';
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      errors.email = 'Please enter a valid email address or leave blank.';
    }
    if (projectLocation.length < 2) {
      errors.projectLocation = 'Please enter your project suburb or area.';
    }
    if (!ALLOWED_SERVICE_FOCUS.has(serviceFocus)) {
      errors.serviceFocus = 'Please select a primary service.';
    }
    if (!ALLOWED_PROJECT_TYPES.has(projectType)) {
      errors.projectType = 'Please select a project stage or type.';
    }
    if (!ALLOWED_EXCAVATION.has(excavationRequirement)) {
      errors.excavationRequirement = 'Please select an excavation option.';
    }
    if (!ALLOWED_CONTACT_PREFERENCE.has(preferredContact)) {
      errors.preferredContact = 'Please select a preferred reply method.';
    }
    if (projectDescription.length < 10) {
      errors.projectDescription = 'Please briefly describe your plumbing, drainage or excavation scope.';
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        ok: false,
        message: 'Please check the highlighted fields before sending.',
        errors,
      });
      return;
    }

    if (!isSmtpConfigured()) {
      res.status(503).json({
        ok: false,
        smtpConfigured: false,
        message:
          'Direct email delivery is not configured on this server. Your details are validated — click Email Sam or Text 0430 230 198 below to send immediately without retyping.',
      });
      return;
    }

    try {
      const smtpPort = Number(process.env.SMTP_PORT) || 587;
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const fromAddress = process.env.SMTP_FROM?.trim() || process.env.SMTP_USER;
      const plainTextBody = [
        'New Project Enquiry — Obliterate Plumbing & Drainage',
        '======================================================',
        `Name: ${fullName}`,
        `Phone: ${phone}`,
        `Email: ${email || 'Not provided'}`,
        `Suburb / Location: ${projectLocation}`,
        `Service Needed: ${serviceFocus}`,
        `Project Type: ${projectType}`,
        `5.5t Excavator Needed: ${excavationRequirement}`,
        `Preferred Contact Method: ${preferredContact}`,
        '',
        'Project Details:',
        projectDescription,
      ].join('\n');

      await transporter.sendMail({
        from: fromAddress,
        to: RECIPIENT_EMAIL,
        replyTo: email || undefined,
        subject: `Website Enquiry: ${serviceFocus} — ${projectLocation} (${fullName})`,
        text: plainTextBody,
      });

      res.json({
        ok: true,
        smtpConfigured: true,
        message: `Enquiry sent to ${RECIPIENT_EMAIL}. Sam will respond via ${preferredContact}.`,
      });
    } catch (err) {
      console.error('Failed to dispatch enquiry email:', err);
      res.status(502).json({
        ok: false,
        smtpConfigured: true,
        message:
          'Unable to dispatch via mail server right now. Please call or text 0430 230 198 or use Email Sam below.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        maxAge: '7d',
        index: false,
      })
    );
    app.get('*', (req: Request, res: Response, next: NextFunction) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Obliterate Plumbing & Drainage server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
