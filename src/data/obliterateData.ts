export const BUSINESS = {
  tradingName: 'Obliterate Plumbing & Drainage',
  earthmovingBrand: 'Obliterate Earthmoving & Drainage',
  legalEntity: 'Obliterate Plumbing & Drainage Pty Ltd',
  slogan: 'Obliterate the status quo',
  abn: '76 677 708 137',
  acn: '677 708 137',
  qbccLicence: '15554281',
  qbccClass: 'Plumbing and Drainage',
  qbccStatus: 'Current',
  ownerFirstName: 'Sam',
  locationShort: 'Chandler, QLD',
  locationFull: 'Chandler, Queensland, Australia',
  phoneDisplay: '0430 230 198',
  phoneInternational: '+61 430 230 198',
  telHref: 'tel:+61430230198',
  smsHref: 'sms:+61430230198',
  email: 'sam.obliterate@outlook.com',
  mailtoHref: 'mailto:sam.obliterate@outlook.com',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61561483532434',
  clubFunUrl: 'https://clubfun.co/blogs/news/obliterate-tee-design',
  excavatorModel: 'Yanmar ViO55 (5.5-Tonne)',
} as const;

export const MEDIA = {
  logo: {
    transparent: '/assets/images/obliterate-plumbing-drainage/logo/obliterate-logo-transparent.png',
    original: '/assets/images/obliterate-plumbing-drainage/logo/obliterate-logo-original.jpg',
    earthmoving: '/assets/images/obliterate-plumbing-drainage/logo/obliterate-earthmoving-logo.jpg',
  },
  brand: {
    charactersDetail: '/assets/images/obliterate-plumbing-drainage/brand/clubfun-obliterate-detail.png',
    teeFront: '/assets/images/obliterate-plumbing-drainage/brand/clubfun-obliterate-front.png',
    teeBack: '/assets/images/obliterate-plumbing-drainage/brand/clubfun-obliterate-back.png',
  },
  hero: {
    fleetDusk: '/assets/images/obliterate-plumbing-drainage/hero/hero-fleet-dusk.jpg',
    frameExcavatorSunset:
      '/assets/images/obliterate-plumbing-drainage/hero/hero-frame-excavator-sunset.jpg',
    excavatorTrench: '/assets/images/obliterate-plumbing-drainage/hero/hero-excavator-trench.jpg',
  },
  owner: {
    samTwoStorey: '/assets/images/obliterate-plumbing-drainage/owner/sam-two-storey-build.jpg',
    samExcavatorTruck: '/assets/images/obliterate-plumbing-drainage/owner/sam-excavator-truck.jpg',
    samYanmarTrench: '/assets/images/obliterate-plumbing-drainage/owner/sam-yanmar-trench.jpg',
  },
  plumbing: {
    steelFrameSunset:
      '/assets/images/obliterate-plumbing-drainage/domestic-plumbing/roughin-steel-frame-sunset.jpg',
    overheadStack:
      '/assets/images/obliterate-plumbing-drainage/domestic-plumbing/roughin-overhead-stack.jpg',
    joistsPvc: '/assets/images/obliterate-plumbing-drainage/domestic-plumbing/roughin-joists-pvc.jpg',
    pexMixers: '/assets/images/obliterate-plumbing-drainage/domestic-plumbing/roughin-pex-mixers.jpg',
    exteriorClimawrap:
      '/assets/images/obliterate-plumbing-drainage/domestic-plumbing/roughin-exterior-climawrap.jpg',
    fitoffBathroom:
      '/assets/images/obliterate-plumbing-drainage/domestic-plumbing/fitoff-bathroom-complete.jpg',
    fitoffKitchen:
      '/assets/images/obliterate-plumbing-drainage/domestic-plumbing/fitoff-kitchen-island.jpg',
    fitoffDownpipe:
      '/assets/images/obliterate-plumbing-drainage/domestic-plumbing/fitoff-downpipe-scaffold.jpg',
  },
  drainage: {
    retainingWallTrench:
      '/assets/images/obliterate-plumbing-drainage/drainage/drainage-retaining-wall-trench.jpg',
    dualStormwaterHill:
      '/assets/images/obliterate-plumbing-drainage/drainage/drainage-dual-stormwater-hill.jpg',
    crewTrench: '/assets/images/obliterate-plumbing-drainage/drainage/drainage-crew-trench.jpg',
    underslabGravel:
      '/assets/images/obliterate-plumbing-drainage/drainage/drainage-underslab-gravel.jpg',
    longTrenchVinidex:
      '/assets/images/obliterate-plumbing-drainage/drainage/drainage-long-trench-vinidex.jpg',
    blockLayout: '/assets/images/obliterate-plumbing-drainage/drainage/drainage-block-layout.jpg',
    expansionRisers:
      '/assets/images/obliterate-plumbing-drainage/drainage/drainage-expansion-risers.jpg',
  },
  excavator: {
    yanmarOverPipes:
      '/assets/images/obliterate-plumbing-drainage/excavator/excavator-yanmar-over-pipes.jpg',
    yanmarCentered:
      '/assets/images/obliterate-plumbing-drainage/excavator/excavator-yanmar-centered.jpg',
    fleetUteTruck:
      '/assets/images/obliterate-plumbing-drainage/excavator/fleet-ute-truck-excavator.jpg',
    truckToolboxDecal:
      '/assets/images/obliterate-plumbing-drainage/excavator/excavator-truck-toolbox.jpg',
    hiluxUnderslab:
      '/assets/images/obliterate-plumbing-drainage/excavator/ute-hilux-underslab.jpg',
  },
  video: {
    siteReel: '/assets/videos/obliterate_reel_06.mp4',
  },
} as const;

