import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BorderlessCta, type CtaTone } from '../components/BorderlessCta';
import { BUSINESS, MEDIA, SERVICE_PILLARS } from '../data/obliterateData';

gsap.registerPlugin(ScrollTrigger);

const SURFACE_CLASSES = {
  warm: 'bg-[#FAF9F5] text-[#29323A]',
  concrete: 'bg-[#EBECEA] text-[#29323A]',
  'pale-blue': 'bg-[#E7EEF4] text-[#29323A]',
  navy: 'bg-[#20354A] text-white',
} as const;

export function PlumbingDrainagePage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !rootRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.service-reveal').forEach((el) => {
        gsap.from(el, {
          y: 34,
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
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* ARCHITECTURAL FULL-BLEED OPENING HEADER */}
      <section className="relative min-h-[70vh] flex flex-col justify-end bg-[#172736] text-white overflow-hidden">
        <img
          src={MEDIA.hero.frameExcavatorSunset}
          alt="Steel-frame bathroom rough-in framing the Yanmar 5.5-tonne excavator at sunset"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#172736]/92 via-[#172736]/55 to-[#172736]/75"
        />

        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-12 lg:pb-16">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E98A3A]">
              Licensed Services · QBCC {BUSINESS.qbccLicence}
            </p>
            <h1 className="text-4xl sm:text-6xl font-extrabold leading-[1.06] text-white">
              Domestic Plumbing &amp; Underground Drainage.
            </h1>
            <p className="text-base sm:text-xl text-[#EBECEA]/90 leading-relaxed max-w-2xl">
              Every residential build moves cleanly through five disciplined stages — from
              reactive-soil underslabs and frame rough-ins to stormwater mains and post-slab
              CCTV inspection.
            </p>
            <div className="pt-3 flex flex-wrap gap-x-8 gap-y-2">
              <BorderlessCta href="#plumbing" tone="light">
                Domestic Plumbing
              </BorderlessCta>
              <BorderlessCta href="#drainage" tone="light">
                Drainage &amp; CCTV
              </BorderlessCta>
              <BorderlessCta to="/contact#quote-form" tone="light">
                Request Quote
              </BorderlessCta>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE CHAPTER INTRO STRIP: DOMESTIC PLUMBING */}
      <div id="plumbing" className="scroll-mt-24 bg-[#FAF9F5] border-b border-[#AEB8C1]/45">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D94735] mb-2">
              Part I · Ground Up To Handover
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#29323A]">
              Domestic Construction Plumbing
            </h2>
          </div>
          <p className="text-base text-[#424950] max-w-xl">
            Stages 01 to 03 cover every residential plumbing milestone across single- and
            two-storey Queensland homes, timber or steel frame.
          </p>
        </div>
      </div>

      {/* FIVE EDITORIAL SERVICE SPREADS */}
      {SERVICE_PILLARS.map((pillar, index) => {
        const isDark = pillar.surface === 'navy';
        const isDrainage = pillar.category === 'Drainage & CCTV';
        const ctaTone: CtaTone = isDark ? 'light' : isDrainage ? 'pvc' : 'primer';
        const imageRight = index % 2 === 1;
        const serviceQuery = isDrainage
          ? 'Drainage & Stormwater'
          : 'Domestic Plumbing';

        return (
          <div key={pillar.id}>
            {/* Insert Drainage Chapter Header directly before stage 04 */}
            {pillar.id === 'drainage' && (
              <div
                id="drainage"
                className="scroll-mt-24 bg-[#F0EFEB] border-y border-[#AEB8C1]/50"
              >
                <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2867B2] mb-2">
                      Part II · Below Ground &amp; Verification
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-[#29323A]">
                      Stormwater, Sewer &amp; CCTV Inspections
                    </h2>
                  </div>
                  <p className="text-base text-[#424950] max-w-xl">
                    Backed by our 5.5-tonne Yanmar excavator and laser levels — keeping your
                    slab perimeter dry, compliant and verifiable on camera.
                  </p>
                </div>
              </div>
            )}

            <section
              id={pillar.id}
              className={`scroll-mt-24 py-20 lg:py-28 ${SURFACE_CLASSES[pillar.surface]}`}
            >
              <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center service-reveal">
                  <div
                    className={`lg:col-span-7 overflow-hidden aspect-[4/3] ${
                      isDark ? 'bg-[#172736]' : 'bg-[#20354A]'
                    } ${imageRight ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <img
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  <div
                    className={`lg:col-span-5 space-y-6 ${
                      imageRight ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div
                      className={`flex items-baseline gap-4 pb-4 border-b ${
                        isDark ? 'border-white/20' : 'border-[#AEB8C1]'
                      }`}
                    >
                      <span
                        className={`text-4xl sm:text-5xl font-extrabold tabular-nums ${
                          isDark
                            ? 'text-[#E98A3A]'
                            : isDrainage
                            ? 'text-[#2867B2]'
                            : 'text-[#D94735]'
                        }`}
                      >
                        {pillar.number}.
                      </span>
                      <span
                        className={`text-xs font-bold uppercase tracking-[0.14em] ${
                          isDark ? 'text-[#AEB8C1]' : 'text-[#424950]'
                        }`}
                      >
                        {pillar.category}
                      </span>
                    </div>

                    <h3
                      className={`text-3xl sm:text-4xl font-extrabold leading-[1.12] ${
                        isDark ? 'text-white' : 'text-[#29323A]'
                      }`}
                    >
                      {pillar.title}
                    </h3>

                    <p
                      className={`text-base sm:text-lg leading-relaxed ${
                        isDark ? 'text-[#EBECEA]/85' : 'text-[#424950]'
                      }`}
                    >
                      {pillar.summary}
                    </p>

                    <ul
                      className={`space-y-2.5 text-sm sm:text-base pt-4 border-t ${
                        isDark
                          ? 'border-white/15 text-[#EBECEA]'
                          : 'border-[#AEB8C1]/60 text-[#29323A]'
                      }`}
                    >
                      {pillar.details.map((line) => (
                        <li key={line}>• {line}</li>
                      ))}
                    </ul>

                    <div className="pt-2">
                      <BorderlessCta
                        to={`/contact?service=${encodeURIComponent(serviceQuery)}#quote-form`}
                        tone={ctaTone}
                      >
                        Enquire About {pillar.title.split('&')[0].trim()}
                      </BorderlessCta>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        );
      })}

      {/* ARCHITECTURAL DETAIL STRIP — REAL SITE WORKMANSHIP */}
      <section className="bg-[#FAF9F5] py-20 lg:py-28 border-t border-[#AEB8C1]/40">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 service-reveal">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D94735] mb-2">
                Field Standard
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#29323A]">
                Clean stacks, pressure-tested manifolds and true stormwater falls.
              </h2>
            </div>
            <BorderlessCta to="/excavation-projects#projects" tone="pvc">
              View All Queensland Builds
            </BorderlessCta>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 service-reveal">
            <figure className="space-y-3">
              <div className="aspect-[4/3] overflow-hidden bg-[#EBECEA]">
                <img
                  src={MEDIA.plumbing.overheadStack}
                  alt="Overhead PVC waste stack installed through floor joists"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-sm text-[#424950]">
                Two-storey overhead stack pipework clipped cleanly inside joist bays.
              </figcaption>
            </figure>

            <figure className="space-y-3">
              <div className="aspect-[4/3] overflow-hidden bg-[#EBECEA]">
                <img
                  src={MEDIA.plumbing.pexMixers}
                  alt="Concealed shower mixer and colour-coded PEX hot/cold framing rough-in"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-sm text-[#424950]">
                Concealed mixer valve bodies and hot/cold lines framed square to stud wall.
              </figcaption>
            </figure>

            <figure className="space-y-3">
              <div className="aspect-[4/3] overflow-hidden bg-[#EBECEA]">
                <img
                  src={MEDIA.drainage.longTrenchVinidex}
                  alt="Long laser-graded stormwater trench with blue Vinidex pipework"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-sm text-[#424950]">
                Laser-graded long stormwater run cut and laid straight from trench to street.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}
