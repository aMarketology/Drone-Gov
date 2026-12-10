import type { Metadata } from 'next'
import { SiteShell, PageHero, Section, Card, CardGrid, CtaBand, JsonLd, breadcrumbSchema, BulletList, Button } from '../components/ui'

export const metadata: Metadata = {
  title: 'Custom Payload Integration | Resolute Eagle UAS | Resolute ISR',
  description: 'Bring your own payload. Resolute ISR engineers handle modular, rapid custom payload integration on the Resolute Eagle Group 3 UAS based on your SWaP-C specifications.',
  alternates: { canonical: '/integration' },
}

const steps = [
  { title: '1. Submit your specs', body: 'Send your payload’s size, weight, power and cost (SWaP-C) specifications, interfaces and mission goals.' },
  { title: '2. Engineering review', body: 'Our engineering team reviews fit in the fuselage bay (10.5 × 8.66 × 11 in) or on the under-wing hardpoints, plus power and data links.' },
  { title: '3. Modular integration', body: 'We integrate the payload using the aircraft’s modular architecture, built to be rapid and repeatable.' },
  { title: '4. Test and deliver', body: 'We verify the integration and support you through operations, training and sustainment.' },
]

export default function IntegrationPage() {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', href: '/' }, { name: 'Integration', href: '/integration' }])} />
      <PageHero
        eyebrow="Customization"
        title="Bring your own payload"
        lead="The Resolute Eagle is built around a modular payload architecture. Our engineering team integrates customer-requested payloads quickly, based on your SWaP-C requirements."
        image="/IMG_1199 Kenneth Burger.JPG"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Integration' }]}
      >
        <Button href="/contact">Submit Payload Specs</Button>
      </PageHero>

      <Section title="How integration works">
        <CardGrid cols={4}>
          {steps.map((s) => (
            <Card key={s.title} title={s.title}>{s.body}</Card>
          ))}
        </CardGrid>
      </Section>

      <Section title="What the aircraft offers" tone="gray">
        <div className="max-w-3xl">
          <BulletList
            items={[
              'Fuselage payload bay: 10.5 in L × 8.66 in W × 11 in H, tested to 80 lbs.',
              'Under-wing hardpoints for additional payloads.',
              'Multiple payloads can fly together in different configurations.',
              'Proven integrations today: Arkeus and Trillium.',
              'Links: pLEO SATCOM, Silvus StreamCaster, Persistent MPU5 and ATAK interoperability.',
            ]}
          />
        </div>
      </Section>

      <CtaBand title="Ready to integrate?" body="Send your payload specifications and mission goals. We’ll respond with a feasibility assessment." label="Submit Payload Specs" />
    </SiteShell>
  )
}