export interface ServicePillar {
  number: string;
  id: string;
  category: 'Domestic Plumbing' | 'Drainage & CCTV';
  title: string;
  summary: string;
  details: string[];
  image: string;
  imageAlt: string;
  surface: 'warm' | 'concrete' | 'pale-blue' | 'navy';
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01',
    id: 'underslabs',
    category: 'Domestic Plumbing',
    title: 'Underslabs & Groundworks',
    summary:
      'Every slab begins below ground with exact levels, gravel bedding, expansion joints on reactive soils, and clean pipe falls engineered before steel and concrete arrive.',
    details: [
      'New residential underslab rough-ins dug and bedded with our 5.5t Yanmar excavator',
      'Expansion joint fittings and capped risers set true to frame and slab setbacks',
      'Coordinated slab pre-pour verification and protective sleeving',
    ],
    image: MEDIA.drainage.expansionRisers,
    imageAlt: 'New home underslab trenching with capped PVC risers and expansion joints on gravel',
    surface: 'warm',
  },
  {
    number: '02',
    id: 'rough-ins',
    category: 'Domestic Plumbing',
    title: 'Stacks, Rough-Ins & Framing',
    summary:
      'High-precision water and waste rough-ins through timber and steel framing, from overhead two-storey stacks to in-wall cisterns and concealed mixers.',
    details: [
      'Two-storey overhead PVC drainage stacks clipped neatly between structural joists',
      'Concealed shower mixers, freestanding bath spouts, in-wall cisterns & double vanities',
      'RPZ-protected bidet supply lines, kitchen butler sinks, fridge points & BBQ lines',
    ],
    image: MEDIA.plumbing.steelFrameSunset,
    imageAlt: 'Two-storey steel-frame bathroom rough-in with pipework installed at sunset',
    surface: 'concrete',
  },
  {
    number: '03',
    id: 'fit-off',
    category: 'Domestic Plumbing',
    title: 'Fit-Off, Downpipes & Final Handover',
    summary:
      'Architectural bathrooms, kitchens, downpipes and rainwater connections finished to builder handover standard with crisp falls, sealed penetrations and zero mess.',
    details: [
      'Freestanding baths, walk-in showers, wall-hung & double-vessel vanity fit-offs',
      'Kitchen island tapware, under-bench connections and butler pantry fixtures',
      'External downpipes, hot water connections and pressure-tested commissioning',
    ],
    image: MEDIA.plumbing.fitoffBathroom,
    imageAlt: 'Completed architectural bathroom fit-off with freestanding bath and double basins',
    surface: 'warm',
  },
  {
    number: '04',
    id: 'drainage',
    category: 'Drainage & CCTV',
    title: 'Stormwater, Sewer & Subsurface Drainage',
    summary:
      'Because we run our own 5.5-tonne excavator alongside experienced drainers, stormwater pits, retaining-wall ag-lines and sewer trenches are cut, graded and backfilled without waiting on third-party earthmovers.',
    details: [
      'Dual 150mm stormwater mains, charged downpipe systems & street discharge lines',
      'Retaining-wall ag-pipe (aggy), geofabric wrapping and washed drainage gravel',
      'Gully traps, junction pits, rubble pits and sewer connections',
    ],
    image: MEDIA.drainage.retainingWallTrench,
    imageAlt: 'Stormwater trench with blue PVC pipe and Obliterate glue pot along retaining wall',
    surface: 'pale-blue',
  },
  {
    number: '05',
    id: 'cctv-inspections',
    category: 'Drainage & CCTV',
    title: 'Post-Slab CCTV Pipe Inspections',
    summary:
      'Once structural pours and heavy compaction finish, CCTV inspections confirm every stormwater and sewer run stays clear, true to grade and free of slab-pour damage.',
    details: [
      'High-resolution internal pipe inspection after concrete pours and backfilling',
      'Early verification of sewer junctions, stormwater lines and surface-water falls',
      'Peace-of-mind sign-off before landscaping, driveways and concrete paths go down',
    ],
    image: MEDIA.drainage.crewTrench,
    imageAlt: 'Obliterate Plumbing high-vis licensed plumber inspecting and bedding deep drainage pipework',
    surface: 'navy',
  },
];

