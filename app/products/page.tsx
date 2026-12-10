import type { Metadata } from 'next'
import { SiteShell, PageHero, Section, Card, CardGrid, SpecTable, BulletList, StatStrip, CtaBand, Button, JsonLd, breadcrumbSchema, Prose } from '../components/ui'
import { eagleSpecs, eagleHighlights, engines, group3, SITE_URL } from '@/lib/site-data'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Products | Resolute Eagle Group 3 UAS, Payloads, Radios & Accessories | Resolute ISR',
  description:
    'Explore the Resolute Eagle Group 3 UAS, integrated payloads, radios and SATCOM, ground control accessories, and training and support from Resolute ISR.',
  alternates: { canonical: '/products' },
}

export default function ProductsPage() {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }])} />
      <PageHero
        eyebrow="Products"
        title="A complete Group 3 ISR system"
        lead="The Resolute Eagle aircraft, the payloads and radios it carries, and the ground segment, training and support that put it in the field."
        image="/IMG_1173 Kenneth Burger.JPG"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Products' }]}
      >
        <Button href="/products/resolute-eagle">View Resolute Eagle specs</Button>
        <Button href="/contact" variant="outline">Request a Quote</Button>
      </PageHero>

      <StatStrip
        stats={[
          { value: '1,000 nm', label: 'Max range (RE-200)' },
          { value: '21 hrs', label: 'Max endurance (RE-200)' },
          { value: '350 lbs', label: 'MTOW' },
          { value: 'Group 3', label: 'DoD class' },
        ]}
      />

      <Section title="Product families" intro="Everything you need to field and sustain a long-range, runway-independent ISR capability.">
        <CardGrid>
          <Card href="/products/resolute-eagle" title="Resolute Eagle" eyebrow="Aircraft" image="/IMG_1198 Kenneth Burger.JPG">
            Fixed-wing Group 3 UAS with 600–1,000 nm range, up to 21 hours of endurance and an 80 lb-tested payload bay.
          </Card>
          <Card href="/products/payloads" title="Payloads" eyebrow="Sensors" image="/IMG_1199 Kenneth Burger.JPG">
            Integrated Arkeus and Trillium sensors, plus custom integration of your own payload.
          </Card>
          <Card href="/products/radios" title="Radios & Comms" eyebrow="Connectivity">
            pLEO SATCOM, Silvus StreamCaster, Persistent MPU5, and LOI 3 operations with ATAK.
          </Card>
          <Card href="/products/accessories" title="Accessories" eyebrow="Ground segment">
            Ground control station hardware, launch and recovery equipment, and recommended partners.
          </Card>
          <Card href="/products/support" title="Training, Spares & Support" eyebrow="Sustainment">
            Operator and maintenance training, spares and support packages.
          </Card>
          <Card href="/integration" title="Custom Integration" eyebrow="Engineering">
            Bring your own payload. Our engineers handle modular, rapid integration.
          </Card>
        </CardGrid>
      </Section>

      <CtaBand title="Need a different payload?" body="We integrate customer-requested payloads. Send us your payload’s size, weight and power specs." href="/integration" label="Submit payload specs" secondary={{ href: '/contact', label: 'Request a Quote' }} />
    </SiteShell>
  )
}
