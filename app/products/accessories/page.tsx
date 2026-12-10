import type { Metadata } from 'next'
import { SiteShell, PageHero, Section, Card, CardGrid, CtaBand, JsonLd, breadcrumbSchema } from '../../components/ui'
import { accessories } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Accessories & Ground Control Station | Resolute Eagle | Resolute ISR',
  description: 'Ground control station hardware, launch and recovery equipment, and recommended partners for the Resolute Eagle UAS.',
  alternates: { canonical: '/products/accessories' },
}

export default function AccessoriesPage() {
  const groups = Array.from(new Set(accessories.map((a) => a.category)))
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }, { name: 'Accessories', href: '/products/accessories' }])} />
      <PageHero
        eyebrow="Accessories"
        title="Ground segment and support equipment"
        lead="The ground control station, communications hardware, and launch and recovery equipment that ship with a Resolute Eagle system."
        image="/IMG_1173 Kenneth Burger.JPG"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }, { name: 'Accessories' }]}
      />
      {groups.map((g, i) => (
        <Section key={g} title={g} tone={i % 2 ? 'gray' : 'white'}>
          <CardGrid>
            {accessories
              .filter((a) => a.category === g)
              .map((a) => (
                <Card key={a.name} title={a.name} eyebrow={a.partner ? 'Recommended partner' : undefined}>
                  {a.body}
                </Card>
              ))}
          </CardGrid>
        </Section>
      ))}
      <CtaBand title="Configure your ground station" body="Tell us your mission and we’ll recommend a ground segment configuration." />
    </SiteShell>
  )
}
