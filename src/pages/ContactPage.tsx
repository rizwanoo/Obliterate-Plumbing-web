import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BorderlessCta } from '../components/BorderlessCta';
import { BUSINESS, MEDIA } from '../data/obliterateData';

interface EnquiryFormState {
  fullName: string;
  phone: string;
  email: string;
  projectLocation: string;
  serviceFocus: string;
  projectType: string;
  excavationRequirement: string;
  preferredContact: string;
  projectDescription: string;
  website: string; // honeypot
}

const SERVICE_OPTIONS = [
  'Domestic Plumbing',
  'Drainage & Stormwater',
  '5.5-Tonne Excavator Work',
  'Plumbing + Drainage + Excavation',
] as const;

const PROJECT_STAGE_OPTIONS = [
  'New Home Build',
  'Underslab & Rough-In',
  'Stormwater / Sewer / CCTV',
  'Site Works / Trenching',
  'Other Residential Project',
] as const;

const EXCAVATION_OPTIONS = [
  'Yes — 5.5-tonne excavator required',
  'Unsure — advise based on site',
  'No excavation required',
] as const;

const CONTACT_METHOD_OPTIONS = ['Phone Call', 'Text Message (SMS)', 'Email'] as const;

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service');

  const [form, setForm] = useState<EnquiryFormState>({
    fullName: '',
    phone: '',
    email: '',
    projectLocation: '',
    serviceFocus: SERVICE_OPTIONS.includes(initialService as (typeof SERVICE_OPTIONS)[number])
      ? (initialService as string)
      : 'Plumbing + Drainage + Excavation',
    projectType: 'New Home Build',
    excavationRequirement: 'Yes — 5.5-tonne excavator required',
    preferredContact: 'Phone Call',
    projectDescription: '',
    website: '',
  });

  const [csrfToken, setCsrfToken] = useState('');
  const [smtpConfigured, setSmtpConfigured] = useState<boolean | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [statusKind, setStatusKind] = useState<'idle' | 'success' | 'fallback' | 'error'>(
    'idle'
  );
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (
      initialService &&
      SERVICE_OPTIONS.includes(initialService as (typeof SERVICE_OPTIONS)[number])
    ) {
      setForm((prev) => ({ ...prev, serviceFocus: initialService }));
    }
  }, [initialService]);

  useEffect(() => {
    let active = true;

    async function loadFormConfig() {
      try {
        const [csrfRes, configRes] = await Promise.all([
          fetch('/api/csrf-token', { cache: 'no-store' }),
          fetch('/api/enquiry-config', { cache: 'no-store' }),
        ]);

        if (!active) return;

        if (csrfRes.ok) {
          const csrfData = (await csrfRes.json()) as { token?: string };
          if (csrfData.token) setCsrfToken(csrfData.token);
        }
        if (configRes.ok) {
          const cfg = (await configRes.json()) as { smtpConfigured?: boolean };
          setSmtpConfigured(Boolean(cfg.smtpConfigured));
        }
      } catch {
        if (active) {
          setSmtpConfigured(false);
        }
      }
    }

    loadFormConfig();
    return () => {
      active = false;
    };
  }, []);

  const buildMailtoHref = (): string => {
    const subject = encodeURIComponent(
      `Project Enquiry: ${form.serviceFocus} — ${form.projectLocation || 'Queensland'}`
    );
    const body = encodeURIComponent(
      [
        `Hi Sam,`,
        ``,
        `Name: ${form.fullName}`,
        `Phone: ${form.phone}`,
        `Email: ${form.email || 'Not provided'}`,
        `Suburb / Location: ${form.projectLocation}`,
        `Service Focus: ${form.serviceFocus}`,
        `Project Type: ${form.projectType}`,
        `5.5t Excavator: ${form.excavationRequirement}`,
        `Preferred Contact: ${form.preferredContact}`,
        ``,
        `Project Details:`,
        form.projectDescription,
      ].join('\n')
    );
    return `mailto:${BUSINESS.email}?subject=${subject}&body=${body}`;
  };

  const buildSmsHref = (): string => {
    const summary = `Hi Sam, enquiry from ${form.fullName || 'Client'} (${
      form.projectLocation || 'QLD'
    }) for ${form.serviceFocus}. ${form.projectDescription.slice(0, 180)}`;
    return `sms:${BUSINESS.phoneInternational}?body=${encodeURIComponent(summary)}`;
  };

  const validateClientSide = (): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name.';
    }
    if (!/^[+0-9()\-\s]{8,25}$/.test(form.phone.trim())) {
      errs.phone = 'Please enter a valid contact phone number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errs.email = 'Please enter a valid email address or leave blank.';
    }
    if (form.projectLocation.trim().length < 2) {
      errs.projectLocation = 'Please enter your suburb or project area.';
    }
    if (form.projectDescription.trim().length < 10) {
      errs.projectDescription =
        'Please briefly describe your build, drainage scope or trenching needs.';
    }
    return errs;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage('');
    setStatusKind('idle');

    const localErrors = validateClientSide();
    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setStatusKind('error');
      setStatusMessage('Please review the highlighted fields below.');
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      let token = csrfToken;
      if (!token) {
        const tokenRes = await fetch('/api/csrf-token', { cache: 'no-store' });
        if (tokenRes.ok) {
          const data = (await tokenRes.json()) as { token?: string };
          token = data.token || '';
          setCsrfToken(token);
        }
      }

      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRF-Token': token,
        },
        body: JSON.stringify(form),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        smtpConfigured?: boolean;
        message?: string;
        errors?: Record<string, string>;
      };

      if (res.ok && payload.ok) {
        setStatusKind('success');
        setStatusMessage(
          payload.message ||
            `Enquiry sent directly to ${BUSINESS.email}. Sam will get back to you soon.`
        );
      } else if (res.status === 503 || payload.smtpConfigured === false) {
        setSmtpConfigured(false);
        setStatusKind('fallback');
        setStatusMessage(
          payload.message ||
            'Automated server email relay is not configured in this environment. Use the pre-filled Email Sam or Text Sam actions below to send your enquiry straight from your device.'
        );
      } else {
        if (payload.errors) {
          setFieldErrors(payload.errors);
        }
        setStatusKind('error');
        setStatusMessage(
          payload.message ||
            'Unable to process your request right now. Please call or text 0430 230 198.'
        );
      }
    } catch {
      setStatusKind('fallback');
      setStatusMessage(
        'Could not reach the relay endpoint. Click Email Sam or Text Sam below to send your pre-filled enquiry directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* 1. COMPACT FULL-BLEED CONTACT HEADER */}
      <section className="relative min-h-[54vh] flex flex-col justify-end bg-[#172736] text-white overflow-hidden">
        <img
          src={MEDIA.excavator.fleetUteTruck}
          alt="Obliterate Plumbing & Drainage ute, flatbed truck and Yanmar 5.5t excavator"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#172736]/94 via-[#172736]/65 to-[#172736]/80"
        />

        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-12 lg:pb-14">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E98A3A] mb-3 tabular-nums">
            {BUSINESS.locationFull} &nbsp;·&nbsp; QBCC {BUSINESS.qbccLicence}
          </p>
          <h1 className="text-4xl sm:text-6xl font-extrabold leading-[1.06] text-white max-w-3xl">
            Contact &amp; Project Quote.
          </h1>
          <p className="mt-4 text-base sm:text-xl text-[#EBECEA]/90 max-w-2xl leading-relaxed">
            Direct access to {BUSINESS.ownerFirstName} for residential construction plumbing,
            underground drainage, CCTV pipe inspections and 5.5-tonne excavator work.
          </p>
        </div>
      </section>

      {/* 2. TWO-COLUMN ARCHITECTURAL CONTACT & FORM SPREAD */}
      <section className="bg-[#FAF9F5] py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            {/* LEFT COLUMN: VERIFIED DIRECT LINES & CREDENTIALS */}
            <div className="lg:col-span-5 space-y-10">
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D94735]">
                  Fastest Response
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#29323A] leading-tight">
                  Call, text plans, or send scope details direct.
                </h2>
                <p className="text-base text-[#424950] leading-relaxed">
                  On site most mornings operating machinery or coordinating rough-ins. Call or
                  text {BUSINESS.phoneDisplay} for quick turnaround on pricing and availability.
                </p>
              </div>

              <div className="space-y-6 border-t border-[#AEB8C1] pt-6">
                <div>
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#424950] mb-1">
                    Mobile · Owner ({BUSINESS.ownerFirstName})
                  </span>
                  <a
                    href={BUSINESS.telHref}
                    className="text-2xl sm:text-3xl font-extrabold text-[#29323A] hover:text-[#D94735] transition-colors tabular-nums"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                  <div className="mt-2 flex flex-wrap gap-x-8 gap-y-1">
                    <BorderlessCta href={BUSINESS.telHref} tone="primer">
                      Call Obliterate
                    </BorderlessCta>
                    <BorderlessCta href={BUSINESS.smsHref} tone="pvc">
                      Text About Your Project
                    </BorderlessCta>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#AEB8C1]/55">
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#424950] mb-1">
                    Direct Email
                  </span>
                  <a
                    href={BUSINESS.mailtoHref}
                    className="text-lg sm:text-xl font-bold text-[#29323A] hover:text-[#2867B2] transition-colors break-all"
                  >
                    {BUSINESS.email}
                  </a>
                  <div className="mt-2">
                    <BorderlessCta href={BUSINESS.mailtoHref} tone="charcoal">
                      Email Sam
                    </BorderlessCta>
                  </div>
                </div>
              </div>

              {/* Verified Credentials Table — Zero Cards, Pure Hairlines */}
              <div className="border-t border-[#AEB8C1] pt-6 space-y-3 text-sm">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#2867B2] pb-2">
                  Verified Registration &amp; Base
                </h3>
                <div className="flex justify-between gap-4 py-2 border-b border-[#AEB8C1]/40">
                  <span className="text-[#424950]">Legal Entity</span>
                  <span className="font-semibold text-[#29323A] text-right">
                    {BUSINESS.legalEntity}
                  </span>
                </div>
                <div className="flex justify-between gap-4 py-2 border-b border-[#AEB8C1]/40 tabular-nums">
                  <span className="text-[#424950]">ABN / ACN</span>
                  <span className="font-semibold text-[#29323A] text-right">
                    {BUSINESS.abn} / {BUSINESS.acn}
                  </span>
                </div>
                <div className="flex justify-between gap-4 py-2 border-b border-[#AEB8C1]/40 tabular-nums">
                  <span className="text-[#424950]">QBCC Licence</span>
                  <span className="font-semibold text-[#29323A] text-right">
                    #{BUSINESS.qbccLicence} ({BUSINESS.qbccClass})
                  </span>
                </div>
                <div className="flex justify-between gap-4 py-2 border-b border-[#AEB8C1]/40">
                  <span className="text-[#424950]">Based In</span>
                  <span className="font-semibold text-[#29323A] text-right">
                    {BUSINESS.locationFull}
                  </span>
                </div>
                <div className="flex justify-between gap-4 py-2">
                  <span className="text-[#424950]">Recent Builds</span>
                  <a
                    href={BUSINESS.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#2867B2] hover:text-[#D94735] transition-colors text-right"
                  >
                    Official Facebook Page ↗
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: ARCHITECTURAL ENQUIRY FORM */}
            <div id="quote-form" className="scroll-mt-28 lg:col-span-7 lg:pl-8 lg:border-l border-[#AEB8C1]/55">
              <div className="space-y-3 pb-8 border-b border-[#AEB8C1]">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2867B2]">
                  Project Brief
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#29323A]">
                  Request a Site Quote
                </h2>
                <p className="text-sm sm:text-base text-[#424950]">
                  Tell us your suburb, build stage, and whether excavation or CCTV inspection is
                  required.
                </p>
              </div>

              {smtpConfigured === false && statusKind === 'idle' && (
                <div
                  role="note"
                  className="mt-6 py-4 border-l-2 border-[#2867B2] pl-4 text-sm text-[#424950]"
                >
                  Direct SMTP mail relay is not configured on this preview server — submitting
                  below validates your scope and prepares a one-click{' '}
                  <strong className="text-[#29323A]">Email Sam</strong> or{' '}
                  <strong className="text-[#29323A]">Text Sam</strong> message with all details
                  pre-filled.
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-7">
                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Leave blank</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-bold uppercase tracking-[0.12em] text-[#29323A]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      maxLength={100}
                      placeholder="e.g. Jordan Miller"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className={`ob-input ${fieldErrors.fullName ? 'ob-input--error' : ''}`}
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1.5 text-xs font-semibold text-[#D94735]">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold uppercase tracking-[0.12em] text-[#29323A]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      maxLength={40}
                      placeholder="e.g. 0412 345 678"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={`ob-input tabular-nums ${
                        fieldErrors.phone ? 'ob-input--error' : ''
                      }`}
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1.5 text-xs font-semibold text-[#D94735]">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold uppercase tracking-[0.12em] text-[#29323A]"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      maxLength={120}
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={`ob-input ${fieldErrors.email ? 'ob-input--error' : ''}`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs font-semibold text-[#D94735]">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="projectLocation"
                      className="block text-xs font-bold uppercase tracking-[0.12em] text-[#29323A]"
                    >
                      Suburb / Site Location *
                    </label>
                    <input
                      id="projectLocation"
                      name="projectLocation"
                      type="text"
                      required
                      maxLength={120}
                      placeholder="e.g. Chandler, Capalaba, Carindale"
                      value={form.projectLocation}
                      onChange={(e) =>
                        setForm({ ...form, projectLocation: e.target.value })
                      }
                      className={`ob-input ${
                        fieldErrors.projectLocation ? 'ob-input--error' : ''
                      }`}
                    />
                    {fieldErrors.projectLocation && (
                      <p className="mt-1.5 text-xs font-semibold text-[#D94735]">
                        {fieldErrors.projectLocation}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="serviceFocus"
                      className="block text-xs font-bold uppercase tracking-[0.12em] text-[#29323A]"
                    >
                      Service Required *
                    </label>
                    <select
                      id="serviceFocus"
                      name="serviceFocus"
                      value={form.serviceFocus}
                      onChange={(e) => setForm({ ...form, serviceFocus: e.target.value })}
                      className="ob-input bg-transparent cursor-pointer"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-xs font-bold uppercase tracking-[0.12em] text-[#29323A]"
                    >
                      Build Stage / Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={form.projectType}
                      onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                      className="ob-input bg-transparent cursor-pointer"
                    >
                      {PROJECT_STAGE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="excavationRequirement"
                      className="block text-xs font-bold uppercase tracking-[0.12em] text-[#29323A]"
                    >
                      5.5-Tonne Excavator Requirement *
                    </label>
                    <select
                      id="excavationRequirement"
                      name="excavationRequirement"
                      value={form.excavationRequirement}
                      onChange={(e) =>
                        setForm({ ...form, excavationRequirement: e.target.value })
                      }
                      className="ob-input bg-transparent cursor-pointer"
                    >
                      {EXCAVATION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="preferredContact"
                      className="block text-xs font-bold uppercase tracking-[0.12em] text-[#29323A]"
                    >
                      Preferred Reply Method *
                    </label>
                    <select
                      id="preferredContact"
                      name="preferredContact"
                      value={form.preferredContact}
                      onChange={(e) =>
                        setForm({ ...form, preferredContact: e.target.value })
                      }
                      className="ob-input bg-transparent cursor-pointer"
                    >
                      {CONTACT_METHOD_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="projectDescription"
                    className="block text-xs font-bold uppercase tracking-[0.12em] text-[#29323A]"
                  >
                    Project Scope &amp; Timeline *
                  </label>
                  <textarea
                    id="projectDescription"
                    name="projectDescription"
                    required
                    rows={4}
                    maxLength={2500}
                    placeholder="Briefly describe your underslab, rough-in, stormwater drainage, retaining wall ag-line, CCTV check or excavation requirements..."
                    value={form.projectDescription}
                    onChange={(e) =>
                      setForm({ ...form, projectDescription: e.target.value })
                    }
                    className={`ob-input resize-y ${
                      fieldErrors.projectDescription ? 'ob-input--error' : ''
                    }`}
                  />
                  {fieldErrors.projectDescription && (
                    <p className="mt-1.5 text-xs font-semibold text-[#D94735]">
                      {fieldErrors.projectDescription}
                    </p>
                  )}
                </div>

                <div aria-live="polite" className="space-y-4">
                  {statusMessage && (
                    <div
                      className={`py-4 pl-4 border-l-2 text-sm leading-relaxed ${
                        statusKind === 'success'
                          ? 'border-[#2867B2] text-[#29323A]'
                          : statusKind === 'fallback'
                          ? 'border-[#E98A3A] text-[#29323A]'
                          : 'border-[#D94735] text-[#D94735] font-medium'
                      }`}
                    >
                      <p>{statusMessage}</p>
                    </div>
                  )}

                  {statusKind === 'fallback' && (
                    <div className="flex flex-wrap gap-x-8 gap-y-2 pt-1">
                      <BorderlessCta href={buildMailtoHref()} tone="primer">
                        Send Pre-Filled Email To Sam
                      </BorderlessCta>
                      <BorderlessCta href={buildSmsHref()} tone="pvc">
                        Send Pre-Filled Text (SMS)
                      </BorderlessCta>
                      <BorderlessCta href={BUSINESS.telHref} tone="charcoal">
                        Call {BUSINESS.phoneDisplay}
                      </BorderlessCta>
                    </div>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-8">
                  <BorderlessCta type="submit" disabled={submitting} tone="primer">
                    {submitting ? 'Validating Enquiry...' : 'Submit Project Enquiry'}
                  </BorderlessCta>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
