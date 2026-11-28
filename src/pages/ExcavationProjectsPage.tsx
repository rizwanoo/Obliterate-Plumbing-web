import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Maximize2 } from 'lucide-react';
import { BorderlessCta } from '../components/BorderlessCta';
import { Lightbox } from '../components/Lightbox';
import {
  BUSINESS,
  LIGHTBOX_GALLERY,
  MEDIA,
  SITE_PROJECTS,
} from '../data/obliterateData';

gsap.registerPlugin(ScrollTrigger);

export function ExcavationProjectsPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const horizontalWrapperRef = useRef<HTMLDivElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !rootRef.current) {
      return;
    }

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.exc-reveal').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.85,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });

      mm.add('(min-width: 1024px)', () => {
        const wrapper = horizontalWrapperRef.current;
        const track = horizontalTrackRef.current;
        if (!wrapper || !track) {
          return;
        }

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - wrapper.clientWidth);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            end: () => `+=${Math.max(400, getScrollDistance())}`,
          },
        });
      });
    }, rootRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const openGalleryAt = (src: string, fallbackTitle: string, fallbackCaption: string) => {
    const found = LIGHTBOX_GALLERY.findIndex((item) => item.src === src);
    if (found >= 0) {
      setLightboxIndex(found);
      return;
    }
    const projectIndex = SITE_PROJECTS.findIndex((p) => p.image === src);
    if (projectIndex >= 0) {
      setLightboxIndex(projectIndex % LIGHTBOX_GALLERY.length);
      return;
    }
    if (fallbackTitle || fallbackCaption) {
      setLightboxIndex(0);
    }
  };

  return (
    <div ref={rootRef}>
      {/* 1. FULL-BLEED YANMAR 5.5T EXCAVATOR HERO */}
      <section
        id="excavator"
        className="relative min-h-[78vh] flex flex-col justify-end bg-[#172736] text-white overflow-hidden"
      >
        <img
          src={MEDIA.hero.excavatorTrench}
          alt="Obliterate 5.5-tonne Yanmar ViO55 excavator straddling freshly bedded underslab pipework"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#172736]/94 via-[#172736]/45 to-[#172736]/75"
        />

        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-12 lg:pb-16">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E98A3A] tabular-nums">
              {BUSINESS.excavatorModel} &nbsp;·&nbsp; In-House Plant
            </p>
            <h1 className="text-4xl sm:text-6xl font-extrabold leading-[1.06] text-white">
              5.5-Tonne Excavator.
              <br />
              Built Into The Crew.
            </h1>
            <p className="text-base sm:text-xl text-[#EBECEA]/90 leading-relaxed max-w-2xl">
              Because our {BUSINESS.excavatorModel} travels directly with us on our flatbed
              truck, trenches are opened, laser-checked, laid and backfilled without delays
              or third-party hire bottlenecks.
            </p>
            <div className="pt-3 flex flex-wrap gap-x-8 gap-y-2">
              <BorderlessCta href="#projects" tone="light">
                Explore Completed Builds
              </BorderlessCta>
              <BorderlessCta href="#about-sam" tone="light">
                Meet Sam &amp; Brand Story
              </BorderlessCta>
              <BorderlessCta
                to="/contact?service=5.5-Tonne+Excavator+Work#quote-form"
                tone="light"
              >
                Book Site Excavation
              </BorderlessCta>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PLANT CAPABILITY, FLEET & LIVE SITE MOTION */}
      <section className="bg-[#FAF9F5] py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center exc-reveal">
            <div className="lg:col-span-7 overflow-hidden aspect-[4/3] bg-[#EBECEA]">
              <img
                src={MEDIA.excavator.yanmarCentered}
                alt="Yanmar ViO55 5.5-tonne zero-tail-swing excavator on site for drainage and underslab prep"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D94735]">
                Zero-Swing Control · 5.5-Tonne Reach
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#29323A] leading-[1.12]">
                Dig, bed, lay and backfill on one tight residential timeline.
              </h2>
              <p className="text-base sm:text-lg text-[#424950] leading-relaxed">
                Operating a 5.5-tonne Yanmar excavator gives our crew full control over depth,
                trench wall cleanliness and gravel distribution across residential blocks,
                retaining walls and sloping sites.
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#29323A] border-t border-[#AEB8C1]/60 pt-4">
                <li>• Underslab sewer &amp; stormwater prep ahead of steel reinforcement</li>
                <li>• Retaining-wall ag-pipe trenches &amp; washed gravel backfill</li>
                <li>• Deep sewer junction tie-ins &amp; dual 150mm stormwater trenches</li>
                <li>• Power &amp; service trench coordination during build groundworks</li>
              </ul>
            </div>
          </div>

          {/* Fleet Truck Decal + Hilux + Real Site Reel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch exc-reveal">
            <div className="lg:col-span-4 space-y-4 flex flex-col justify-between">
              <div className="overflow-hidden aspect-[4/3] bg-[#EBECEA]">
                <img
                  src={MEDIA.excavator.truckToolboxDecal}
                  alt="Obliterate Earthmoving & Drainage toolbox decal showing 0430 230 198 and QBCC 15554281"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-2 border-t border-[#AEB8C1]/50 space-y-1">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2867B2]">
                  {BUSINESS.earthmovingBrand}
                </p>
                <p className="text-sm text-[#424950]">
                  Flatbed plant transporter stamped with verified QBCC {BUSINESS.qbccLicence}{' '}
                  and direct line {BUSINESS.phoneDisplay}.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4 flex flex-col justify-between">
              <div className="overflow-hidden aspect-[4/3] bg-[#EBECEA]">
                <img
                  src={MEDIA.excavator.hiluxUnderslab}
                  alt="Branded Obliterate Toyota Hilux ute parked alongside residential underslab build"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-2 border-t border-[#AEB8C1]/50 space-y-1">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D94735]">
                  Rapid Field Response
                </p>
                <p className="text-sm text-[#424950]">
                  Fully outfitted service ute stocked for underslab sets, steel-frame rough-ins
                  and clean fit-off days.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4 flex flex-col justify-between">
              <div className="overflow-hidden aspect-[4/3] bg-[#172736] flex items-center justify-center">
                <video
                  src={MEDIA.video.siteReel}
                  poster={MEDIA.hero.excavatorTrench}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Real site progress reel from Obliterate Plumbing & Drainage"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-2 border-t border-[#AEB8C1]/50 space-y-1">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#29323A]">
                  On-Site Footage
                </p>
                <p className="text-sm text-[#424950]">
                  Live build reel captured directly on Queensland residential sites.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. GSAP HORIZONTAL PROJECT SHOWCASE (DEEP NAVY) */}
      <section
        id="projects"
        ref={horizontalWrapperRef}
        className="scroll-mt-20 bg-[#20354A] text-white py-20 lg:py-24 overflow-hidden"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 mb-10 lg:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#E98A3A] mb-2">
              Real Queensland Builds
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
              Recent Site Work Across SEQ.
            </h2>
          </div>
          <p className="text-sm text-[#AEB8C1] max-w-md">
            Scroll through active and completed residential builds across Boondall, Flagstone,
            Karalee, Aratula, Doolandella, Flinders View and White Rock.
          </p>
        </div>

        <div
          ref={horizontalTrackRef}
          className="flex flex-col lg:flex-row gap-8 lg:gap-10 px-5 sm:px-8 lg:px-12 lg:w-max"
        >
          {SITE_PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className="w-full lg:w-[460px] xl:w-[520px] shrink-0 space-y-4"
            >
              <div className="relative overflow-hidden aspect-[4/3] bg-[#172736] group">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="pt-2 border-t border-white/15 space-y-2">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em]">
                  <span className="text-[#E98A3A] font-bold tabular-nums">
                    {String(idx + 1).padStart(2, '0')} · {project.suburb}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                  {project.scope}
                </h3>
                <p className="text-sm text-[#EBECEA]/80 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. OPEN FULL-BLEED PHOTOGRAPHY INSPECTION STRIP (NO CARDS) */}
      <section className="bg-[#EBECEA] py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 exc-reveal">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2867B2] mb-2">
                Inspect Our Craft
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#29323A]">
                Site Photography Archive
              </h2>
            </div>
            <p className="text-sm text-[#424950] max-w-md">
              Select any photograph to open the full-screen project viewer.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 exc-reveal">
            {LIGHTBOX_GALLERY.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => openGalleryAt(item.src, item.title, item.caption)}
                className="group text-left bg-transparent border-none p-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2867B2] focus-visible:outline-offset-4"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#20354A]">
                  <img
                    src={item.src}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 bg-[#172736]/80 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
                <p className="mt-3 text-sm font-bold text-[#29323A] group-hover:text-[#D94735] transition-colors tabular-nums">
                  {String(idx + 1).padStart(2, '0')}. {item.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MEET SAM & BRAND ORIGIN STORY (WARM WHITE) */}
      <section id="about-sam" className="scroll-mt-24 bg-[#FAF9F5] py-20 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center exc-reveal">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D94735]">
                Owner &amp; Licensed Plumber · {BUSINESS.locationShort}
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#29323A] leading-[1.08]">
                Meet Sam — hands on the controls, boots in the trench.
              </h2>
              <p className="text-base sm:text-lg text-[#424950] leading-relaxed">
                Sam founded {BUSINESS.legalEntity} in {BUSINESS.locationFull} to deliver
                straight-talking plumbing and drainage built on personal accountability. When
                you ring {BUSINESS.phoneDisplay}, you speak directly with the licensed
                tradesman who checks your levels, drives the excavator and signs off the work.
              </p>
              <div className="pt-2 border-t border-[#AEB8C1] grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-[#29323A]">
                <div>
                  <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[#424950] mb-1">
                    QBCC Contractor Licence
                  </span>
                  <span className="font-bold tabular-nums">
                    #{BUSINESS.qbccLicence} · {BUSINESS.qbccStatus}
                  </span>
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[#424950] mb-1">
                    Registered Business
                  </span>
                  <span className="font-bold tabular-nums">ABN {BUSINESS.abn}</span>
                </div>
              </div>
              <div className="pt-2">
                <BorderlessCta to="/contact#quote-form" tone="primer">
                  Speak Directly With Sam
                </BorderlessCta>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="overflow-hidden aspect-[4/5] bg-[#EBECEA]">
                <img
                  src={MEDIA.owner.samExcavatorTruck}
                  alt="Sam sitting on flatbed truck beside Obliterate 5.5-tonne Yanmar excavator"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="overflow-hidden aspect-[4/5] bg-[#EBECEA]">
                <img
                  src={MEDIA.owner.samYanmarTrench}
                  alt="Sam in high-vis orange operating Yanmar excavator over gravel-bedded pipework"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Club Fun Brand Origin Spread */}
          <div className="pt-16 border-t border-[#AEB8C1]/60 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center exc-reveal">
            <div className="lg:col-span-6 grid grid-cols-2 gap-6">
              <div className="overflow-hidden aspect-square bg-[#F0EFEB]">
                <img
                  src={MEDIA.brand.teeFront}
                  alt="Obliterate custom work tee front design featuring primer and glue characters"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden aspect-square bg-[#F0EFEB]">
                <img
                  src={MEDIA.brand.teeBack}
                  alt="Obliterate custom work tee back graphic — Obliterate the status quo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2867B2]">
                Original Mascot Artwork
              </p>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-[#29323A] leading-tight">
                Two 1930s rubber-hose characters. One promise: &ldquo;{BUSINESS.slogan}.&rdquo;
              </h3>
              <p className="text-base text-[#424950] leading-relaxed">
                Developed for Obliterate&apos;s crew apparel and vehicle liveries, our red
                Plumbing Primer character with a trenching shovel and blue PVC Glue character
                with a hand saw give the brand its unmistakable colour palette — and remind
                every site we step onto that craft and pride still matter in the trade.
              </p>
              <BorderlessCta href={BUSINESS.clubFunUrl} external tone="pvc">
                Read Brand Artwork Feature
              </BorderlessCta>
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        items={LIGHTBOX_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
