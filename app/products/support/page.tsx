import type { Metadata } from 'next'
import { SiteShell, PageHero, Section, Card, CardGrid, CtaBand, JsonLd, breadcrumbSchema } from '../../components/ui'

export const metadata: Metadata = {
  title: 'Training, Spares & Support | Resolute ISR',
  description: 'Operator and maintenance training, spares and support packages for the Resolute Eagle UAS. Request a quote.',
  alternates: { canonical: '/products/support' },
}

export default function SupportPage() {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }, { name: 'Training & Support', href: '/products/support' }])} />
      <PageHero
        eyebrow="Sustainment"
        title="Training, spares and support"
        lead="Keep your Resolute Eagle system mission-ready with trained crews, on-hand spares and responsive support."
        image="/IMG_1199 Kenneth Burger.JPG"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }, { name: 'Training & Support' }]}
      />
      <Section title="What we provide" intro="Package options are tailored to your fleet and mission. Contact us for a quote.">
        <CardGrid>
          <Card title="Training">Operator and maintenance training on the Resolute Eagle system.</Card>
          <Card title="Spares">Spare parts packages to keep aircraft flying.</Card>
          <Card title="Maintenance & support">Maintenance and technical support for fielded systems.</Card>
        </CardGrid>
      </Section>
      <CtaBand title="Get a support quote" body="Tell us about your fleet and we’ll scope a training, spares and support package." label="Request a Quote" />
    </SiteShell>
  )
}
