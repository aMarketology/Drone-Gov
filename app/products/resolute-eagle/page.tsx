import type { Metadata } from 'next'
import { SiteShell, PageHero, Section, SpecTable, BulletList, StatStrip, CtaBand, Button, JsonLd, breadcrumbSchema, Card, CardGrid, Faq, faqSchema } from '../../components/ui'
import { eagleSpecs, eagleHighlights, engines, group3, faqs, SITE_URL } from '@/lib/site-data'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Resolute Eagle Group 3 UAS | Specifications, Range & Endurance | Resolute ISR',
  description:
    'Resolute Eagle specifications: Group 3 fixed-wing UAS, 350 lb MTOW, 600–1,000 nm range, 10–21 hours endurance, 80 lb-tested payload bay, runway-independent launch and recovery.',
  alternates: { canonical: '/products/resolute-eagle' },
}

const productSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Resolute Eagle',
  description: 'Runway-independent, fixed-wing Group 3 unmanned aircraft system for long-range ISR.',
  brand: { '@type': 'Brand', name: 'Resolute ISR' },
  manufacturer: { '@type': 'Organization', name: 'Resolute ISR', url: SITE_URL },
  category: 'Unmanned aircraft system',
  url: `${SITE_URL}/products/resolute-eagle`,
  additionalProperty: eagleSpecs.map((s) => ({ '@type': 'PropertyValue', name: s.label, value: s.value })),
}

const eagleFaq = faqs.filter((f) => /Resolute Eagle|range|Group 3|launch|payloads/i.test(f.q))

export default function EaglePage() {
  return (
    <SiteShell>
      <JsonLd data={productSchema} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }, { name: 'Resolute Eagle', href: '/products/resolute-eagle' }])} />
      <JsonLd data={faqSchema(eagleFaq)} />
      <PageHero
        eyebrow="Group 3 UAS"
        title="Resolute Eagle"
        lead="A runway-independent, fixed-wing Group 3 unmanned aircraft built for long-range ISR. Up to 1,000 nm of range and 21 hours of endurance, with a heavy, flexible payload bay."
        image="/IMG_1198 Kenneth Burger.JPG"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }, { name: 'Resolute Eagle' }]}
      >
        <Button href="/contact">Request a Quote</Button>
        <Button href="#specs" variant="outline">Jump to specs</Button>
      </PageHero>

      <StatStrip
        stats={[
          { value: '1,000 nm', label: 'Max range' },
          { value: '21 hrs', label: 'Max endurance' },
          { value: '80 lbs', label: 'Tested bay payload' },
          { value: '350 lbs', label: 'MTOW' },
        ]}
      />

      <Section title="Why the Resolute Eagle">
        <CardGrid cols={4}>
          {eagleHighlights.map((h) => (
            <Card key={h.title} title={h.title}>{h.body}</Card>
          ))}
        </CardGrid>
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

      <Section id="specs" title="Specifications" intro="Approved specifications for the Resolute Eagle fixed-wing aircraft.">
        <SpecTable rows={eagleSpecs} />
      </Section>

      <Section title="Group 3 classification" intro={group3.summary} tone="gray">
        <SpecTable rows={group3.criteria} />
        <p className="mt-6">
          <Link href="/learn/group-3-uas" className="font-semibold text-resolute-primary hover:underline">What does Group 3 mean for operators? →</Link>
        </p>
      </Section>

      <Section title="Payload bay and hardpoints" intro="The fuselage payload bay measures 10.5 in L × 8.66 in W × 11 in H and has been tested to 80 lbs. Under-wing hardpoints add more capacity, and multiple payloads can fly together in different configurations.">
        <BulletList
          items={[
            'Integrated, proven payloads: Arkeus and Trillium.',
            'Supported links: pLEO SATCOM, Silvus StreamCaster, Persistent MPU5, and LOI 3 with ATAK.',
            'Need something else? We integrate customer-requested payloads.',
          ]}
        />
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/products/payloads" variant="dark">See payloads</Button>
          <Button href="/products/radios" variant="dark">See radios & comms</Button>
          <Button href="/integration" variant="dark">Custom integration</Button>
        </div>
      </Section>

      <Section title="Launch and recovery" intro="Runway independent. The aircraft launches from a pneumatic launcher and javelin, and recovers by belly landing on a Kevlar skid tray with four pads." tone="gray">
        <video className="w-full max-w-4xl rounded-xl shadow-lg" controls preload="none" poster="/IMG_1199 Kenneth Burger.JPG">
          <source src="/new/RE BR Launch.mp4" type="video/mp4" />
        </video>
        <p className="mt-4 text-gray-600">Ground equipment is listed under <Link href="/products/accessories" className="text-resolute-primary font-semibold hover:underline">accessories</Link>.</p>
      </Section>

      <Section title="Frequently asked questions">
        <Faq items={eagleFaq} />
      </Section>

      <CtaBand />
    </SiteShell>
  )
}
