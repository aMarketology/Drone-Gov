import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { SiteShell, PageHero, Section, Card, CardGrid, BulletList, Faq, CtaBand, Button, JsonLd, breadcrumbSchema, faqSchema, StatStrip } from '../../components/ui'
import { solutions, payloads, radios, SITE_URL } from '@/lib/site-data'

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = solutions.find((x) => x.slug === params.slug)
  if (!s) return {}
  return {
    title: `${s.title} | Resolute Eagle Group 3 UAS | Resolute ISR`,
    description: s.intro,
    alternates: { canonical: `/solutions/${s.slug}` },
    openGraph: { title: s.h1, description: s.intro, url: `${SITE_URL}/solutions/${s.slug}` },
  }
}

export default function SolutionPage({ params }: { params: { slug: string } }) {
  const s = solutions.find((x) => x.slug === params.slug)
  if (!s) notFound()

  const related = s.payloads
    .map((slug) => {
      const p = payloads.find((x) => x.slug === slug)
      if (p) return { name: p.name, href: `/products/payloads/${p.slug}`, eyebrow: p.category, body: p.short }
      const r = radios.find((x) => x.slug === slug)
      if (r) return { name: r.name, href: `/products/radios/${r.slug}`, eyebrow: r.category, body: r.short }
      return null
    })
    .filter(Boolean) as { name: string; href: string; eyebrow: string; body: string }[]

  const others = solutions.filter((x) => x.slug !== s.slug).slice(0, 3)

  return (
    <SiteShell>
      <JsonLd data={faqSchema(s.faq)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', href: '/' },
          { name: 'Solutions', href: '/solutions' },
          { name: s.title, href: `/solutions/${s.slug}` },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: s.h1,
          description: s.intro,
          url: `${SITE_URL}/solutions/${s.slug}`,
          about: { '@type': 'Product', name: 'Resolute Eagle' },
        }}
      />
      <PageHero
        eyebrow="Solution"
        title={s.h1}
        lead={s.intro}
        image={s.image}
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Solutions', href: '/solutions' }, { name: s.title }]}
      >
        <Button href="/contact">Request a Quote</Button>
        <Button href="/products/resolute-eagle" variant="outline">Resolute Eagle specs</Button>
      </PageHero>

      <StatStrip
        stats={[
          { value: 'Group 3', label: 'UAS class' },
          { value: 'Up to 1,000 nm', label: 'Range' },
          { value: 'Up to 21 hrs', label: 'Endurance' },
          { value: 'No runway', label: 'Needed' },
        ]}
      />

      <Section title="The challenge">
        <p className="max-w-3xl text-lg text-gray-700 leading-relaxed">{s.challenge}</p>
      </Section>

      <Section title="How the Resolute Eagle helps" tone="gray">
        <div className="max-w-3xl">
          <BulletList items={s.approach} />
        </div>
      </Section>

      {related.length > 0 && (
        <Section title="Recommended payloads and comms" intro="Configurations vary by mission. Contact us to tailor your setup, or ask about integrating your own payload.">
          <CardGrid cols={2}>
            {related.map((r) => (
              <Card key={r.href} href={r.href} title={r.name} eyebrow={r.eyebrow}>{r.body}</Card>
            ))}
          </CardGrid>
        </Section>
      )}

      {s.proof && (
        <Section title="Proof and news" tone="gray">
          <ul className="space-y-3">
            {s.proof.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="text-lg font-semibold text-resolute-primary hover:underline">{p.title} →</Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="Frequently asked questions">
        <Faq items={s.faq} />
      </Section>

      <Section title="Other solutions" tone="gray">
        <CardGrid>
          {others.map((o) => (
            <Card key={o.slug} href={`/solutions/${o.slug}`} title={o.title} image={o.image}>{o.short}</Card>
          ))}
        </CardGrid>
      </Section>

      <CtaBand title={`Plan your ${s.title.toLowerCase()} capability`} body="Tell us about your mission and operating environment." />
    </SiteShell>
  )
}
