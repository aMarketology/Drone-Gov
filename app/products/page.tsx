import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { SiteShell, PageHero, Section, Card, CardGrid, SpecTable, BulletList, StatStrip, CtaBand, Button, JsonLd, breadcrumbSchema, Faq, faqSchema } from '../components/ui'
import { eagleSpecs, eagleHighlights, engines, group3, payloads, radios, accessories, solutions, faqs, SITE_URL, type ProductItem } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Products | Resolute Eagle Group 3 UAS, Payloads, Radios, Ground Segment & Support | Resolute ISR',
  description:
    'Everything Resolute ISR provides in one place: the Resolute Eagle Group 3 UAS and its specifications, integrated payloads, radios and SATCOM, ground control station, accessories, and training, spares and support.',
  alternates: { canonical: '/products' },
}

const navLinks = [
  { href: '#overview', label: 'Overview' },
  { href: '#aircraft', label: 'Aircraft' },
  { href: '#payloads', label: 'Payloads' },
  { href: '#radios', label: 'Radios & Comms' },
  { href: '#ground-segment', label: 'Ground Segment' },
  { href: '#support', label: 'Training & Support' },
  { href: '#faq', label: 'FAQ' },
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      name: 'Resolute Eagle',
      description: 'Runway-independent, fixed-wing Group 3 unmanned aircraft system for long-range ISR.',
      brand: { '@type': 'Brand', name: 'Resolute ISR' },
      manufacturer: { '@type': 'Organization', name: 'Resolute ISR', url: SITE_URL },
      category: 'Unmanned aircraft system',
      url: `${SITE_URL}/products#aircraft`,
      additionalProperty: eagleSpecs.map((s) => ({ '@type': 'PropertyValue', name: s.label, value: s.value })),
    },
    {
      '@type': 'ItemList',
      name: 'Resolute Eagle payloads, radios and accessories',
      itemListElement: [...payloads, ...radios].map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.name,
        url: `${SITE_URL}/products#${p.slug}`,
      })),
    },
  ],
}

function SolutionLinks({ slugs }: { slugs: string[] }) {
  const list = solutions.filter((s) => slugs.includes(s.slug))
  if (!list.length) return null
  return (
    <p className="mt-6 text-gray-600">
      <span className="font-semibold text-gray-900">Used for: </span>
      {list.map((s, i) => (
        <span key={s.slug}>
          <Link href={`/solutions/${s.slug}`} className="text-resolute-primary hover:underline">{s.title}</Link>
          {i < list.length - 1 ? ', ' : ''}
        </span>
      ))}
    </p>
  )
}

