import { Link } from 'react-router-dom';
import { BUSINESS, MEDIA } from '../data/obliterateData';
import { BorderlessCta } from './BorderlessCta';

export function Footer() {
  return (
    <footer className="bg-[#20354A] text-white border-t border-[#AEB8C1]/25">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <Link
              to="/"
              className="inline-block focus-visible:outline-2 focus-visible:outline-[#E98A3A] focus-visible:outline-offset-4"
            >
              <img
                src={MEDIA.logo.transparent}
                alt="Obliterate Plumbing & Drainage"
                className="h-20 sm:h-24 w-auto object-contain drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
              />
            </Link>
            <p className="text-[#EBECEA]/85 text-base leading-relaxed max-w-md">
              {BUSINESS.slogan}. Domestic residential plumbing, stormwater and sewer
              drainage, post-slab CCTV pipe inspections, and in-house 5.5-tonne Yanmar
              excavator works based in {BUSINESS.locationFull}.
            </p>
            <div className="pt-1 text-xs uppercase tracking-[0.12em] text-[#AEB8C1] space-y-1.5 tabular-nums">
              <p className="text-white font-semibold">{BUSINESS.legalEntity}</p>
              <p>
                ABN {BUSINESS.abn} &nbsp;|&nbsp; ACN {BUSINESS.acn}
              </p>
              <p>
                QBCC Licence #{BUSINESS.qbccLicence} ({BUSINESS.qbccClass})
              </p>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#E98A3A]">
              Explore
            </h2>
            <ul className="space-y-3 text-sm font-medium text-[#EBECEA]/90">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/plumbing-drainage"
                  className="hover:text-white transition-colors"
                >
                  Domestic Plumbing
                </Link>
              </li>
              <li>
                <Link
                  to="/plumbing-drainage#drainage"
                  className="hover:text-white transition-colors"
                >
                  Stormwater, Sewer &amp; CCTV
                </Link>
              </li>
              <li>
                <Link
                  to="/excavation-projects"
                  className="hover:text-white transition-colors"
                >
                  5.5-Tonne Excavator &amp; Fleet
                </Link>
              </li>
              <li>
                <Link
                  to="/excavation-projects#about-sam"
                  className="hover:text-white transition-colors"
                >
                  About Sam &amp; Our Brand
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Quote Request
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#E98A3A]">
              Direct Contact
            </h2>
            <div className="space-y-2 text-sm text-[#EBECEA]/90">
              <p>
                Base: <span className="text-white">{BUSINESS.locationFull}</span>
              </p>
              <p>
                Owner: <span className="text-white">{BUSINESS.ownerFirstName}</span>
              </p>
              <p className="tabular-nums">
                Phone:{' '}
                <a
                  href={BUSINESS.telHref}
                  className="text-white font-semibold hover:text-[#E98A3A] transition-colors"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href={BUSINESS.mailtoHref}
                  className="text-white font-semibold hover:text-[#E98A3A] transition-colors break-all"
                >
                  {BUSINESS.email}
                </a>
              </p>
            </div>
            <div className="pt-3 flex flex-wrap gap-x-6 gap-y-1">
              <BorderlessCta href={BUSINESS.telHref} tone="light">
                Call Sam
              </BorderlessCta>
              <BorderlessCta href={BUSINESS.facebookUrl} external tone="light">
                Facebook
              </BorderlessCta>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#AEB8C1] tracking-wide">
          <p>
            © {new Date().getFullYear()} {BUSINESS.legalEntity}. All rights reserved.
          </p>
          <p className="tabular-nums">
            Licensed Plumber &amp; Drainer — QBCC {BUSINESS.qbccLicence} ·{' '}
            {BUSINESS.locationShort}
          </p>
        </div>
      </div>
    </footer>
  );
}
