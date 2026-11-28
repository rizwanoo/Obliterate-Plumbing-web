import { useLayoutEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ContactPage } from './pages/ContactPage';
import { ExcavationProjectsPage } from './pages/ExcavationProjectsPage';
import { HomePage } from './pages/HomePage';
import { PlumbingDrainagePage } from './pages/PlumbingDrainagePage';

gsap.registerPlugin(ScrollTrigger);

const PAGE_TITLES: Record<string, string> = {
  '/': 'Obliterate Plumbing & Drainage — Chandler, QLD',
  '/plumbing-drainage': 'Domestic Plumbing & Drainage — Obliterate Plumbing & Drainage',
  '/excavation-projects': '5.5t Yanmar Excavator & Builds — Obliterate Plumbing & Drainage',
  '/contact': 'Contact & Project Quote — Obliterate Plumbing & Drainage',
};

function forceScrollTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const prevPathnameRef = useRef<string>(pathname);

  useLayoutEffect(() => {
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    document.title = PAGE_TITLES[cleanPath] || PAGE_TITLES['/'];
    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.href = `${window.location.origin}${cleanPath === '/' ? '' : cleanPath}`;
    }

    const pathnameChanged = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (!hash) {
      forceScrollTop();
      const rafId = window.requestAnimationFrame(() => {
        forceScrollTop();
        ScrollTrigger.refresh();
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    if (pathnameChanged) {
      forceScrollTop();
    }

    const id = hash.replace(/^#/, '');
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      const target = document.getElementById(id);
      if (target) {
        const y = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 88);
        window.scrollTo({ top: y, left: 0, behavior: 'smooth' });
      } else {
        forceScrollTop();
      }
    }, 140);

    return () => window.clearTimeout(timer);
  }, [pathname, hash, key]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#29323A] overflow-x-clip">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/plumbing-drainage" element={<PlumbingDrainagePage />} />
            <Route path="/excavation-projects" element={<ExcavationProjectsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