function ProductBlock({ item, flip, image }: { item: ProductItem; flip?: boolean; image?: boolean }) {
  return (
    <article id={item.slug} className="scroll-mt-40 grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
      {image && item.image && (
        <div className={`relative h-72 md:h-96 rounded-xl overflow-hidden shadow-lg ${flip ? 'lg:order-2' : ''}`}>
          <Image src={item.image} alt={`${item.name} on the Resolute Eagle`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      )}
      <div className={image && item.image ? '' : 'lg:col-span-2 max-w-4xl'}>
        <p className="text-xs font-semibold uppercase tracking-widest text-resolute-primary mb-3">{item.category}</p>
        <h3 className="text-3xl font-bold text-gray-900">{item.name}</h3>
        <p className="mt-5 text-lg text-gray-700 leading-relaxed">{item.overview}</p>
        <div className="mt-6">
          <BulletList items={item.highlights} />
        </div>
        <SolutionLinks slugs={item.missions} />
        {item.news && (
          <ul className="mt-4 space-y-2">
            {item.news.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="font-semibold text-resolute-primary hover:underline">{n.title} →</Link>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-6 text-sm text-gray-500">Detailed specifications and configuration options are provided on request.</p>
      </div>
    </article>
  )
}

export default function ProductsPage() {
  const groups = Array.from(new Set(accessories.map((a) => a.category)))
  return (
    <SiteShell>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }])} />
      <JsonLd data={faqSchema(faqs)} />

      <PageHero
        eyebrow="Products"
        title="One system. Aircraft, payloads, links and support."
        lead="Resolute ISR builds the Resolute Eagle, a runway-independent Group 3 UAS, and provides everything around it: integrated sensors, communications, the ground segment, and the training and support to keep it flying. This page explains each part."
        image="/IMG_1173 Kenneth Burger.JPG"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Products' }]}
      >
        <Button href="/contact">Request a Quote</Button>
        <Button href="#aircraft" variant="outline">See the aircraft</Button>
      </PageHero>

      {/* In-page navigation */}
      <div className="sticky top-20 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
        <nav aria-label="On this page" className="max-w-7xl mx-auto px-4">
          <ul className="flex gap-6 overflow-x-auto py-3 text-sm font-semibold text-gray-700 whitespace-nowrap">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-resolute-primary transition">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* ---------------- OVERVIEW ---------------- */}
      <Section id="overview" title="How the Resolute system fits together" intro="Most customers buy a capability, not just an airframe. The Resolute Eagle system is built from five parts that work together.">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-5 text-lg text-gray-700 leading-relaxed max-w-xl">
            <p>
              At the center is the <strong>Resolute Eagle</strong>, a fixed-wing Group 3 aircraft with up to 1,000 nm of range, up to 21 hours of endurance and a heavy, flexible payload bay. It launches and recovers without a runway.
            </p>
            <p>
              It carries <strong>payloads</strong>, the sensors that collect intelligence, and sends the results home over <strong>radios and satellite communications</strong>. Operators fly the aircraft and run the sensors from the <strong>ground segment</strong>. <strong>Training, spares and support</strong> keep the system ready.
            </p>
            <p>If your payload is not on the list, our engineers can integrate it. That is a core part of how we work.</p>
          </div>
          <ol className="space-y-4">
            {[
              ['Aircraft', 'The Resolute Eagle Group 3 UAS', '#aircraft'],
              ['Payloads', 'Integrated sensors, including Arkeus and Trillium', '#payloads'],
              ['Radios & Comms', 'pLEO SATCOM, Silvus, MPU5 and ATAK', '#radios'],
              ['Ground Segment', 'Control station, networking, launch and recovery', '#ground-segment'],
              ['Training & Support', 'Training, spares and maintenance', '#support'],
            ].map(([t, d, h], i) => (
              <li key={t}>
                <a href={h} className="group flex items-center gap-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-lg">
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-resolute-primary text-lg font-bold text-white">{i + 1}</span>
                  <span>
                    <span className="block text-lg font-bold text-gray-900 group-hover:text-resolute-primary">{t}</span>
                    <span className="block text-gray-600">{d}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* ---------------- AIRCRAFT ---------------- */}
      <section id="aircraft" className="scroll-mt-32">
        <StatStrip
          stats={[
            { value: '1,000 nm', label: 'Max range (RE-200)' },
            { value: '21 hrs', label: 'Max endurance (RE-200)' },
            { value: '350 lbs', label: 'MTOW' },
            { value: 'Group 3', label: 'DoD class' },
          ]}
        />

        <Section title="The aircraft: Resolute Eagle" intro="A runway-independent, fixed-wing Group 3 unmanned aircraft built for long-range ISR.">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-5 text-lg text-gray-700 leading-relaxed">
              <p>
                The Resolute Eagle has an 18.2 ft wingspan and a 350 lb maximum takeoff weight. It cruises at 70–100 KIAS and operates up to 21,000 ft density altitude. It is powered by multi-fuel XRDi engines, so you choose the engine that fits your mission: more range and endurance, or more power for heavier payload configurations.
              </p>
              <p>
                The aircraft is designed to work where infrastructure is limited. It launches from a pneumatic launcher and javelin, and recovers by belly landing on a Kevlar skid tray with four pads. No runway, no prepared surface, on land or at sea.
              </p>
              <p>
                Inside, a fuselage payload bay measures 10.5 in long, 8.66 in wide and 11 in tall, and has been tested to 80 lbs. Under-wing hardpoints add more capacity, and multiple payloads can fly together in different configurations.
              </p>
            </div>
            <div className="relative min-h-72 rounded-xl overflow-hidden shadow-lg">
              <Image src="/IMG_1198 Kenneth Burger.JPG" alt="Resolute Eagle Group 3 UAS" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>

          <div className="mt-16">
            <CardGrid cols={4}>
              {eagleHighlights.map((h) => (
                <Card key={h.title} title={h.title}>{h.body}</Card>
              ))}
            </CardGrid>
          </div>
        </Section>

        <Section id="engines" title="Choose your engine" intro="Two multi-fuel XRDi engines let you trade between endurance and power." tone="gray">
          <CardGrid cols={2}>
            {engines.map((e) => (
              <div key={e.id} className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-widest text-resolute-primary">{e.displacement} multi-fuel</p>
                <h3 className="mt-2 text-2xl font-bold">{e.name}</h3>
                <p className="mt-3 text-gray-600">{e.blurb}</p>
                <dl className="mt-6 grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-sm text-gray-500">Max range</dt>
                    <dd className="text-2xl font-bold">{e.range}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-500">Endurance</dt>
                    <dd className="text-2xl font-bold">{e.endurance}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </CardGrid>
          <p className="mt-6 text-gray-600">
            Engines are built by <a className="text-resolute-primary font-semibold hover:underline" href="https://xrdi.com/" target="_blank" rel="noopener noreferrer">XRDI</a>. Resolute ISR and XRDI are both owned by The Heligroup, Inc.
          </p>
        </Section>

        <Section id="specs" title="Specifications">
          <SpecTable rows={eagleSpecs} />
        </Section>

        <Section title="What “Group 3” means" intro={group3.summary} tone="gray">
          <SpecTable rows={group3.criteria} />
          <p className="mt-6">
            <Link href="/learn/group-3-uas" className="font-semibold text-resolute-primary hover:underline">Read more about the Group 3 classification →</Link>
          </p>
        </Section>

        <Section title="Launch and recovery" intro="Runway independent. Watch the aircraft launch from the pneumatic launcher.">
          <video className="w-full max-w-4xl rounded-xl shadow-lg" controls preload="none" poster="/IMG_1199 Kenneth Burger.JPG">
            <source src="/new/RE BR Launch.mp4" type="video/mp4" />
          </video>
        </Section>
      </section>

      {/* ---------------- PAYLOADS ---------------- */}
      <section id="payloads" className="scroll-mt-32 bg-gray-50">
        <Section title="Payloads" intro="Payloads are the sensors that turn an aircraft into an ISR system. These are integrated and proven on the Resolute Eagle.">
          <div className="mb-16 max-w-3xl space-y-5 text-lg text-gray-700 leading-relaxed">
            <p>
              The Resolute Eagle’s bay and hardpoints are designed for flexibility. You can fly a single sensor for a focused mission or combine payloads in different configurations for broader coverage. Today, <strong>Arkeus</strong> and <strong>Trillium</strong> are our integrated payload partners.
            </p>
            <p>Because the airframe is modular, we can also integrate the payload you already use. See custom integration below.</p>
          </div>
          <div className="space-y-20">
            {payloads.map((p, i) => (
              <ProductBlock key={p.slug} item={p} flip={i % 2 === 1} image />
            ))}
          </div>
        </Section>

        <section id="integration" className="scroll-mt-32 bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 py-16 md:py-20 grid gap-10 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">Bring your own payload</h2>
              <div className="mt-3 h-1 w-16 bg-resolute-primary" />
              <p className="mt-6 text-lg text-gray-300 leading-relaxed">
                Our engineers integrate customer-requested payloads using a modular, rapid process. You send your payload’s size, weight and power specifications; we review fit in the fuselage bay or on the hardpoints, plan power and data links, integrate and test.
              </p>
              <div className="mt-8">
                <Button href="/integration">Submit Payload Specs</Button>
              </div>
            </div>
            <ol className="space-y-4 text-gray-200">
              {['Submit your payload specifications', 'Engineering review of fit, power and data', 'Modular integration on the aircraft', 'Test, deliver and support'].map((s, i) => (
                <li key={s} className="flex gap-4 items-start">
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-resolute-primary font-bold">{i + 1}</span>
                  <span className="pt-1 text-lg">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </section>

      {/* ---------------- RADIOS ---------------- */}
      <section id="radios" className="scroll-mt-32">
        <Section title="Radios & communications" intro="Long-range missions need links that do not stop at the horizon. The Resolute Eagle supports a primary satellite link, a line-of-sight secondary, and interoperability with the tools your teams already use.">
          <div className="mb-14 grid gap-6 md:grid-cols-2 max-w-4xl">
            <div className="rounded-xl border-2 border-resolute-primary p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-resolute-primary">Primary</p>
              <p className="mt-2 text-xl font-bold">pLEO SATCOM</p>
              <p className="mt-2 text-gray-600">Beyond-line-of-sight control and data over Starlink / Starshield.</p>
            </div>
            <div className="rounded-xl border border-gray-200 p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">Secondary</p>
              <p className="mt-2 text-xl font-bold">Silvus StreamCaster 4400</p>
              <p className="mt-2 text-gray-600">Line-of-sight MANET link between the aircraft and the ground station.</p>
            </div>
          </div>
          <div className="space-y-16">
            {radios.map((r) => (
              <ProductBlock key={r.slug} item={r} />
            ))}
          </div>
        </Section>
      </section>

      {/* ---------------- GROUND SEGMENT ---------------- */}
      <section id="ground-segment" className="scroll-mt-32 bg-gray-50">
        <Section title="Ground segment & accessories" intro="Everything on the ground that launches, flies and recovers the aircraft, and gets the data to the people who need it.">
          <div className="mb-12 max-w-3xl space-y-5 text-lg text-gray-700 leading-relaxed">
            <p>
              A Resolute Eagle system ships with a ground control station built around an Alienware operator workstation and payload workstation laptops, a Silvus StreamCaster radio, a Cradlepoint E300 and a Starlink ground dish. Launch and recovery equipment is part of the system too.
            </p>
            <p>We also recommend and integrate ground hardware from partners such as UXV Technologies.</p>
          </div>
          <div className="space-y-12">
            {groups.map((g) => (
              <div key={g}>
                <h3 className="mb-5 text-xl font-bold text-gray-900">{g}</h3>
                <CardGrid>
                  {accessories
                    .filter((a) => a.category === g)
                    .map((a) => (
                      <Card key={a.name} title={a.name} eyebrow={a.partner ? 'Recommended partner' : undefined}>{a.body}</Card>
                    ))}
                </CardGrid>
              </div>
            ))}
          </div>
        </Section>
      </section>

      {/* ---------------- SUPPORT ---------------- */}
      <section id="support" className="scroll-mt-32">
        <Section title="Training, spares & support" intro="Keep your system mission-ready with trained crews, spares on hand and responsive support. Package options are tailored to your fleet and mission.">
          <CardGrid>
            <Card title="Training">Operator and maintenance training on the Resolute Eagle system, so your team can fly, fix and sustain it.</Card>
            <Card title="Spares">Spare parts packages that keep aircraft flying and reduce downtime.</Card>
            <Card title="Maintenance & support">Maintenance and technical support for fielded systems.</Card>
          </CardGrid>
          <div className="mt-10">
            <Button href="/contact" variant="dark">Request a support quote</Button>
          </div>
        </Section>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section id="faq" className="scroll-mt-32 bg-gray-50">
        <Section title="Frequently asked questions">
          <div className="max-w-4xl">
            <Faq items={faqs} />
          </div>
        </Section>
      </section>

      <CtaBand
        title="Let’s talk about your mission"
        body="Tell us what you need to see, how far, and for how long. We’ll recommend an aircraft, payload and communications configuration, and send a quote. You can also call 855-880-2233."
        label="Request a Quote"
        secondary={{ href: '/integration', label: 'Submit payload specs' }}
      />
    </SiteShell>
  )
}
