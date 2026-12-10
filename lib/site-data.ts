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
  short: string
  image: string
  priority: boolean
  h1: string
  intro: string
  challenge: string
  approach: string[]
  payloads: string[] // payload / radio slugs
  proof?: { title: string; href: string }[]
  faq: { q: string; a: string }[]
}

export const solutions: Solution[] = [
  {
    slug: 'maritime-domain-awareness',
    title: 'Maritime Domain Awareness',
    short: 'Persistent, runway-independent surveillance over coastlines and open water.',
    image: '/IMG_1173 Kenneth Burger.JPG',
    priority: true,
    h1: 'Maritime Domain Awareness with the Resolute Eagle',
    intro:
      'The Resolute Eagle gives maritime forces a persistent eye over coastlines, exclusive economic zones and shipping lanes. Runway-independent operations let it fly from small, austere sites, with up to 21 hours of endurance and up to 1,000 nm of range.',
    challenge:
      'Open water is large and traffic is dense. Crewed aircraft and ships cannot cover it continuously, and many coastal areas have no airfield. Operators need a long-endurance sensor platform that can launch and recover without a runway and stay on station.',
    approach: [
      'Launch from a pneumatic launcher and recover on a skid tray without a prepared runway.',
      'Stay aloft for 10–21 hours depending on engine option (RE-400 or RE-200).',
      'Cover up to 600 nm (RE-400) or 1,000 nm (RE-200) of range.',
      'Carry integrated Arkeus and Trillium sensors, alone or together, to detect, track and identify vessels.',
      'Stream data over pLEO SATCOM beyond line of sight, with Silvus line of sight as the secondary link.',
    ],
    payloads: ['arkeus', 'trillium', 'pleo-satcom', 'silvus-streamcaster'],
    proof: [{ title: 'Resolute Eagle at the Salvadoran Navy FLEX 2025', href: '/news/resolute-eagle-salvadoran-navy-flex-2025' }],
    faq: [
      { q: 'Can the Resolute Eagle operate without a runway?', a: 'Yes. It launches using a pneumatic launcher and javelin and recovers by belly landing on a Kevlar skid tray, so no runway is needed.' },
      { q: 'How long can it stay on station for maritime patrol?', a: 'Endurance is 10–12 hours with the RE-400 engine and up to 21 hours with the RE-200 engine.' },
      { q: 'Which sensors are available for maritime missions?', a: 'Arkeus and Trillium are integrated, proven payload partners. We also integrate customer-requested payloads.' },
    ],
  },
  {
    slug: 'long-range-isr',
    title: 'Long-Range ISR',
    short: 'Up to 1,000 nm of range and 21 hours of endurance for deep, persistent ISR.',
    image: '/IMG_1198 Kenneth Burger.JPG',
    priority: true,
    h1: 'Long-Range ISR with the Resolute Eagle',
    intro:
      'Long-range intelligence, surveillance and reconnaissance needs range, endurance and a link that does not stop at the horizon. The Group 3 Resolute Eagle delivers up to 1,000 nm of range and 21 hours of endurance with the RE-200 engine, with pLEO SATCOM for beyond-line-of-sight control.',
    challenge:
      'Distant targets, remote regions and wide areas push most tactical systems past their limits. Commanders need an aircraft that can fly far, loiter for many hours and keep data flowing, while staying inexpensive and easy to deploy.',
    approach: [
      'Choose the RE-200 for up to 1,000 nm of range and 21 hours of endurance, or the RE-400 for 600 nm and 10–12 hours.',
      'Cruise at 70–100 KIAS up to 21,000 ft density altitude.',
      'Keep control and data flowing beyond line of sight over pLEO SATCOM (Starlink / Starshield).',
      'Carry up to 80 lbs (tested) in the fuselage bay plus under-wing hardpoints.',
      'Deploy from austere locations with runway-independent launch and recovery.',
    ],
    payloads: ['arkeus', 'trillium', 'pleo-satcom', 'persistent-mpu5'],
    proof: [{ title: 'Resolute Eagle demonstrates advanced ISR capabilities', href: '/news/resolute-eagle-demonstrates-advanced-isr-capabilities' }],
    faq: [
      { q: 'What is the maximum range of the Resolute Eagle?', a: 'Up to 1,000 nm with the RE-200 engine, and 600 nm with the RE-400 engine.' },
      { q: 'How is the aircraft controlled beyond line of sight?', a: 'Through pLEO SATCOM using Starlink / Starshield. Silvus MANET is the secondary line-of-sight link.' },
      { q: 'What weight class is the Resolute Eagle?', a: 'It is a Group 3 UAS with a maximum takeoff weight of 350 lbs.' },
    ],
  },
  {
    slug: 'border-protection',
    title: 'Border Protection',
    short: 'Wide-area surveillance for remote, hard-to-patrol border regions.',
    image: '/Border Protection.jpg',
    priority: false,
    h1: 'Border Protection Surveillance',
    intro: 'The Resolute Eagle offers long-endurance, wide-area surveillance for remote border regions where ground patrols and fixed sensors cannot see everything.',
    challenge: 'Borders cover long distances and difficult terrain. Persistent coverage is costly with crewed aircraft and limited by fixed towers.',
    approach: [
      'Persistent coverage with up to 21 hours of endurance.',
      'Runway-independent deployment close to the area of interest.',
      'Integrated sensors (Arkeus, Trillium) for detection and identification.',
      'Networked links through Silvus, MPU5 and pLEO SATCOM.',
    ],
    payloads: ['arkeus', 'trillium', 'silvus-streamcaster', 'persistent-mpu5'],
    proof: [{ title: 'PAE ISR to provide UAS platform for DHS border security operations', href: '/news/pae-isr-to-provide-uas-platform-for-dhs-border-security-operations' }],
    faq: [
      { q: 'Can the aircraft stay up for a full shift?', a: 'Yes. Endurance is 10–12 hours (RE-400) to 21 hours (RE-200).' },
      { q: 'Can it share data with ground teams?', a: 'Yes. It supports MANET radios and ATAK situational awareness.' },
    ],
  },
  {
    slug: 'force-protection',
    title: 'Force Protection',
    short: 'Overwatch for convoys, bases and forward teams.',
    image: '/Force Protection.jpg',
    priority: false,
    h1: 'Force Protection Overwatch',
    intro: 'Give forward teams a view beyond the next ridge. The Resolute Eagle provides tactical overwatch with a small deployment footprint.',
    challenge: 'Teams on the move or defending a position need early warning and situational awareness without exposing more people.',
    approach: [
      'Quick, runway-independent launch from the field.',
      'Live imagery from integrated sensors.',
      'ATAK and LOI 3 compatibility for sharing the picture with ground teams.',
      'MANET networking through Silvus and MPU5.',
    ],
    payloads: ['trillium', 'arkeus', 'silvus-streamcaster', 'loi3-atak', 'persistent-mpu5'],
    faq: [{ q: 'Does it work with ATAK?', a: 'Yes. The Resolute Eagle supports LOI 3 operations with ATAK.' }],
  },
  {
    slug: 'anti-piracy',
    title: 'Anti-Piracy',
    short: 'Detect and track suspicious vessels far from shore.',
    image: '/Anti-Piracy.jpg',
    priority: false,
    h1: 'Anti-Piracy Surveillance',
    intro: 'Extended range and endurance let the Resolute Eagle search wide areas of sea for suspicious vessels and keep them in view.',
    challenge: 'Pirate activity happens across vast areas of open water, where crewed patrols are expensive and limited.',
    approach: [
      'Wide-area search with long endurance.',
      'Detection and cueing with Arkeus and identification with Trillium.',
      'Beyond-line-of-sight data over pLEO SATCOM.',
    ],
    payloads: ['arkeus', 'trillium', 'pleo-satcom'],
    faq: [{ q: 'Can it launch from a vessel or small site?', a: 'It is runway independent, using a pneumatic launcher and skid-tray recovery. Site requirements depend on the configuration, so contact us to discuss your platform.' }],
  },
  {
    slug: 'firefighting',
    title: 'Firefighting Support',
    short: 'Aerial awareness over wildfires and hard-to-reach terrain.',
    image: '/Firefighting.jpg',
    priority: false,
    h1: 'Firefighting Support',
    intro: 'Long-endurance aerial awareness helps incident commanders see fire behavior across large, remote areas.',
    challenge: 'Wildfires spread fast across terrain that crews cannot see from the ground, and smoke can limit crewed aircraft.',
    approach: [
      'Long endurance for extended coverage of an incident.',
      'Live imagery for incident command.',
      'Operations from austere sites without runways.',
    ],
    payloads: ['trillium', 'silvus-streamcaster'],
    proof: [{ title: 'Helimax Aviation works to fight wildfires', href: '/news/helimax-aviation-works-to-fight-wildfires' }],
    faq: [{ q: 'Which payloads suit this mission?', a: 'Trillium is integrated today. We can also integrate customer-requested payloads. Contact us with your requirement.' }],
  },
  {
    slug: 'search-and-rescue',
    title: 'Search and Rescue',
    short: 'Cover large search areas for hours without a runway.',
    image: '/Search and Rescue.jpg',
    priority: false,
    h1: 'Search and Rescue Support',
    intro: 'The Resolute Eagle can search large areas for many hours and pass imagery and positions to rescue teams.',
    challenge: 'Time matters, and search areas are large and often remote.',
    approach: [
      'Endurance of 10–21 hours covers large search areas.',
      'Live imagery from integrated sensors.',
      'ATAK and MANET links to share positions with teams.',
    ],
    payloads: ['trillium', 'loi3-atak', 'silvus-streamcaster'],
    faq: [{ q: 'Can ground teams see the imagery?', a: 'Yes, through supported radios and ATAK interoperability.' }],
  },
  {
    slug: 'pattern-of-life',
    title: 'Pattern of Life Recognition',
    short: 'Persistent observation to understand activity over time.',
    image: '/Pattern of Life Recognition.jpg',
    priority: false,
    h1: 'Pattern of Life Recognition',
    intro: 'Long endurance lets analysts watch an area over many hours and days of sorties, to learn what normal looks like and spot what changes.',
    challenge: 'Understanding patterns takes sustained observation, which short-endurance systems cannot provide.',
    approach: [
      'Up to 21 hours of continuous observation per sortie.',
      'Integrated sensors for detection and identification.',
      'Data delivered over pLEO SATCOM or MANET for analysis.',
    ],
    payloads: ['arkeus', 'trillium', 'pleo-satcom'],
    faq: [{ q: 'How long can a single sortie last?', a: 'Up to 21 hours with the RE-200 engine.' }],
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
export const navProducts = [
  { name: 'Resolute Eagle', href: '/products/resolute-eagle' },
  { name: 'Payloads', href: '/products/payloads' },
  { name: 'Radios & Comms', href: '/products/radios' },
  { name: 'Accessories', href: '/products/accessories' },
  { name: 'Training & Support', href: '/products/support' },
]

export const navSolutions = solutions.map((s) => ({ name: s.title, href: `/solutions/${s.slug}` }))

export function findProduct(list: ProductItem[], slug: string) {
  return list.find((p) => p.slug === slug)
}

export function solutionsForProduct(slug: string) {
  return solutions.filter((s) => s.payloads.includes(slug))
}
