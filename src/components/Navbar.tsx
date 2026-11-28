import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BUSINESS, MEDIA } from '../data/obliterateData';
import { BorderlessCta } from './BorderlessCta';

interface DropdownGroup {
  label: string;
  to: string;
  items: { label: string; to: string }[];
}

const PLUMBING_DROPDOWN: DropdownGroup = {
  label: 'PLUMBING',
  to: '/plumbing-drainage',
  items: [
    { label: 'Domestic Plumbing Overview', to: '/plumbing-drainage' },
    { label: 'Underslabs & Groundworks', to: '/plumbing-drainage#underslabs' },
    { label: 'Stacks & Frame Rough-Ins', to: '/plumbing-drainage#rough-ins' },
    { label: 'Fit-Off & Handover', to: '/plumbing-drainage#fit-off' },
  ],
};

const DRAINAGE_DROPDOWN: DropdownGroup = {
  label: 'DRAINAGE',
  to: '/plumbing-drainage#drainage',
  items: [
    { label: 'Stormwater & Sewer Drainage', to: '/plumbing-drainage#drainage' },
    { label: 'Post-Slab CCTV Inspections', to: '/plumbing-drainage#cctv-inspections' },
    { label: '5.5t Excavator Dig-and-Lay', to: '/excavation-projects' },
  ],
};

