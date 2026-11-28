import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BorderlessCta } from '../components/BorderlessCta';
import { BUSINESS, MEDIA } from '../data/obliterateData';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !rootRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.reveal-block').forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.parallax-media').forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.06 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* 1. CINEMATIC FULL-BLEED HERO */}
      <section className="relative min-h-[92vh] sm:min-h-[95vh] flex flex-col justify-end bg-[#172736] text-white overflow-hidden">
        <img
          src={MEDIA.hero.fleetDusk}
          alt="Obliterate Plumbing & Drainage fleet at dusk: Yanmar 5.5-tonne excavator on flatbed truck and Hilux ute at a residential build"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#172736]/92 via-[#172736]/45 to-[#172736]/70"
        />

        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-10 lg:pb-14">
          <div className="max-w-3xl space-y-6">
            <p className="hero-stagger text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#E98A3A] tabular-nums">
              {BUSINESS.locationShort} &nbsp;·&nbsp; QBCC {BUSINESS.qbccLicence} &nbsp;·&nbsp; ABN{' '}
              {BUSINESS.abn}
            </p>
            <h1 className="hero-stagger text-4xl sm:text-6xl lg:text-[68px] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
              Plumbing. Drainage.
              <br />
              No Nonsense.
            </h1>
            <p className="hero-stagger text-base sm:text-xl text-[#EBECEA]/90 leading-relaxed max-w-2xl">
              Licensed domestic plumbing, stormwater and sewer drainage, post-slab CCTV
              inspections, and our own 5.5-tonne Yanmar excavator — one dedicated team from
              underslab to final handover.
            </p>
            <div className="hero-stagger pt-2 flex flex-wrap items-center gap-x-8 gap-y-2">
              <BorderlessCta to="/contact#quote-form" tone="light">
                Request a Quote
              </BorderlessCta>
              <BorderlessCta to="/plumbing-drainage" tone="light">
                Explore Our Work
              </BorderlessCta>
            </div>
          </div>

          {/* Quiet Architectural Credential Strip */}
          <div className="hero-stagger mt-12 lg:mt-16 pt-6 border-t border-white/20 grid grid-cols-2 lg:grid-cols-4 gap-6 text-xs uppercase tracking-[0.12em] text-[#AEB8C1] tabular-nums">
            <div>
              <span className="block text-white/60 mb-1">Licensed Entity</span>
              <span className="text-white font-semibold">{BUSINESS.legalEntity}</span>
            </div>
            <div>
              <span className="block text-white/60 mb-1">QBCC Licence</span>
              <span className="text-white font-semibold">
                #{BUSINESS.qbccLicence} ({BUSINESS.qbccClass})
              </span>
            </div>
            <div>
              <span className="block text-white/60 mb-1">In-House Plant</span>
              <span className="text-white font-semibold">{BUSINESS.excavatorModel}</span>
            </div>
            <div>
              <span className="block text-white/60 mb-1">Direct Line</span>
              <a
                href={BUSINESS.telHref}
                className="text-white font-semibold hover:text-[#E98A3A] transition-colors"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OWNER SAM & BRAND IDENTITY */}
      <section className="bg-[#FAF9F5] py-20 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 reveal-block space-y-6">
              <div className="overflow-hidden aspect-[4/3] sm:aspect-[16/11] bg-[#EBECEA]">
                <img
                  src={MEDIA.owner.samTwoStorey}
                  alt="Sam, owner of Obliterate Plumbing & Drainage, on site at a two-storey residential build"
                  referrerPolicy="no-referrer"
                  className="parallax-media w-full h-full object-cover object-center"
                />
              </div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#424950] border-l-2 border-[#D94735] pl-4">
                Owner Sam on site — new two-storey residential plumbing &amp; drainage build
              </p>
            </div>

            <div className="lg:col-span-5 reveal-block space-y-6">
              <div className="w-40 sm:w-48 overflow-hidden">
                <img
                  src={MEDIA.brand.charactersDetail}
                  alt="Obliterate original red primer and blue PVC glue retro characters"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain mix-blend-multiply"
                />
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D94735]">
                {BUSINESS.slogan}
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#29323A] leading-[1.12]">
                Led on site by Sam. Built for clean groundworks and sharper finishes.
              </h2>
              <p className="text-base sm:text-lg text-[#424950] leading-relaxed">
                Operating out of {BUSINESS.locationFull}, {BUSINESS.tradingName} brings old-school
                work ethic and modern build standards to Queensland homes. Inspired by the
                trade essentials we reach for every morning — red primer and blue PVC glue — we
                handle your dig, drainage, rough-in and final fit-off without passing the buck.
              </p>
              <div className="pt-2">
                <BorderlessCta to="/excavation-projects#about-sam" tone="primer">
                  Meet Sam &amp; Our Story
                </BorderlessCta>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE TRADE DISCIPLINES (EDITORIAL SPLIT — ZERO CARDS) */}
      <section className="bg-[#EBECEA] py-20 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-24 lg:space-y-32">
          {/* Discipline 01: Domestic Plumbing */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center reveal-block">
            <div className="lg:col-span-7 overflow-hidden aspect-[4/3] bg-[#20354A]">
              <img
                src={MEDIA.plumbing.steelFrameSunset}
                alt="New build steel-frame bathroom rough-in by Obliterate Plumbing & Drainage"
                referrerPolicy="no-referrer"
                className="parallax-media w-full h-full object-cover object-center"
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-baseline gap-4 border-b border-[#AEB8C1] pb-4">
                <span className="text-4xl font-extrabold text-[#D94735] tabular-nums">01.</span>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#424950]">
                  Domestic Construction Plumbing
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#29323A] leading-[1.14]">
                Underslabs, stacks, rough-ins and architectural fit-offs.
              </h2>
              <p className="text-base sm:text-lg text-[#424950] leading-relaxed">
                From reactive-soil underslabs with expansion joints to two-storey overhead
                stacks, concealed mixers, in-wall cisterns, downpipes and freestanding bath
                handovers — every millimetre is measured for the builder and homeowner.
              </p>
              <ul className="space-y-2 text-sm sm:text-base text-[#29323A] border-t border-[#AEB8C1]/60 pt-4">
                <li>• Residential new builds — ground up to final handover</li>
                <li>• Timber &amp; steel frame copper, PEX and PVC rough-ins</li>
                <li>• Downpipes, external tapware, butler pantries &amp; bathrooms</li>
              </ul>
              <div className="pt-2">
                <BorderlessCta to="/plumbing-drainage" tone="primer">
                  Explore Domestic Plumbing
                </BorderlessCta>
              </div>
            </div>
          </div>

          {/* Discipline 02: Drainage & CCTV */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center reveal-block">
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-6">
              <div className="flex items-baseline gap-4 border-b border-[#AEB8C1] pb-4">
                <span className="text-4xl font-extrabold text-[#2867B2] tabular-nums">02.</span>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#424950]">
                  Underground Drainage &amp; CCTV
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#29323A] leading-[1.14]">
                Stormwater, sewer lines, ag-pipe and post-slab inspections.
              </h2>
              <p className="text-base sm:text-lg text-[#424950] leading-relaxed">
                Clean trench geometry, laser-checked falls and properly bedded Vinidex lines keep
                water moving away from footings and retaining walls — followed by post-slab
                CCTV verification before concreters arrive for paths.
              </p>
              <ul className="space-y-2 text-sm sm:text-base text-[#29323A] border-t border-[#AEB8C1]/60 pt-4">
                <li>• Dual 150mm stormwater mains &amp; charged street lines</li>
                <li>• Retaining-wall aggy pipe, geofabric &amp; gravel bedding</li>
                <li>• Post-slab pour CCTV stormwater &amp; sewer verification</li>
              </ul>
              <div className="pt-2">
                <BorderlessCta to="/plumbing-drainage#drainage" tone="pvc">
                  Explore Drainage &amp; CCTV
                </BorderlessCta>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 overflow-hidden aspect-[4/3] bg-[#20354A]">
              <img
                src={MEDIA.drainage.retainingWallTrench}
                alt="Underground PVC stormwater drainage trench along retaining wall with blue glue tin"
                referrerPolicy="no-referrer"
                className="parallax-media w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. 5.5-TONNE YANMAR EXCAVATOR FLEET ADVANTAGE (DEEP NAVY CONTRAST) */}
      <section className="bg-[#20354A] text-white py-20 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end reveal-block">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#E98A3A]">
                In-House Earthmoving &amp; Trenching
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold leading-[1.08] text-white">
                Our 5.5-tonne Yanmar excavator means zero waiting on contractors.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-5">
              <p className="text-base sm:text-lg text-[#EBECEA]/85 leading-relaxed">
                Plumbers who rely on outside earthmovers lose days waiting on machines.
                We pull onto your site with our own Yanmar ViO55 5.5-tonne excavator and
                flatbed truck — cutting trenches, laying pipe and backfilling cleanly in one
                coordinated schedule.
              </p>
              <BorderlessCta to="/excavation-projects" tone="light">
                Explore Excavator &amp; Site Projects
              </BorderlessCta>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 reveal-block">
            <div className="lg:col-span-8 overflow-hidden aspect-[16/10] bg-[#172736]">
              <img
                src={MEDIA.excavator.yanmarOverPipes}
                alt="Obliterate 5.5-tonne Yanmar excavator working directly over bedded underground drainage"
                referrerPolicy="no-referrer"
                className="parallax-media w-full h-full object-cover object-center"
              />
            </div>
            <div className="lg:col-span-4 overflow-hidden aspect-[4/5] lg:aspect-auto bg-[#172736]">
              <img
                src={MEDIA.excavator.fleetUteTruck}
                alt="Obliterate Plumbing flatbed truck with Yanmar excavator and Hilux service ute"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. FINAL FIT-OFF QUALITY & DIRECT LINE CALL-TO-ACTION */}
      <section className="bg-[#FAF9F5] py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center reveal-block">
            <div className="lg:col-span-6 overflow-hidden aspect-[4/5] sm:aspect-[4/3] bg-[#EBECEA]">
              <img
                src={MEDIA.plumbing.fitoffBathroom}
                alt="Completed bathroom fit-off with freestanding bath, double vanity basins and frameless shower"
                referrerPolicy="no-referrer"
                className="parallax-media w-full h-full object-cover object-center"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2867B2]">
                Ready For Your Build Or Drainage Scope
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#29323A] leading-[1.08]">
                Planning a new slab, drainage line or full residential fit-off?
              </h2>
              <p className="text-base sm:text-lg text-[#424950] leading-relaxed">
                Speak directly with {BUSINESS.ownerFirstName} out of {BUSINESS.locationFull}.
                Send your plans, call on the way to site, or book an on-site walk-through for
                plumbing, underground drainage and 5.5-tonne excavator work.
              </p>

              <div className="pt-3 border-t border-[#AEB8C1] flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-2">
                <BorderlessCta href={BUSINESS.telHref} tone="primer">
                  Call {BUSINESS.phoneDisplay}
                </BorderlessCta>
                <BorderlessCta href={BUSINESS.smsHref} tone="pvc">
                  Text About Your Project
                </BorderlessCta>
                <BorderlessCta to="/contact#quote-form" tone="charcoal">
                  Request Online Quote
                </BorderlessCta>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
