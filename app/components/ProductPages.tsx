import Link from 'next/link'
import { SiteShell, PageHero, Section, Card, CardGrid, BulletList, CtaBand, Button, JsonLd, breadcrumbSchema } from './ui'
import { solutions, type ProductItem, SITE_URL } from '@/lib/site-data'

export function ProductIndex({
  eyebrow,
  title,
  lead,
  basePath,
  items,
  crumb,
  note,
}: {
  eyebrow: string
  title: string
  lead: string
  basePath: string
  items: ProductItem[]
  crumb: string
  note?: React.ReactNode
}) {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }, { name: crumb, href: basePath }])} />
      <PageHero
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        image="/IMG_1199 Kenneth Burger.JPG"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }, { name: crumb }]}
      />
      <Section>
        <CardGrid cols={2}>
          {items.map((p) => (
            <Card key={p.slug} href={`${basePath}/${p.slug}`} title={p.name} eyebrow={p.category} image={p.image}>
              {p.short}
            </Card>
          ))}
        </CardGrid>
        {note && <div className="mt-10">{note}</div>}
      </Section>
      <CtaBand
        title="Don’t see your payload or radio?"
        body="We integrate customer-requested payloads. Share your specs and our engineers will scope the integration."
        href="/integration"
        label="Submit payload specs"
        secondary={{ href: '/contact', label: 'Request a Quote' }}
      />
    </SiteShell>
  )
}

export function ProductDetail({
  item,
  basePath,
  crumb,
  ctaLabel,
}: {
  item: ProductItem
  basePath: string
  crumb: string
  ctaLabel: string
}) {
  const related = solutions.filter((s) => item.missions.includes(s.slug))
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: item.name,
    description: item.overview,
    category: item.category,
    url: `${SITE_URL}${basePath}/${item.slug}`,
    isAccessoryOrSparePartFor: { '@type': 'Product', name: 'Resolute Eagle', url: `${SITE_URL}/products/resolute-eagle` },
  }
  return (
    <SiteShell>
      <JsonLd data={schema} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', href: '/' },
          { name: 'Products', href: '/products' },
          { name: crumb, href: basePath },
          { name: item.name, href: `${basePath}/${item.slug}` },
        ])}
      />
      <PageHero
        eyebrow={item.category}
        title={item.name}
        lead={item.short}
        image={item.image ?? '/IMG_1198 Kenneth Burger.JPG'}
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Products', href: '/products' },
          { name: crumb, href: basePath },
          { name: item.name },
        ]}
      >
        <Button href="/contact">{ctaLabel}</Button>
      </PageHero>

      <Section title="Overview">
        <div className="grid gap-12 lg:grid-cols-2">
          <p className="text-lg text-gray-700 leading-relaxed">{item.overview}</p>
          <div>
            <h3 className="text-xl font-bold mb-4">Key points</h3>
            <BulletList items={item.highlights} />
          </div>
        </div>
        <p className="mt-8 text-gray-600">
          Detailed specifications and configuration options are provided on request. <Link href="/contact" className="text-resolute-primary font-semibold hover:underline">Contact us</Link>.
        </p>
      </Section>

      {related.length > 0 && (
        <Section title="Used in these solutions" tone="gray">
          <CardGrid>
            {related.map((s) => (
              <Card key={s.slug} href={`/solutions/${s.slug}`} title={s.title} image={s.image}>
                {s.short}
              </Card>
            ))}
          </CardGrid>
        </Section>
      )}

      {item.news && (
        <Section title="In the news">
          <ul className="space-y-3">
            {item.news.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-lg font-semibold text-resolute-primary hover:underline">{n.title} →</Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <CtaBand />
    </SiteShell>
  )
}
