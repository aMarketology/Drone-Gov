// Central content for the Products, Solutions, Integration, Learn and FAQ sections.
// Source of truth: client-approved answers (Dec 2026). Do NOT add specs, partners or
// customers here that the client has not approved (see plan.md / scoping-doc.md).

export const SITE_URL = 'https://resoluteisr.com'

/* ------------------------------------------------------------------ */
/* Group 3 classification (DoD JP 3-30)                                */
/* ------------------------------------------------------------------ */
export const group3 = {
  title: 'Group 3 UAS',
  summary:
    'Group 3 is the U.S. Department of Defense and FAA-aligned class for unmanned aircraft weighing more than 55 lbs and less than 1,320 lbs at maximum takeoff weight, flying below 18,000 ft MSL at under 250 knots.',
  criteria: [
    { label: 'Max takeoff weight', value: '> 55 lbs and < 1,320 lbs' },
    { label: 'Operating altitude', value: 'Below 18,000 ft MSL' },
    { label: 'Airspeed', value: 'Under 250 knots' },
  ],
}

/* ------------------------------------------------------------------ */
/* Resolute Eagle                                                      */
/* ------------------------------------------------------------------ */
export const engines = [
  {
    id: 'RE-400',
    name: 'XRDi RE-400',
    displacement: '400cc',
    range: '600 nm',
    endurance: '10–12 hours',
    blurb: 'Multi-fuel 400cc engine. Balanced range and endurance with maximum power for heavier payload configurations.',
  },
  {
    id: 'RE-200',
    name: 'XRDi RE-200',
    displacement: '200cc',
    range: '1,000 nm',
    endurance: '21 hours',
    blurb: 'Multi-fuel 200cc engine. Maximum range and endurance for persistent, long-range missions.',
  },
]

export const eagleSpecs: { label: string; value: string }[] = [
  { label: 'Classification', value: 'Group 3 UAS' },
  { label: 'Max range', value: '600 nm (RE-400) / 1,000 nm (RE-200)' },
  { label: 'Endurance', value: '10–12 hours (RE-400) / 21 hours (RE-200)' },
  { label: 'Max takeoff weight (MTOW)', value: '350 lbs' },
  { label: 'Wingspan', value: '18.2 ft' },
  { label: 'Cruise speed', value: '70–100 KIAS' },
  { label: 'Service ceiling', value: '21,000 ft density altitude' },
  { label: 'Engine / fuel', value: 'Multi-fuel XRDi RE-400 (400cc) or XRDi RE-200 (200cc)' },
  { label: 'Payload capacity', value: 'Fuselage bay (up to 80 lbs tested) plus under-wing hardpoints' },
  { label: 'Fuselage bay dimensions', value: '10.5 in L × 8.66 in W × 11 in H' },
  { label: 'Launch', value: 'Pneumatic launcher and javelin (runway independent)' },
  { label: 'Recovery', value: 'Belly landing on a Kevlar skid tray with four pads (runway independent)' },
]

export const eagleHighlights = [
  { title: 'Runway independent', body: 'Launches from a pneumatic launcher and recovers on a skid tray, so missions do not depend on prepared runways, on land or at sea.' },
  { title: 'Long endurance', body: 'Up to 21 hours aloft and up to 1,000 nm of range with the RE-200 engine option.' },
  { title: 'Heavy, flexible payload', body: 'An 80 lb-tested fuselage bay plus under-wing hardpoints supports multiple payloads in different configurations.' },
  { title: 'Multi-fuel engines', body: 'Built around XRDi multi-fuel engines, designed and built within the same family of companies (The Heligroup, Inc.).' },
]

/* ------------------------------------------------------------------ */
/* Payloads (sensors)  – Arkeus and Trillium only                      */
/* ------------------------------------------------------------------ */
export type ProductItem = {
  slug: string
  name: string
  category: string
  short: string
  overview: string
  highlights: string[]
  missions: string[] // solution slugs
  news?: { title: string; href: string }[]
  image?: string
}

export const payloads: ProductItem[] = [
  {
    slug: 'trillium',
    name: 'Trillium',
    category: 'Sensor payload',
    short: 'Gimbaled EO/IR sensing integrated with the Resolute Eagle and its ground control station.',
    overview:
      'Trillium is a confirmed, integrated payload partner for the Resolute Eagle. The sensor has been proven on the aircraft and is operated from the Resolute Eagle ground control station, giving operators live imagery for ISR missions.',
    highlights: [
      'Integrated and proven on the Resolute Eagle',
      'Operated from the Resolute Eagle ground control station',
      'Flies in the fuselage bay or on under-wing hardpoints, depending on configuration',
      'Can fly alongside other payloads in supported configurations',
    ],
    missions: ['maritime-domain-awareness', 'long-range-isr', 'border-protection', 'force-protection', 'search-and-rescue'],
    image: '/IMG_1198 Kenneth Burger.JPG',
  },
  {
    slug: 'arkeus',
    name: 'Arkeus',
    category: 'Sensor payload',
    short: 'Arkeus Warden optical radar integrated on the Resolute Eagle.',
    overview:
      'Arkeus is a confirmed, integrated payload partner for the Resolute Eagle. The Arkeus Warden integration has been demonstrated on the aircraft, including in cold-weather operations, and the sensor is proven on the platform.',
    highlights: [
      'Integrated and proven on the Resolute Eagle',
      'Warden integration demonstrated in cold-weather operations',
      'Supports wide-area detection and cueing of other sensors',
      'Can fly alongside other payloads in supported configurations',
    ],
    missions: ['maritime-domain-awareness', 'long-range-isr', 'border-protection', 'anti-piracy', 'force-protection'],
    news: [
      { title: 'Resolute Eagle masters cold: Arkeus Warden integration', href: '/news/resolute-eagle-masters-cold-arkeus-warden-integration' },
      { title: 'Arkeus and Resolute ISR deliver disruptive ISR', href: '/news/arkeus-resolute-isr-deliver-disruptive-isr-us-department-war' },
    ],
    image: '/IMG_1199 Kenneth Burger.JPG',
  },
]