export interface SiteProject {
  id: string;
  suburb: string;
  scope: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const SITE_PROJECTS: SiteProject[] = [
  {
    id: 'chandler-fleet-base',
    suburb: 'Two-Storey Residential Build',
    scope: 'Excavation, Underslab & Full Build Plumbing',
    description:
      'Full site capability on one home — Yanmar ViO55 5.5-tonne excavator on our heavy flatbed alongside the Obliterate Hilux ute delivering rough-in, drainage and fit-off.',
    image: MEDIA.hero.fleetDusk,
    imageAlt: 'Obliterate Plumbing fleet at dusk: Yanmar 5.5-tonne excavator on truck and branded Hilux ute',
  },
  {
    id: 'boondall-reactive',
    suburb: 'Boondall, QLD',
    scope: 'Underslab with Reactive Soil Expansion Joints',
    description:
      'Deep clay-reactive underslab excavated and bedded with Vinidex PVC expansion risers ready for slab preparation.',
    image: MEDIA.drainage.expansionRisers,
    imageAlt: 'Boondall reactive soil underslab with capped expansion joint risers on gravel bedding',
  },
  {
    id: 'flagstone-stormwater',
    suburb: 'Flagstone, QLD',
    scope: 'Dual 150mm Stormwater & 5.5t Trenching',
    description:
      'High-volume dual 150mm stormwater trenches dug clean across a sloped residential allotment with laser-graded fall.',
    image: MEDIA.drainage.dualStormwaterHill,
    imageAlt: 'Dual 150mm stormwater drainage lines running down sloped Flagstone residential lot',
  },
  {
    id: 'karalee-two-storey',
    suburb: 'Karalee, QLD',
    scope: 'Two-Storey Architectural Frame Rough-In',
    description:
      'Upper-level concealed mixer rough-ins, steel-frame penetrations and stack pipework framed against Queensland sunset.',
    image: MEDIA.hero.frameExcavatorSunset,
    imageAlt: 'Bathroom steel frame rough-in looking out toward Obliterate Yanmar excavator at sunset',
  },
  {
    id: 'aratula-drainage',
    suburb: 'Aratula, QLD',
    scope: 'Retaining Wall Drainage & Ag-Line Network',
    description:
      'External stormwater mains and retaining wall subsurface ag-pipe runs backfilled cleanly behind structural blockwork.',
    image: MEDIA.drainage.retainingWallTrench,
    imageAlt: 'Aratula retaining wall trench with PVC stormwater pipework and primer/glue tin',
  },
  {
    id: 'doolandella-fitoff',
    suburb: 'Doolandella, QLD',
    scope: 'Bathroom & Kitchen Architectural Fit-Off',
    description:
      'Crisp handover fit-off featuring freestanding bath, double vessel basins, frameless shower rails and island kitchen tapware.',
    image: MEDIA.plumbing.fitoffBathroom,
    imageAlt: 'Finished bathroom with freestanding tub and twin vanities at Doolandella build',
  },
  {
    id: 'flinders-view-downpipes',
    suburb: 'Flinders View, QLD',
    scope: 'Stormwater Downpipes & Charged Street Lines',
    description:
      'Two-storey downpipe fit-off from scaffold connected cleanly into charged underground stormwater lines.',
    image: MEDIA.plumbing.fitoffDownpipe,
    imageAlt: 'Obliterate crew fitting external downpipes from scaffold on two-storey home',
  },
  {
    id: 'white-rock-stack',
    suburb: 'White Rock, QLD',
    scope: 'Overhead Stacks, Joist Pipework & PEX Rough-In',
    description:
      'Suspended ceiling drainage stacks and clipped copper/PEX bathroom manifolds pressure-tested ahead of lining.',
    image: MEDIA.plumbing.overheadStack,
    imageAlt: 'Overhead PVC drainage stack neatly hung inside two-storey floor joists',
  },
];

export const LIGHTBOX_GALLERY = [
  {
    src: MEDIA.hero.fleetDusk,
    title: 'Complete Fleet on Site',
    caption: '5.5-tonne Yanmar ViO55 excavator on the Obliterate flatbed truck beside the Hilux ute.',
  },
  {
    src: MEDIA.excavator.yanmarOverPipes,
    title: 'Yanmar ViO55 Over Gravel Bedding',
    caption: 'In-house 5.5-tonne excavation directly alongside freshly bedded drainage pipework.',
  },
  {
    src: MEDIA.hero.frameExcavatorSunset,
    title: 'Frame to Excavation Alignment',
    caption: 'Steel-frame bathroom rough-in looking out over the excavator clearing exterior drainage.',
  },
  {
    src: MEDIA.plumbing.fitoffBathroom,
    title: 'Architectural Bathroom Fit-Off',
    caption: 'Freestanding bath, twin basins and frameless shower delivered ready for homeowner handover.',
  },
  {
    src: MEDIA.drainage.dualStormwaterHill,
    title: 'Dual 150mm Stormwater Mains',
    caption: 'High-capacity stormwater drainage lines graded accurately on sloping residential blocks.',
  },
  {
    src: MEDIA.plumbing.overheadStack,
    title: 'Two-Storey Overhead Stack',
    caption: 'Neatly hung PVC waste stack and acoustic runs before plasterboard lining.',
  },
  {
    src: MEDIA.plumbing.fitoffKitchen,
    title: 'Kitchen Island Fit-Off',
    caption: 'Final kitchen sink, mixer tapware and crisp cabinetry connections.',
  },
  {
    src: MEDIA.excavator.truckToolboxDecal,
    title: 'QBCC 15554281 Field Fleet',
    caption: 'Obliterate Earthmoving & Drainage flatbed toolbox decal displaying verified licence and phone.',
  },
];