export function Navbar() {
  const { pathname, hash } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'plumbing' | 'drainage' | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 44);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname, hash]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleOutside);
    };
  }, []);

  const solidNav = isScrolled || mobileOpen;
  const linkColor = solidNav
    ? 'text-[#29323A] hover:text-[#D94735]'
    : 'text-white hover:text-[#E98A3A]';

  const navLinkClass =
    'relative inline-flex items-center gap-1 py-2 text-[13px] font-semibold tracking-[0.09em] uppercase whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#2867B2] focus-visible:outline-offset-4';

  const closeAllMenus = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        solidNav
          ? 'bg-[#FAF9F5]/95 backdrop-blur-md border-b border-[#AEB8C1]/45 text-[#29323A]'
          : 'bg-gradient-to-b from-[#172736]/85 via-[#172736]/45 to-transparent text-white'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 h-[74px] lg:h-[86px] flex items-center justify-between gap-6">
        <Link
          to="/"
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#2867B2] focus-visible:outline-offset-4"
          aria-label="Obliterate Plumbing & Drainage Home"
          onClick={closeAllMenus}
        >
          <img
            src={MEDIA.logo.transparent}
            alt="Obliterate Plumbing & Drainage logo"
            className={`h-13 sm:h-14 lg:h-16 w-auto object-contain transition-all duration-300 ${
              solidNav ? '' : 'drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]'
            }`}
          />
        </Link>

        {/* Desktop Single-Line Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-9"
        >
          <Link to="/" onClick={closeAllMenus} className={`${navLinkClass} ${linkColor}`}>
            HOME
          </Link>

          {/* PLUMBING Link + Hover/Click Dropdown */}
          <div
            className="relative flex items-center"
            onMouseEnter={() => setOpenDropdown('plumbing')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              to={PLUMBING_DROPDOWN.to}
              onClick={closeAllMenus}
              className={`${navLinkClass} ${linkColor}`}
            >
              <span>{PLUMBING_DROPDOWN.label}</span>
            </Link>
            <button
              type="button"
              aria-label="Toggle Plumbing submenu"
              aria-expanded={openDropdown === 'plumbing'}
              aria-haspopup="true"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'plumbing' ? null : 'plumbing'))
              }
              className={`ml-0.5 p-1.5 bg-transparent border-none cursor-pointer transition-colors ${linkColor}`}
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'plumbing' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'plumbing' && (
              <div className="absolute left-0 top-full pt-3 min-w-[270px] z-50">
                <div className="bg-[#FAF9F5] border-t-2 border-[#D94735] border-b border-x border-[#AEB8C1]/40 py-4 px-5 flex flex-col gap-1 shadow-lg">
                  {PLUMBING_DROPDOWN.items.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={closeAllMenus}
                      className="py-2 text-[13px] font-semibold tracking-[0.04em] text-[#29323A] hover:text-[#D94735] border-b border-[#AEB8C1]/25 last:border-b-0 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* DRAINAGE Link + Hover/Click Dropdown */}
          <div
            className="relative flex items-center"
            onMouseEnter={() => setOpenDropdown('drainage')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              to={DRAINAGE_DROPDOWN.to}
              onClick={closeAllMenus}
              className={`${navLinkClass} ${linkColor}`}
            >
              <span>{DRAINAGE_DROPDOWN.label}</span>
            </Link>
            <button
              type="button"
              aria-label="Toggle Drainage submenu"
              aria-expanded={openDropdown === 'drainage'}
              aria-haspopup="true"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'drainage' ? null : 'drainage'))
              }
              className={`ml-0.5 p-1.5 bg-transparent border-none cursor-pointer transition-colors ${linkColor}`}
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'drainage' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'drainage' && (
              <div className="absolute left-0 top-full pt-3 min-w-[265px] z-50">
                <div className="bg-[#FAF9F5] border-t-2 border-[#2867B2] border-b border-x border-[#AEB8C1]/40 py-4 px-5 flex flex-col gap-1 shadow-lg">
                  {DRAINAGE_DROPDOWN.items.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={closeAllMenus}
                      className="py-2 text-[13px] font-semibold tracking-[0.04em] text-[#29323A] hover:text-[#2867B2] border-b border-[#AEB8C1]/25 last:border-b-0 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/excavation-projects"
            onClick={closeAllMenus}
            className={`${navLinkClass} ${linkColor}`}
          >
            EXCAVATION
          </Link>

          <Link
            to="/excavation-projects#about-sam"
            onClick={closeAllMenus}
            className={`${navLinkClass} ${linkColor}`}
          >
            ABOUT
          </Link>

          <Link to="/contact" onClick={closeAllMenus} className={`${navLinkClass} ${linkColor}`}>
            CONTACT
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-6 shrink-0">
          <BorderlessCta
            to="/contact#quote-form"
            tone={solidNav ? 'primer' : 'light'}
            className="text-[12.5px]"
            onClick={closeAllMenus}
          >
            Request a Quote
          </BorderlessCta>
        </div>

        {/* Mobile Drawer Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className={`lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] bg-transparent border-none cursor-pointer ${
            solidNav ? 'text-[#29323A]' : 'text-white'
          }`}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Full-Width Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF9F5] text-[#29323A] border-t border-[#AEB8C1]/40 px-6 py-7 max-h-[calc(100vh-74px)] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            <Link
              to="/"
              onClick={closeAllMenus}
              className="py-3.5 text-base font-bold tracking-[0.06em] uppercase border-b border-[#AEB8C1]/35 hover:text-[#D94735]"
            >
              Home
            </Link>
            <Link
              to="/plumbing-drainage"
              onClick={closeAllMenus}
              className="py-3.5 text-base font-bold tracking-[0.06em] uppercase border-b border-[#AEB8C1]/35 hover:text-[#D94735]"
            >
              Domestic Plumbing
            </Link>
            <Link
              to="/plumbing-drainage#drainage"
              onClick={closeAllMenus}
              className="py-3.5 text-base font-bold tracking-[0.06em] uppercase border-b border-[#AEB8C1]/35 hover:text-[#2867B2]"
            >
              Drainage &amp; CCTV
            </Link>
            <Link
              to="/excavation-projects"
              onClick={closeAllMenus}
              className="py-3.5 text-base font-bold tracking-[0.06em] uppercase border-b border-[#AEB8C1]/35 hover:text-[#D94735]"
            >
              5.5t Excavator &amp; Projects
            </Link>
            <Link
              to="/excavation-projects#about-sam"
              onClick={closeAllMenus}
              className="py-3.5 text-base font-bold tracking-[0.06em] uppercase border-b border-[#AEB8C1]/35 hover:text-[#2867B2]"
            >
              About Sam
            </Link>
            <Link
              to="/contact"
              onClick={closeAllMenus}
              className="py-3.5 text-base font-bold tracking-[0.06em] uppercase border-b border-[#AEB8C1]/35 hover:text-[#D94735]"
            >
              Contact
            </Link>
          </nav>

          <div className="pt-6 flex flex-col items-start gap-2">
            <BorderlessCta
              to="/contact#quote-form"
              tone="primer"
              onClick={closeAllMenus}
            >
              Request a Quote
            </BorderlessCta>
            <BorderlessCta
              href={BUSINESS.telHref}
              tone="pvc"
              onClick={closeAllMenus}
            >
              Call {BUSINESS.phoneDisplay}
            </BorderlessCta>
          </div>
        </div>
      )}
    </header>
  );
}