/* ------------------------------------------------------------------ */
/* Radios & communications                                             */
/* ------------------------------------------------------------------ */
export const radios: ProductItem[] = [
  {
    slug: 'pleo-satcom',
    name: 'pLEO SATCOM (Starlink / Starshield)',
    category: 'Beyond-line-of-sight link (primary)',
    short: 'Proliferated LEO satellite communications for beyond-line-of-sight command, control and payload data.',
    overview:
      'pLEO SATCOM, using Starlink and Starshield, is the primary beyond-line-of-sight link for the Resolute Eagle. It extends control and sensor data far past the radio horizon, which is essential for the aircraft’s long-range missions.',
    highlights: ['Primary command, control and data link', 'Beyond line of sight', 'Supports long-range and persistent missions', 'Paired with a Starlink ground dish at the ground station'],
    missions: ['long-range-isr', 'maritime-domain-awareness', 'border-protection'],
    news: [{ title: 'Resolute Eagle integrates pLEO SATCOM', href: '/news/resolute-eagle-integrates-pleo-satcom' }],
  },
  {
    slug: 'silvus-streamcaster',
    name: 'Silvus StreamCaster 4400',
    category: 'Line-of-sight MANET (secondary)',
    short: 'MANET air-to-ground radio for line-of-sight command, control and video.',
    overview:
      'The Silvus StreamCaster 4400 is the secondary, line-of-sight link. This MANET radio carries control and sensor data between the aircraft and the ground station, and can network with other nodes.',
    highlights: ['Secondary line-of-sight link', 'MANET air-to-ground networking', 'Shipped as part of the ground control station'],
    missions: ['force-protection', 'border-protection', 'search-and-rescue'],
  },
  {
    slug: 'persistent-mpu5',
    name: 'Persistent Systems MPU5',
    category: 'Mobile ad hoc network radio',
    short: 'Supported MANET radio for networked ISR operations.',
    overview:
      'The Persistent Systems MPU5 is a supported radio option on the Resolute Eagle, enabling the aircraft to operate as a node in a mobile ad hoc network.',
    highlights: ['Supported radio option', 'Networked operations as a MANET node', 'Selected for the Resolute Eagle'],
    missions: ['force-protection', 'border-protection'],
    news: [{ title: 'Persistent Systems MPU5 selected for the Resolute Eagle', href: '/news/pae-isr-selects-persistent-systems-mpu5-for-resolute-eagle' }],
  },
  {
    slug: 'loi3-atak',
    name: 'LOI 3 with ATAK',
    category: 'Interoperability',
    short: 'Level of Interoperability 3 operations with ATAK situational awareness.',
    overview:
      'The Resolute Eagle supports Level of Interoperability (LOI) 3 operations and works with ATAK, so teams can receive aircraft data and imagery in the tools they already use.',
    highlights: ['LOI 3 operations', 'ATAK-compatible situational awareness', 'Fits existing ground-team workflows'],
    missions: ['force-protection', 'search-and-rescue', 'border-protection'],
    news: [{ title: 'Resolute Eagle demonstrates LOI 3 operations', href: '/news/resolute-eagle-demonstrates-loi3-operations-ktac' }],
  },
]

/* ------------------------------------------------------------------ */
/* Accessories / ground segment                                        */
/* ------------------------------------------------------------------ */
export const accessories: { name: string; category: string; body: string; partner?: boolean }[] = [
  { name: 'Alienware operator workstation', category: 'Ground control station', body: 'Operator workstation used to fly and manage the Resolute Eagle.' },
  { name: 'Payload workstation laptops', category: 'Ground control station', body: 'Dedicated laptops for sensor operators to control payloads and view imagery.' },
  { name: 'Silvus StreamCaster MANET LOS radio', category: 'Communications', body: 'Air-to-ground line-of-sight radio shipped with the ground station.' },
  { name: 'Cradlepoint E300', category: 'Networking', body: 'Cellular and network router for connecting the ground station.' },
  { name: 'Starlink ground dish', category: 'Communications', body: 'Ground-side satellite terminal for beyond-line-of-sight operations.' },
  { name: 'Pneumatic launcher and javelin', category: 'Launch', body: 'Runway-independent launch system for the Resolute Eagle.' },
  { name: 'Kevlar skid tray with four pads', category: 'Recovery', body: 'Recovery surface for runway-independent belly landings.' },
  {
    name: 'UXV Technologies',
    category: 'Recommended partner',
    body: 'Recommended and integrated partner for ground control hardware. Not manufactured by Resolute ISR.',
    partner: true,
  },
]

/* ------------------------------------------------------------------ */
/* Solutions                                                           */
/* ------------------------------------------------------------------ */
export type Solution = {
  slug: string
  title: string
  eyebrow: string
  short: string
  image: string
  priority: boolean
  h1: string
  intro: string
  stats: { value: string; label: string }[]
  whatItDoes: string[]
  challenge: string[]
  capabilities: { title: string; detail: string }[]
  conceptOfOps: { step: string; title: string; detail: string }[]
  approach: string[]
  engineRecommendation: { primary: string; note: string }
  payloads: string[] // payload / radio slugs
  proof?: { title: string; href: string }[]
  faq: { q: string; a: string }[]
}

