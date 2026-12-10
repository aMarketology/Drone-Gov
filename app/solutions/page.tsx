import type { Metadata } from 'next'
import { SiteShell, PageHero, Section, Card, CardGrid, CtaBand, JsonLd, breadcrumbSchema } from '../components/ui'
import { solutions } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Solutions | Maritime Domain Awareness, Long-Range ISR & More | Resolute ISR',
  description: 'Mission solutions built on the Resolute Eagle Group 3 UAS: maritime domain awareness, long-range ISR, border protection, force protection, anti-piracy, firefighting, search and rescue and pattern of life.',
  alternates: { canonical: '/solutions' },
}

export default function SolutionsPage() {
  const featured = solutions.filter((s) => s.priority)
  const others = solutions.filter((s) => !s.priority)
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', href: '/' }, { name: 'Solutions', href: '/solutions' }])} />
      <PageHero
        eyebrow="Solutions"
        title="Built for the mission"
        lead="See how the Resolute Eagle’s range, endurance and runway independence apply to your operating environment."
        image="/IMG_1173 Kenneth Burger.JPG"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Solutions' }]}
      />
      <Section title="Featured solutions">
        <CardGrid cols={2}>
          {featured.map((s) => (
            <Card key={s.slug} href={`/solutions/${s.slug}`} title={s.title} image={s.image}>{s.short}</Card>
          ))}
        </CardGrid>
      </Section>
      <Section title="More missions" tone="gray">
        <CardGrid>
          {others.map((s) => (
            <Card key={s.slug} href={`/solutions/${s.slug}`} title={s.title} image={s.image}>{s.short}</Card>
          ))}
        </CardGrid>
      </Section>
      <CtaBand title="Have a different mission?" body="Describe your requirement and we’ll recommend an aircraft, payload and comms configuration." />
    </SiteShell>
  )
}