export const solutions: Solution[] = [
  {
    slug: 'maritime-domain-awareness',
    title: 'Maritime Domain Awareness',
    eyebrow: 'MARITIME ISR · PERSISTENT OVERWATCH',
    short: 'Persistent, runway-independent surveillance over coastlines and open water.',
    image: '/IMG_1173 Kenneth Burger.JPG',
    priority: true,
    h1: 'Maritime Domain Awareness',
    intro:
      'Give maritime commanders continuous visibility over coastlines, exclusive economic zones, choke points, and open ocean. The runway-independent Group 3 Resolute Eagle delivers up to 21 hours of endurance, up to 1,000 nm of range, and live beyond-line-of-sight intelligence from austere coastal sites.',
    stats: [
      { value: '1,000 nm', label: 'Max range (RE-200)' },
      { value: '21 hrs', label: 'Max endurance' },
      { value: '80 lbs', label: 'Tested bay payload' },
      { value: 'None', label: 'Runway required' },
    ],
    whatItDoes: [
      'Maritime Domain Awareness (MDA) requires turning vast stretches of open water into an understandable, actionable picture. The Resolute Eagle serves as the persistent tactical air layer over littoral zones, shipping lanes, fishing grounds, and offshore infrastructure—detecting surface vessels, monitoring maritime traffic, and cueing surface assets before contacts disappear over the horizon.',
      'By pairing wide-area detection from the integrated Arkeus Warden optical radar with full-motion EO/IR identification from Trillium, a single sortie can sweep broad maritime sectors and immediately zoom in to classify vessels of interest. Multi-payload capacity—up to 80 lbs tested in the fuselage bay plus under-wing hardpoints—lets operators fly complementary sensors together rather than trading coverage for identification.',
      'Unlike crewed maritime patrol aircraft that require long runways, hangars, and high operating costs, the Resolute Eagle launches via pneumatic launcher and recovers on a Kevlar skid tray. Intelligence flows back to command centers beyond line of sight over pLEO SATCOM (Starlink / Starshield) or locally over Silvus MANET.',
    ],
    challenge: [
      'Open water is immense, traffic is dense, and dark vessels routinely turn off transponders or hug remote coastlines where shore radar cannot see. Crewed aircraft and patrol ships cannot stay on station continuously without exhausting crews and budgets.',
      'Many coastal operating areas, islands, and forward staging sites lack prepared airfields. Maritime forces need a long-endurance Group 3 platform that deploys with a small footprint, operates without a runway, and streams decision-quality data directly to maritime operations centers.',
    ],
    capabilities: [
      {
        title: 'Wide-area maritime search & cueing',
        detail: 'Pair Arkeus Warden optical radar with Trillium EO/IR to detect small and large surface contacts across wide swaths of ocean and cue optical identification automatically.',
      },
      {
        title: 'Beyond-line-of-sight maritime C2',
        detail: 'Maintain command, control, and live sensor feeds far past the radio horizon using pLEO SATCOM (Starlink / Starshield), backed by Silvus StreamCaster 4400 line-of-sight MANET.',
      },
      {
        title: 'Austere coastal & expeditionary launch',
        detail: 'Launch via pneumatic launcher and javelin and recover by belly landing on a Kevlar skid tray with four pads—no runway or airfield infrastructure required.',
      },
      {
        title: 'Multi-fuel expeditionary logistics',
        detail: 'Powered by XRDi multi-fuel engines (RE-200 or RE-400), simplifying fuel logistics across coastal outposts and expeditionary maritime deployments.',
      },
    ],
    conceptOfOps: [
      {
        step: '01',
        title: 'Austere launch & transit',
        detail: 'Launch from a coastal site using the pneumatic launcher and climb to transit altitude at 70–100 KIAS, reaching offshore patrol boxes up to hundreds of nautical miles out.',
      },
      {
        step: '02',
        title: 'Wide-area maritime sweep',
        detail: 'Establish persistent orbit over the EEZ, shipping corridor, or coastal approach. Wide-area sensors scan for vessels, anomalies, and dark targets.',
      },
      {
        step: '03',
        title: 'Identification & BLOS relay',
        detail: 'Cross-cue Trillium EO/IR to classify vessels and stream live video and telemetry back to the ground control station over pLEO SATCOM or Silvus LOS.',
      },
      {
        step: '04',
        title: 'Skid-tray recovery & turnaround',
        detail: 'Return after up to 10–21 hours aloft and recover via belly landing on the Kevlar skid tray for rapid inspection, refueling, and next-sortie launch.',
      },
    ],
    approach: [
      'Launch from a pneumatic launcher and recover on a Kevlar skid tray without a prepared runway.',
      'Stay aloft for 10–12 hours (RE-400) or up to 21 hours (RE-200) for continuous coastal and offshore coverage.',
      'Cover up to 600 nm (RE-400) or 1,000 nm (RE-200) of range on multi-fuel XRDi propulsion.',
      'Fly integrated Arkeus and Trillium sensors, alone or together, to detect, track, and identify vessels.',
      'Stream live data beyond line of sight over pLEO SATCOM (Starlink / Starshield), with Silvus MANET as the secondary link.',
      'Integrate customer-specific maritime payloads rapidly through Resolute’s modular SWaP-C architecture.',
    ],
    engineRecommendation: {
      primary: 'XRDi RE-200 (200cc)',
      note: 'Recommended for maximum offshore reach (up to 1,000 nm) and up to 21 hours on station. Choose the XRDi RE-400 (400cc) when carrying heavier multi-sensor maritime packages over 600 nm / 10–12 hour patrols.',
    },
    payloads: ['arkeus', 'trillium', 'pleo-satcom', 'silvus-streamcaster'],
    proof: [{ title: 'Resolute Eagle at the U.S. 4th Fleet / Salvadoran Navy FLEX 2025 Demo', href: '/news/resolute-eagle-salvadoran-navy-flex-2025' }],
    faq: [
      { q: 'Can the Resolute Eagle operate without a runway?', a: 'Yes. It launches using a pneumatic launcher and javelin and recovers by belly landing on a Kevlar skid tray with four pads, so no runway is needed.' },
      { q: 'How long can it stay on station for maritime patrol?', a: 'Endurance is 10–12 hours with the XRDi RE-400 engine and up to 21 hours with the XRDi RE-200 engine.' },
      { q: 'Which sensors are available for maritime missions?', a: 'Arkeus and Trillium are integrated, proven payload partners. Because the fuselage bay (tested to 80 lbs) and under-wing hardpoints support multiple payloads, they can fly together, and we also integrate customer-requested payloads.' },
      { q: 'How does the aircraft send maritime data from far offshore?', a: 'pLEO SATCOM (Starlink / Starshield) is the primary beyond-line-of-sight link for command, control, and sensor data, with Silvus StreamCaster 4400 as the secondary line-of-sight link.' },
    ],
  },
  {
    slug: 'long-range-isr',
    title: 'Long-Range ISR',
    eyebrow: 'DEEP COLLECTION · BEYOND LINE OF SIGHT',
    short: 'Up to 1,000 nm of range and 21 hours of endurance for deep, persistent ISR.',
    image: '/IMG_1198 Kenneth Burger.JPG',
    priority: true,
    h1: 'Long-Range ISR',
    intro:
      'Extend intelligence, surveillance, and reconnaissance far beyond the tactical horizon. The Group 3 Resolute Eagle combines up to 1,000 nm of range, 21 hours of endurance, a 21,000 ft density altitude ceiling, and pLEO SATCOM to keep persistent sensors on target deep in the operating area.',
    stats: [
      { value: '1,000 nm', label: 'Max range (RE-200)' },
      { value: '21 hrs', label: 'Max endurance' },
      { value: '21,000 ft', label: 'Ceiling (DA)' },
      { value: '70–100', label: 'Cruise (KIAS)' },
    ],
    whatItDoes: [
      'Long-Range ISR bridges the gap between short-range tactical drones and scarce, runway-bound strategic assets. The Resolute Eagle launches from forward or austere locations without an airfield, transits deep into the area of interest at 70–100 KIAS, and maintains persistent collection for up to 21 hours on a single sortie.',
      'At 350 lbs MTOW with an 18.2 ft wingspan, the aircraft delivers Group 3 efficiency with above-class payload volume: a 10.5" L × 8.66" W × 11" H fuselage bay tested up to 80 lbs plus under-wing hardpoints. That allows operators to combine wide-area detection (Arkeus) with EO/IR identification (Trillium) or customer-provided specialty payloads.',
      'Primary pLEO SATCOM (Starlink / Starshield) eliminates line-of-sight range ceilings, keeping operators in full command of the aircraft and payload from the ground control station while delivering live intelligence to decision-makers.',
    ],
    challenge: [
      'Distant objectives, dispersed operating areas, and mountainous or maritime terrain quickly outrun small Group 1 and Group 2 drones—both in fuel endurance and radio line of sight.',
      'Meanwhile, larger Group 4 and Group 5 systems require prepared runways, heavy logistics tails, and high hourly costs. Commanders need a rugged, runway-independent Group 3 platform that reaches deep, carries serious multi-sensor payloads, and stays aloft all day or night.',
    ],
    capabilities: [
      {
        title: 'True beyond-line-of-sight reach',
        detail: 'pLEO SATCOM (Starlink / Starshield) provides high-bandwidth primary C2 and sensor transport far beyond the radio horizon, paired with Silvus StreamCaster 4400 and MPU5 support.',
      },
      {
        title: 'Configurable range vs. payload power',
        detail: 'Select the XRDi RE-200 for 1,000 nm / 21-hour deep persistence or the XRDi RE-400 for 600 nm / 10–12 hours with maximum propulsion margin for heavier payload suites.',
      },
      {
        title: 'High-altitude operational envelope',
        detail: 'Operates up to 21,000 ft density altitude at 70–100 KIAS cruise, clearing terrain and expanding sensor line-of-sight footprints.',
      },
      {
        title: 'Multi-payload modular bay',
        detail: 'Fuselage bay (10.5" × 8.66" × 11", up to 80 lbs tested) plus under-wing hardpoints let multiple sensors fly simultaneously or swap rapidly between missions.',
      },
    ],
    conceptOfOps: [
      {
        step: '01',
        title: 'Forward deployment & launch',
        detail: 'Set up the pneumatic launcher and ground control station (Alienware workstations, Starlink ground dish, Cradlepoint E300, Silvus radio) without needing an airfield.',
      },
      {
        step: '02',
        title: 'Long-range BLOS ingress',
        detail: 'Transit to distant collection areas under pLEO SATCOM control, cruising efficiently at 70–100 KIAS up to 21,000 ft DA.',
      },
      {
        step: '03',
        title: 'Persistent multi-sensor collection',
        detail: 'Loiter on station for hours, operating Arkeus, Trillium, or custom-integrated payloads while streaming live intelligence to analysts and command posts.',
      },
      {
        step: '04',
        title: 'Autonomous return & skid recovery',
        detail: 'Return to the launch site or a designated recovery zone and land on the Kevlar skid tray for fast turnaround.',
      },
    ],
    approach: [
      'Choose the XRDi RE-200 for up to 1,000 nm of range and 21 hours of endurance, or the RE-400 for 600 nm and 10–12 hours.',
      'Cruise at 70–100 KIAS up to 21,000 ft density altitude to maximize sensor coverage.',
      'Maintain command, control, and sensor data beyond line of sight over pLEO SATCOM (Starlink / Starshield).',
      'Carry up to 80 lbs (tested) in the fuselage bay plus under-wing hardpoints for multi-sensor ISR.',
      'Deploy from austere sites with runway-independent pneumatic launch and Kevlar skid-tray recovery.',
    ],
    engineRecommendation: {
      primary: 'XRDi RE-200 (200cc)',
      note: 'Built for maximum deep-reach endurance—up to 1,000 nm and 21 hours aloft. Use the XRDi RE-400 when mission profiles prioritize heavier payload loads over 600 nm / 10–12 hour sorties.',
    },
    payloads: ['arkeus', 'trillium', 'pleo-satcom', 'persistent-mpu5'],
    proof: [{ title: 'Resolute Eagle demonstrates advanced ISR capabilities', href: '/news/resolute-eagle-demonstrates-advanced-isr-capabilities' }],
    faq: [
      { q: 'What is the maximum range of the Resolute Eagle?', a: 'Up to 1,000 nm with the XRDi RE-200 engine, and 600 nm with the XRDi RE-400 engine.' },
      { q: 'How is the aircraft controlled beyond line of sight?', a: 'Through pLEO SATCOM using Starlink / Starshield as the primary link. Silvus StreamCaster 4400 MANET is the secondary line-of-sight link, and Persistent Systems MPU5 is also supported.' },
      { q: 'What weight class is the Resolute Eagle?', a: 'It is a Group 3 UAS (DoD JP 3-30: >55 lbs to <1,320 lbs) with a maximum takeoff weight of 350 lbs.' },
      { q: 'Can it carry multiple ISR sensors on one long-range flight?', a: 'Yes. The fuselage bay (10.5" × 8.66" × 11", tested to 80 lbs) and under-wing hardpoints support multi-payload configurations.' },
    ],
  },
  {
    slug: 'border-protection',
    title: 'Border Protection',
    eyebrow: 'WIDE-AREA SURVEILLANCE · PERSISTENT PATROL',
    short: 'Wide-area surveillance for remote, hard-to-patrol border regions.',
    image: '/Border Protection.jpg',
    priority: false,
    h1: 'Border Protection',
    intro:
      'Maintain persistent aerial awareness across hundreds of miles of remote, rugged border terrain. The Resolute Eagle flies up to 21 hours per sortie, launches without a runway near the area of interest, and streams live sensor data directly to border operations centers and patrol teams.',
    stats: [
      { value: '21 hrs', label: 'Max endurance' },
      { value: '1,000 nm', label: 'Max range' },
      { value: 'LOI 3', label: 'ATAK compatible' },
      { value: 'None', label: 'Runway required' },
    ],
    whatItDoes: [
      'Border protection missions demand continuous coverage over long, sparsely populated corridors where fixed towers have blind spots and ground patrols can only cover a fraction of the terrain at once. The Resolute Eagle provides a persistent overhead layer that detects movement across wide sectors and cues ground units to exact locations.',
      'Flying at 70–100 KIAS up to 21,000 ft density altitude, the aircraft monitors remote desert, mountain, river, and coastal borders for full shift durations—10–12 hours with the RE-400 or up to 21 hours with the RE-200. Integrated Arkeus wide-area optical radar and Trillium EO/IR sensors work together to spot activity early and confirm what is on the ground.',
      'With Silvus StreamCaster 4400, Persistent Systems MPU5, pLEO SATCOM, and LOI 3 ATAK interoperability, live imagery and coordinates reach both central command stations and mobile field teams in real time.',
    ],
    challenge: [
      'Borders span hundreds of miles of unforgiving terrain—canyons, dense brush, mountains, and arid expanses—far from airfields and communications infrastructure. Fixed sensor towers are expensive to build and easy to route around.',
      'Crewed helicopters and fixed-wing patrol aircraft carry high hourly operating costs and limited endurance, leaving coverage gaps between shifts. Agencies need persistent, cost-effective aerial surveillance that operates close to the border without requiring an airport.',
    ],
    capabilities: [
      {
        title: 'Full-shift & multi-shift persistence',
        detail: 'Stay on station for 10–12 hours (RE-400) or up to 21 hours (RE-200), eliminating the frequent handoffs and coverage gaps of short-endurance drones.',
      },
      {
        title: 'Wide-area detection to positive ID',
        detail: 'Combine Arkeus wide-area sensing with Trillium EO/IR gimbals to scan broad border corridors and zoom in to identify vehicles, groups, or terrain features.',
      },
      {
        title: 'Direct dissemination to patrol teams',
        detail: 'Push real-time situational awareness to mobile teams via Silvus MANET, Persistent MPU5, and LOI 3 with ATAK, while pLEO SATCOM keeps headquarters connected.',
      },
      {
        title: 'Forward staging without airfields',
        detail: 'Deploy directly to remote border sectors using the pneumatic launcher and Kevlar skid tray—cutting transit time and maximizing time on station.',
      },
    ],
    conceptOfOps: [
      {
        step: '01',
        title: 'Forward sector staging',
        detail: 'Deploy the Resolute Eagle and ground control station to a forward operating location near the border sector—no runway required.',
      },
      {
        step: '02',
        title: 'Corridor patrol & detection',
        detail: 'Fly persistent patrol tracks along remote border corridors, using wide-area sensors to monitor crossings, trails, and choke points.',
      },
      {
        step: '03',
        title: 'Verification & team cueing',
        detail: 'Verify contacts with EO/IR imagery and share live positions and video with ground patrol units via ATAK and MANET radios.',
      },
      {
        step: '04',
        title: 'Recovery & continuous rotation',
        detail: 'Recover on the Kevlar skid tray after extended endurance sorties, refuel on multi-fuel logistics, and relaunch to sustain coverage.',
      },
    ],
    approach: [
      'Deliver persistent corridor coverage with 10–21 hours of endurance per sortie.',
      'Deploy close to remote border sectors with runway-independent launch and recovery.',
      'Combine integrated Arkeus and Trillium sensors for wide-area detection and EO/IR verification.',
      'Connect headquarters and field patrols via pLEO SATCOM, Silvus StreamCaster, MPU5, and ATAK.',
    ],
    engineRecommendation: {
      primary: 'XRDi RE-200 (200cc)',
      note: 'Ideal for maximizing shift length (up to 21 hours) and corridor reach (up to 1,000 nm). Choose the RE-400 when operating heavier multi-payload sensor suites on 10–12 hour patrols.',
    },
    payloads: ['arkeus', 'trillium', 'silvus-streamcaster', 'persistent-mpu5', 'pleo-satcom', 'loi3-atak'],
    proof: [{ title: 'PAE ISR to provide UAS platform for DHS border security operations', href: '/news/pae-isr-to-provide-uas-platform-for-dhs-border-security-operations' }],
    faq: [
      { q: 'Can the aircraft stay up for a full shift?', a: 'Yes. Endurance is 10–12 hours with the RE-400 engine and up to 21 hours with the RE-200 engine, covering one or more full shifts on a single sortie.' },
      { q: 'Can it share data with ground patrol teams?', a: 'Yes. It supports Silvus StreamCaster 4400, Persistent Systems MPU5, pLEO SATCOM, and LOI 3 operations with ATAK so field teams can view live situational awareness.' },
      { q: 'Does border deployment require an airport or paved strip?', a: 'No. The Resolute Eagle launches via pneumatic launcher and recovers by belly landing on a Kevlar skid tray.' },
      { q: 'Can we integrate our own border surveillance sensor?', a: 'Yes. Resolute’s engineering team provides modular custom integration based on your payload’s SWaP-C specifications.' },
    ],
  },
  {
    slug: 'force-protection',
    title: 'Force Protection',
    eyebrow: 'TACTICAL OVERWATCH · EDGE SITUATIONAL AWARENESS',
    short: 'Overwatch for convoys, bases and forward teams.',
    image: '/Force Protection.jpg',
    priority: false,
    h1: 'Force Protection',
    intro:
      'Give forward operating bases, convoys, and dispersed ground teams an uninterrupted eye beyond the next ridge. The Resolute Eagle launches from the field without a runway, stays overhead for up to 21 hours, and feeds live EO/IR and wide-area intelligence straight into ATAK and tactical MANET networks.',
    stats: [
      { value: 'LOI 3', label: 'ATAK integration' },
      { value: '21 hrs', label: 'Max endurance' },
      { value: '80 lbs', label: 'Tested bay payload' },
      { value: 'None', label: 'Runway required' },
    ],
    whatItDoes: [
      'Force protection depends on early warning—seeing threats, route obstructions, and movement around bases or along convoy corridors before ground personnel are exposed. The Resolute Eagle acts as a dedicated tactical air node overhead, giving commanders continuous situational awareness around the perimeter and far ahead of moving formations.',
      'Because the aircraft operates up to 21,000 ft density altitude and carries both Arkeus wide-area optical sensing and Trillium EO/IR payloads, it can simultaneously watch approaches, monitor key intersections, and track vehicles or personnel of interest without alerting them.',
      'Tactical interoperability is built in: with Silvus StreamCaster 4400, Persistent Systems MPU5, pLEO SATCOM, and LOI 3 ATAK support, live imagery and target locations flow directly into the tools ground teams already carry.',
    ],
    challenge: [
      'Forward bases and mobile convoys operate in dynamic, austere environments where blind spots—terrain masks, urban edges, and long supply routes—create vulnerability. Sending manned patrols or helicopters to clear every approach puts additional personnel at risk.',
      'Small hand-launched drones lack the endurance to stay overhead through an entire movement or watch cycle, and they cannot carry multi-sensor payloads or persistent communications relays.',
    ],
    capabilities: [
      {
        title: 'Route reconnaissance & convoy overwatch',
        detail: 'Fly ahead of moving formations at 70–100 KIAS to inspect choke points, bridges, and flanking terrain before vehicles arrive.',
      },
      {
        title: 'Base perimeter & approach security',
        detail: 'Maintain persistent orbits around forward sites for 10–21 hours, detecting movement across wide approaches with Arkeus and verifying with Trillium EO/IR.',
      },
      {
        title: 'Direct tactical network & ATAK feed',
        detail: 'Integrate into Silvus StreamCaster and Persistent MPU5 MANET meshes with LOI 3 ATAK compatibility so teams at the edge share the same live picture.',
      },
      {
        title: 'Expeditionary launch from forward sites',
        detail: 'Operate directly from austere bases via pneumatic launcher and Kevlar skid-tray recovery—no runway required.',
      },
    ],
    conceptOfOps: [
      {
        step: '01',
        title: 'Field launch',
        detail: 'Launch directly from the forward operating site via pneumatic launcher, putting eyes in the sky without waiting for theater-level air support.',
      },
      {
        step: '02',
        title: 'Perimeter or route overwatch',
        detail: 'Orbit above the base or lead the convoy corridor, scanning approaches and key terrain with integrated EO/IR and wide-area sensors.',
      },
      {
        step: '03',
        title: 'Real-time ATAK dissemination',
        detail: 'Stream imagery and coordinates directly to ground teams over Silvus MANET, MPU5, and ATAK, while pLEO SATCOM keeps higher headquarters informed.',
      },
      {
        step: '04',
        title: 'Skid-tray recovery',
        detail: 'Recover safely on the Kevlar skid tray at the forward site, refuel, and prepare for the next overwatch cycle.',
      },
    ],
    approach: [
      'Launch and recover directly from austere forward sites without a runway.',
      'Deliver continuous overwatch for 10–12 hours (RE-400) to 21 hours (RE-200).',
      'Stream live imagery from integrated Trillium and Arkeus sensors.',
      'Share the tactical picture directly with ground teams via LOI 3 with ATAK.',
      'Operate on Silvus StreamCaster 4400 and Persistent Systems MPU5 MANET networks, plus pLEO SATCOM.',
    ],
    engineRecommendation: {
      primary: 'XRDi RE-400 (400cc)',
      note: 'Well-suited for heavy multi-payload tactical overwatch and MANET relay configurations (10–12 hours / 600 nm). Choose the RE-200 when maximum 21-hour continuous base overwatch is the top priority.',
    },
    payloads: ['trillium', 'arkeus', 'silvus-streamcaster', 'loi3-atak', 'persistent-mpu5'],
    proof: [{ title: 'Resolute Eagle demonstrates LOI 3 operations', href: '/news/resolute-eagle-demonstrates-loi3-operations-ktac' }],
    faq: [
      { q: 'Does the Resolute Eagle work with ATAK?', a: 'Yes. It supports Level of Interoperability (LOI) 3 operations with ATAK so ground teams can receive live imagery and situational awareness in the tools they already use.' },
      { q: 'Which tactical radios are supported for force protection?', a: 'Silvus StreamCaster 4400 MANET, Persistent Systems MPU5, and pLEO SATCOM (Starlink / Starshield) are all supported.' },
      { q: 'Can it operate from a forward operating base without a runway?', a: 'Yes. It launches from a pneumatic launcher and javelin and recovers via belly landing on a Kevlar skid tray.' },
      { q: 'How long can it maintain overwatch over a base or convoy?', a: '10–12 hours with the RE-400 engine and up to 21 hours with the RE-200 engine.' },
    ],
  },
  {
    slug: 'anti-piracy',
    title: 'Anti-Piracy',
    eyebrow: 'MARITIME SECURITY · VESSEL TRACKING',
    short: 'Detect and track suspicious vessels far from shore.',
    image: '/Anti-Piracy.jpg',
    priority: false,
    h1: 'Anti-Piracy Surveillance',
    intro:
      'Protect commercial shipping lanes and coastal waters from illicit boarding and maritime piracy. The Resolute Eagle searches wide ocean expanses for up to 21 hours, detects small fast-moving craft, and streams live vessel tracking beyond line of sight to maritime security forces.',
    stats: [
      { value: '1,000 nm', label: 'Max range (RE-200)' },
      { value: '21 hrs', label: 'Max endurance' },
      { value: 'BLOS', label: 'pLEO SATCOM' },
      { value: 'Group 3', label: '350 lb MTOW' },
    ],
    whatItDoes: [
      'Anti-piracy operations require spotting small skiffs, mother ships, and unusual rendezvous behavior across thousands of square miles of open water—long before a vessel closes on commercial shipping. The Resolute Eagle provides persistent aerial search over high-risk corridors, turning vast blind zones into monitored lanes.',
      'By combining Arkeus Warden optical radar for wide-area surface detection with Trillium EO/IR for close-in visual identification, operators can distinguish fishing traffic from suspicious craft and maintain continuous track as surface response assets intercept.',
      'With pLEO SATCOM (Starlink / Starshield) as the primary link, maritime security centers receive live video and positional updates far beyond coastal radio range, enabling coordinated interdiction across wide maritime theaters.',
    ],
    challenge: [
      'Piracy networks exploit the sheer scale of international shipping corridors and the low radar cross-section of small fiberglass or wooden skiffs. Patrol vessels can only see to their masthead horizon, and crewed maritime aircraft are too costly to keep overhead continuously.',
      'High-risk coastal regions often have limited airfield access, making runway-dependent patrol aircraft difficult to stage near the threat area.',
    ],
    capabilities: [
      {
        title: 'Small-vessel & skiff detection',
        detail: 'Wide-area optical radar (Arkeus) paired with EO/IR (Trillium) helps locate small surface craft across wide ocean search areas and classify vessel behavior.',
      },
      {
        title: 'Persistent shipping-lane patrol',
        detail: 'Cover up to 600–1,000 nm and loiter for 10–21 hours per sortie to maintain sustained surveillance over high-risk transit corridors.',
      },
      {
        title: 'Beyond-line-of-sight maritime relay',
        detail: 'Stream live tracking and EO/IR video directly to maritime operations centers over pLEO SATCOM (Starlink / Starshield).',
      },
      {
        title: 'Runway-independent coastal staging',
        detail: 'Launch via pneumatic launcher and recover on a Kevlar skid tray from small coastal sites without requiring an airport.',
      },
    ],
    conceptOfOps: [
      {
        step: '01',
        title: 'Coastal launch & corridor transit',
        detail: 'Launch from a coastal staging site without a runway and transit out to high-risk shipping lanes at 70–100 KIAS.',
      },
      {
        step: '02',
        title: 'Wide-area surface search',
        detail: 'Sweep the corridor with integrated sensors to detect small craft, mother ships, and anomalous vessel convergence.',
      },
      {
        step: '03',
        title: 'Target classification & tracking',
        detail: 'Cue Trillium EO/IR to positively identify suspicious vessels and maintain continuous visual track while relaying live feeds via pLEO SATCOM.',
      },
      {
        step: '04',
        title: 'Response coordination & recovery',
        detail: 'Guide surface security forces to intercept while staying safely overhead, then return for skid-tray recovery and rapid turnaround.',
      },
    ],
    approach: [
      'Search wide stretches of open water with 10–21 hours of endurance and up to 1,000 nm of range.',
      'Pair Arkeus detection and cueing with Trillium EO/IR identification on a single multi-payload airframe.',
      'Deliver live vessel tracks and video beyond line of sight over pLEO SATCOM.',
      'Stage from austere coastal locations using runway-independent launch and recovery.',
    ],
    engineRecommendation: {
      primary: 'XRDi RE-200 (200cc)',
      note: 'Maximizes offshore reach (up to 1,000 nm) and endurance (up to 21 hours) over distant shipping corridors. Select the RE-400 for heavier multi-sensor packages on 600 nm / 10–12 hour patrols.',
    },
    payloads: ['arkeus', 'trillium', 'pleo-satcom', 'silvus-streamcaster'],
    faq: [
      { q: 'Can it launch from a vessel or small coastal site?', a: 'The Resolute Eagle is runway independent, using a pneumatic launcher and Kevlar skid-tray recovery. Exact site requirements depend on the mission configuration—contact us to discuss your operating platform.' },
      { q: 'How far offshore can it maintain live video and control?', a: 'With pLEO SATCOM (Starlink / Starshield) as the primary link, command, control, and sensor data operate beyond line of sight across the aircraft’s full 600–1,000 nm range.' },
      { q: 'Can it carry both wide-area detection and EO/IR sensors together?', a: 'Yes. Multiple payloads can fly together using the fuselage bay (tested up to 80 lbs) and under-wing hardpoints.' },
    ],
  },
  {
    slug: 'firefighting',
    title: 'Firefighting Support',
    eyebrow: 'WILDFIRE OVERWATCH · INCIDENT AWARENESS',
    short: 'Aerial awareness over wildfires and hard-to-reach terrain.',
    image: '/Firefighting.jpg',
    priority: false,
    h1: 'Firefighting Support',
    intro:
      'Give incident commanders continuous, real-time aerial awareness over fast-moving wildfires and rugged terrain. The Resolute Eagle stays aloft for up to 21 hours, launches from remote incident staging areas without a runway, and delivers live imagery to command posts when smoke or darkness limits crewed aircraft.',
    stats: [
      { value: '21 hrs', label: 'Max endurance' },
      { value: '21,000 ft', label: 'Ceiling (DA)' },
      { value: '80 lbs', label: 'Tested bay payload' },
      { value: 'None', label: 'Runway required' },
    ],
    whatItDoes: [
      'Large wildfires evolve rapidly across steep canyons, timber, and remote backcountry where ground crews have limited visibility. The Resolute Eagle provides persistent overhead awareness—tracking fire perimeters, spotting flare-ups and spot fires, and helping incident commanders monitor containment lines across day and night shifts.',
      'With a 21,000 ft density altitude ceiling, the aircraft handles high-elevation mountain fires where thinner air limits smaller platforms. Up to 80 lbs of tested fuselage bay payload capacity plus under-wing hardpoints allows integration of Trillium EO/IR gimbals or specialized customer-requested thermal and mapping sensors.',
      'Runway-independent launch and recovery lets crews operate close to incident command posts without competing for busy regional tanker airfields, while pLEO SATCOM and Silvus MANET keep imagery flowing to incident headquarters.',
    ],
    challenge: [
      'Wildfires move unpredictably across remote terrain, and heavy smoke, high winds, and darkness frequently ground crewed reconnaissance aircraft—leaving incident commanders without updated perimeter intelligence during critical burn periods.',
      'Short-endurance multirotors can only inspect a small section of fire line for 30–45 minutes at a time, whereas large incidents span tens of thousands of acres and require continuous monitoring for hours.',
    ],
    capabilities: [
      {
        title: 'Extended day & night fire-line monitoring',
        detail: 'Stay overhead for 10–12 hours (RE-400) or up to 21 hours (RE-200) to track perimeter growth, spot fires, and containment line integrity continuously.',
      },
      {
        title: 'High-elevation mountain performance',
        detail: 'Service ceiling of 21,000 ft density altitude supports operations over high mountain ranges and steep wildfire terrain.',
      },
      {
        title: 'Remote incident staging',
        detail: 'Launch via pneumatic launcher and recover on a Kevlar skid tray near the incident—no paved airport required.',
      },
      {
        title: 'Flexible thermal & custom sensor integration',
        detail: 'Fly integrated Trillium EO/IR sensors today, or integrate customer-requested wildfire mapping and thermal payloads via Resolute’s modular SWaP-C bay.',
      },
    ],
    conceptOfOps: [
      {
        step: '01',
        title: 'Austere incident launch',
        detail: 'Stage the pneumatic launcher and ground control station near the incident base and launch without tying up regional airfields.',
      },
      {
        step: '02',
        title: 'Perimeter & hotspot overwatch',
        detail: 'Climb above the fire zone and fly persistent tracks along active flanks, spotting flare-ups, wind shifts, and spot fires.',
      },
      {
        step: '03',
        title: 'Live command dissemination',
        detail: 'Stream live imagery to incident command over Silvus MANET or pLEO SATCOM, and share situational awareness via ATAK.',
      },
      {
        step: '04',
        title: 'Recovery & multi-shift rotation',
        detail: 'Recover on the Kevlar skid tray after extended sorties for quick refueling and relaunch.',
      },
    ],
    approach: [
      'Provide 10–21 hours of continuous incident coverage on a single sortie.',
      'Operate effectively over high-elevation terrain with a 21,000 ft density altitude ceiling.',
      'Deploy from austere staging sites without runways using pneumatic launch and skid-tray recovery.',
      'Deliver live EO/IR imagery to incident command over Silvus MANET, pLEO SATCOM, and ATAK.',
      'Support custom wildfire sensor integrations in an 80 lb-tested fuselage bay.',
    ],
    engineRecommendation: {
      primary: 'XRDi RE-400 (400cc)',
      note: 'Offers strong climb and high-density-altitude margin for mountain terrain and heavier sensor packages (10–12 hours). Choose the RE-200 when maximum 21-hour continuous overnight monitoring is the priority.',
    },
    payloads: ['trillium', 'silvus-streamcaster', 'pleo-satcom', 'loi3-atak'],
    proof: [{ title: 'Helimax Aviation works to fight wildfires', href: '/news/helimax-aviation-works-to-fight-wildfires' }],
    faq: [
      { q: 'Which payloads suit firefighting support?', a: 'Trillium EO/IR is integrated and proven today. We also integrate customer-requested thermal or mapping payloads based on your SWaP-C specs.' },
      { q: 'Can the Resolute Eagle operate in mountainous terrain?', a: 'Yes. It has a service ceiling of 21,000 ft density altitude and does not require a runway to launch or recover.' },
      { q: 'How long can it stay over a wildfire incident?', a: '10–12 hours with the RE-400 engine and up to 21 hours with the RE-200 engine.' },
    ],
  },
  {
    slug: 'search-and-rescue',
    title: 'Search and Rescue',
    eyebrow: 'WIDE-AREA SEARCH · RAPID RESPONSE',
    short: 'Cover large search areas for hours without a runway.',
    image: '/Search and Rescue.jpg',
    priority: false,
    h1: 'Search and Rescue Support',
    intro:
      'When every hour counts across vast wilderness, mountains, or open water, the Resolute Eagle puts persistent aerial search overhead fast—without waiting for an airfield. Fly up to 21 hours, cover hundreds of nautical miles, and pass live imagery and exact coordinates directly to rescue teams.',
    stats: [
      { value: '21 hrs', label: 'Max endurance' },
      { value: '1,000 nm', label: 'Max range' },
      { value: 'LOI 3', label: 'ATAK sharing' },
      { value: 'None', label: 'Runway required' },
    ],
    whatItDoes: [
      'Search and rescue (SAR) operations—over open ocean, remote backcountry, disaster zones, or rugged coastlines—require covering massive search grids thoroughly and without pause. The Resolute Eagle cruises at 70–100 KIAS for 10–21 hours per sortie, dramatically multiplying the area a rescue team can search in the critical first hours.',
      'Equipped with integrated Trillium EO/IR and optional Arkeus wide-area optical sensing, the aircraft searches broad terrain or water sectors and immediately zooms in to confirm sightings, markers, debris, or stranded vessels.',
      'Once a contact is located, the aircraft maintains overhead orbit while pushing live video and coordinates directly to ground or maritime rescue crews through Silvus MANET, pLEO SATCOM, and LOI 3 ATAK interoperability—guiding responders straight to the scene.',
    ],
    challenge: [
      'Missing persons, downed aircraft, and distressed vessels are often located in remote areas far from airfields and cell coverage. Search grids can span hundreds of square miles, and weather, terrain, or crew fatigue quickly limit helicopter search hours.',
      'Small drones lack the range and endurance to search beyond a few miles, while crewed aircraft are expensive to keep orbiting continuously once a search stretches across multiple days.',
    ],
    capabilities: [
      {
        title: 'Rapid wide-area grid search',
        detail: 'Cruise at 70–100 KIAS for up to 21 hours and up to 1,000 nm to cover expansive land or maritime search sectors on a single sortie.',
      },
      {
        title: 'Continuous target hold once located',
        detail: 'Stay on station overhead after locating a subject or vessel so rescue teams never lose visual contact during approach.',
      },
      {
        title: 'Direct ATAK & MANET coordination',
        detail: 'Share live imagery and precise coordinates with field rescue teams via LOI 3 ATAK, Silvus StreamCaster 4400, and pLEO SATCOM.',
      },
      {
        title: 'Launch close to the search area',
        detail: 'Pneumatic launch and Kevlar skid-tray recovery eliminate the need for nearby runways, getting sensors into the search grid faster.',
      },
    ],
    conceptOfOps: [
      {
        step: '01',
        title: 'Immediate field launch',
        detail: 'Set up the pneumatic launcher near the incident staging area and launch rapidly without airfield delays.',
      },
      {
        step: '02',
        title: 'Systematic search-grid sweep',
        detail: 'Fly structured search tracks over backcountry, disaster zones, or open water using integrated EO/IR and wide-area sensors.',
      },
      {
        step: '03',
        title: 'Confirmation & responder guidance',
        detail: 'Confirm sightings with Trillium EO/IR, hold orbit overhead, and relay live video and coordinates to rescue teams via ATAK and MANET.',
      },
      {
        step: '04',
        title: 'Recovery & sustained search',
        detail: 'Recover on the Kevlar skid tray, refuel, and relaunch if multi-day search operations are required.',
      },
    ],
    approach: [
      'Cover massive land or maritime search grids with 10–21 hours of endurance and up to 1,000 nm of range.',
      'Deploy close to the search area with runway-independent launch and recovery.',
      'Use integrated Trillium EO/IR and Arkeus sensors to detect and confirm sightings.',
      'Guide rescue teams directly to the location with LOI 3 ATAK, Silvus MANET, and pLEO SATCOM.',
    ],
    engineRecommendation: {
      primary: 'XRDi RE-200 (200cc)',
      note: 'Maximizes search endurance (up to 21 hours) and grid coverage (up to 1,000 nm) over remote land or ocean. Choose the RE-400 for heavier multi-sensor SAR packages on 10–12 hour sorties.',
    },
    payloads: ['trillium', 'arkeus', 'loi3-atak', 'silvus-streamcaster', 'pleo-satcom'],
    faq: [
      { q: 'Can ground or maritime rescue teams see the live imagery?', a: 'Yes. The Resolute Eagle supports Silvus StreamCaster 4400, Persistent MPU5, pLEO SATCOM, and LOI 3 operations with ATAK so rescue teams can view live situational awareness.' },
      { q: 'How large an area can it search on one flight?', a: 'With 70–100 KIAS cruise speed, 10–21 hours of endurance, and up to 1,000 nm of range, a single sortie can cover extensive land or maritime search grids.' },
      { q: 'Does it need a runway near the search area?', a: 'No. It launches from a pneumatic launcher and recovers by belly landing on a Kevlar skid tray.' },
    ],
  },
  {
    slug: 'pattern-of-life',
    title: 'Pattern of Life Recognition',
    eyebrow: 'PERSISTENT INTELLIGENCE · LONG-DWELL ANALYSIS',
    short: 'Persistent observation to understand activity over time.',
    image: '/Pattern of Life Recognition.jpg',
    priority: false,
    h1: 'Pattern of Life Recognition',
    intro:
      'True intelligence comes from seeing what is normal—and immediately recognizing what changes. With up to 21 hours of continuous endurance per sortie and beyond-line-of-sight pLEO SATCOM, the Resolute Eagle delivers the sustained, unblinking observation analysts need to build accurate pattern-of-life baselines.',
    stats: [
      { value: '21 hrs', label: 'Continuous dwell' },
      { value: '21,000 ft', label: 'Ceiling (DA)' },
      { value: '80 lbs', label: 'Tested bay payload' },
      { value: 'BLOS', label: 'pLEO SATCOM' },
    ],
    whatItDoes: [
      'Pattern of life analysis requires uninterrupted observation of sites, routes, ports, or facilities across full diurnal cycles—morning, midday, dusk, and night. Short-duration snapshots miss the rhythms of movement, deliveries, shift changes, and anomalies that reveal intent.',
      'The Resolute Eagle’s 10–21 hour endurance lets a single Group 3 aircraft dwell over an area of interest through nearly an entire 24-hour cycle. Operating at altitudes up to 21,000 ft density altitude, it maintains discreet standoff while Arkeus wide-area sensing and Trillium EO/IR capture continuous activity.',
      'Live feeds stream directly to dedicated payload workstation laptops in the ground control station or back to remote analytical teams over pLEO SATCOM (Starlink / Starshield), supporting real-time cueing and multi-day baseline development.',
    ],
    challenge: [
      'Building a reliable pattern-of-life picture is nearly impossible when aircraft must cycle off station every 2 to 4 hours, creating blind windows when key activity occurs.',
      'Maintaining continuous dwell with crewed aircraft or large Group 4/5 drones is prohibitively expensive and often impossible in austere theaters without major airbases.',
    ],
    capabilities: [
      {
        title: 'Near-full-day single-sortie dwell',
        detail: 'Up to 21 hours of endurance with the XRDi RE-200 engine captures full day-to-night activity cycles with minimal handoffs.',
      },
      {
        title: 'Multi-sensor context & close-in detail',
        detail: 'Combine wide-area monitoring (Arkeus) with EO/IR detail (Trillium) in the 80 lb-tested fuselage bay and under-wing hardpoints.',
      },
      {
        title: 'Continuous analyst connectivity',
        detail: 'Stream sensor data over pLEO SATCOM (Starlink / Starshield) or Silvus MANET directly to payload workstations and remote intelligence cells.',
      },
      {
        title: 'Low-footprint, multi-day operations',
        detail: 'Runway-independent launch, Kevlar skid-tray recovery, and multi-fuel XRDi engines enable sustained multi-day collection campaigns from austere sites.',
      },
    ],
    conceptOfOps: [
      {
        step: '01',
        title: 'Discreet launch & orbit setup',
        detail: 'Launch from an austere site via pneumatic launcher and establish a standoff orbit at altitude over the area of interest.',
      },
      {
        step: '02',
        title: 'Sustained diurnal collection',
        detail: 'Maintain continuous multi-hour dwell across day and night periods, capturing movement patterns, schedules, and interactions.',
      },
      {
        step: '03',
        title: 'Live analyst exploitation',
        detail: 'Deliver real-time video and sensor data over pLEO SATCOM to dedicated payload workstations and intelligence analysts.',
      },
      {
        step: '04',
        title: 'Rapid turnaround for multi-day baselines',
        detail: 'Recover on the Kevlar skid tray, refuel, and relaunch to build continuous multi-day pattern-of-life baselines.',
      },
    ],
    approach: [
      'Sustain up to 21 hours of continuous observation per sortie with the XRDi RE-200 engine.',
      'Operate at standoff altitudes up to 21,000 ft density altitude.',
      'Fly integrated Arkeus and Trillium sensors—or custom customer payloads—to capture wide-area and detailed activity.',
      'Deliver live data to analysts beyond line of sight over pLEO SATCOM or locally over Silvus MANET.',
    ],
    engineRecommendation: {
      primary: 'XRDi RE-200 (200cc)',
      note: 'Best choice for pattern-of-life missions where maximizing uninterrupted time on station (up to 21 hours) is essential. Choose the RE-400 for heavier specialty payload suites on 10–12 hour cycles.',
    },
    payloads: ['arkeus', 'trillium', 'pleo-satcom', 'silvus-streamcaster'],
    faq: [
      { q: 'How long can a single pattern-of-life sortie last?', a: 'Up to 21 hours with the XRDi RE-200 engine, and 10–12 hours with the XRDi RE-400 engine.' },
      { q: 'Can remote intelligence analysts view the feed in real time?', a: 'Yes. Primary pLEO SATCOM (Starlink / Starshield) streams live sensor data beyond line of sight, and the ground control station includes dedicated payload workstation laptops.' },
      { q: 'What altitude does it operate at for standoff observation?', a: 'The Resolute Eagle has a service ceiling of 21,000 ft density altitude.' },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */
export const faqs: { q: string; a: string }[] = [
  { q: 'What is the Resolute Eagle?', a: 'The Resolute Eagle is a runway-independent, fixed-wing Group 3 unmanned aircraft system built for long-range ISR. It has a 350 lb maximum takeoff weight, an 18.2 ft wingspan and multi-fuel XRDi engines.' },
  { q: 'What is the range and endurance?', a: 'With the XRDi RE-400 engine: 600 nm and 10–12 hours. With the XRDi RE-200 engine: 1,000 nm and 21 hours.' },
  { q: 'What does Group 3 mean?', a: 'Group 3 is the DoD classification (JP 3-30) for UAS over 55 lbs and under 1,320 lbs, operating below 18,000 ft MSL and under 250 knots.' },
  { q: 'How does it launch and land?', a: 'It launches from a pneumatic launcher and javelin, and recovers by belly landing on a Kevlar skid tray with four pads. No runway is needed.' },
  { q: 'What payloads can it carry?', a: 'Arkeus and Trillium are integrated, proven payload partners. The fuselage bay is 10.5 in × 8.66 in × 11 in and has been tested to 80 lbs. Under-wing hardpoints are also available, and multiple payloads can fly together in different configurations.' },
  { q: 'Can you integrate our payload?', a: 'Yes. Our engineering team handles rapid, modular custom integration based on your payload’s size, weight, power and cost (SWaP-C) specifications. See the integration page to submit your payload specs.' },
  { q: 'Which communications links does it support?', a: 'pLEO SATCOM (Starlink / Starshield) is primary. Silvus StreamCaster 4400 is the line-of-sight secondary link. Persistent Systems MPU5 and LOI 3 operations with ATAK are also supported.' },
  { q: 'What is in the ground control station?', a: 'An Alienware operator workstation, payload workstation laptops, a Silvus StreamCaster MANET radio, a Cradlepoint E300 and a Starlink ground dish.' },
  { q: 'Do you offer training, spares and maintenance?', a: 'Yes. Contact us for a quote on training, spares and support packages.' },
  { q: 'How do I get pricing?', a: 'Pricing is by quote. Contact us with your mission and configuration needs.' },
  { q: 'Who builds the engines?', a: 'The XRDi RE-400 and RE-200 multi-fuel engines come from XRDI. Resolute ISR and XRDI are both owned by The Heligroup, Inc.' },
]

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */
export const navSolutions = solutions.map((s) => ({ name: s.title, href: `/solutions/${s.slug}` }))

export function findProduct(list: ProductItem[], slug: string) {
  return list.find((p) => p.slug === slug)
}

export function solutionsForProduct(slug: string) {
  return solutions.filter((s) => s.payloads.includes(slug))
}
