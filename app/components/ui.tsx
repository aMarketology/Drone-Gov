import Link from 'next/link'
import Image from 'next/image'
import Navigation from './Navigation'
import Footer from './Footer'
import { SITE_URL } from '@/lib/site-data'

/** Page chrome for all inner pages: solid nav + footer. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white text-gray-900">
      <Navigation solid />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.href}`,
    })),
  }
}

export function faqSchema(faq: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

type Crumb = { name: string; href?: string }

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  crumbs,
  children,
}: {
  eyebrow?: string
  title: string
  lead?: string
  image?: string
  crumbs?: Crumb[]
  children?: React.ReactNode
}) {
  return (
    <section className="relative bg-gray-900 text-white overflow-hidden">
      {image && (
        <>
          <Image src={image} alt="" fill priority className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-gray-900" />
        </>
      )}
      <div className="relative max-w-7xl mx-auto px-4 pt-36 pb-16 md:pt-44 md:pb-24">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-300">
            <ol className="flex flex-wrap items-center gap-2">
              {crumbs.map((c, i) => (
                <li key={c.name} className="flex items-center gap-2">
                  {c.href ? (
                    <Link href={c.href} className="hover:text-white underline-offset-4 hover:underline">
                      {c.name}
                    </Link>
                  ) : (
                    <span className="text-white">{c.name}</span>
                  )}
                  {i < crumbs.length - 1 && <span aria-hidden>/</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="text-resolute-primary font-semibold tracking-widest uppercase text-sm mb-4">{eyebrow}</p>}
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-4xl">{title}</h1>
        {lead && <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-3xl leading-relaxed">{lead}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-4">{children}</div>}
      </div>
    </section>
  )
}

export function Button({
  href,
  children,
  variant = 'primary',
}: {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'outline' | 'dark'
}) {
  const styles = {
    primary: 'bg-resolute-primary text-white hover:bg-red-700',
    outline: 'border-2 border-white text-white hover:bg-white hover:text-gray-900',
    dark: 'bg-gray-900 text-white hover:bg-gray-700',
  }[variant]
  return (
    <Link href={href} className={`inline-block font-semibold px-6 py-3 rounded-lg transition ${styles}`}>
      {children}
    </Link>
  )
}

export function Section({
  title,
  intro,
  children,
  tone = 'white',
  id,
}: {
  title?: string
  intro?: string
  children: React.ReactNode
  tone?: 'white' | 'gray'
  id?: string
}) {
  return (
    <section id={id} className={`py-16 md:py-20 ${tone === 'gray' ? 'bg-gray-50' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4">
        {title && (
          <div className="mb-10 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h2>
            <div className="mt-3 h-1 w-16 bg-resolute-primary" />
            {intro && <p className="mt-5 text-lg text-gray-600 leading-relaxed">{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}

export function Card({
  href,
  title,
  eyebrow,
  children,
  image,
}: {
  href?: string
  title: string
  eyebrow?: string
  children?: React.ReactNode
  image?: string
}) {
  const inner = (
    <>
      {image && (
        <div className="relative h-48 overflow-hidden">
          <Image src={image} alt={title} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, 100vw" />
        </div>
      )}
      <div className="p-6">
        {eyebrow && <p className="text-xs font-semibold uppercase tracking-widest text-resolute-primary mb-2">{eyebrow}</p>}
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        {children && <div className="mt-3 text-gray-600 leading-relaxed">{children}</div>}
        {href && <p className="mt-4 font-semibold text-resolute-primary">Learn more →</p>}
      </div>
    </>
  )
  const cls = 'group block bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm transition hover:shadow-lg hover:-translate-y-0.5'
  return href ? (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  )
}

export function CardGrid({ children, cols = 3 }: { children: React.ReactNode; cols?: 2 | 3 | 4 }) {
  const c = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-2 lg:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4' }[cols]
  return <div className={`grid grid-cols-1 gap-6 ${c}`}>{children}</div>
}

export function SpecTable({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl className="rounded-xl border border-gray-200 overflow-hidden bg-white shadow-sm">
      {rows.map((r, i) => (
        <div key={r.label} className={`grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-6 px-5 py-4 ${i % 2 ? 'bg-gray-50' : 'bg-white'}`}>
          <dt className="font-semibold text-gray-900">{r.label}</dt>
          <dd className="sm:col-span-2 text-gray-700">{r.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((it) => (
        <li key={it} className="flex gap-3 text-gray-700 leading-relaxed">
          <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-resolute-primary" aria-hidden />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  )
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
      {items.map((f) => (
        <details key={f.q} className="group p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900">
            {f.q}
            <span className="text-resolute-primary transition group-open:rotate-45 text-2xl leading-none" aria-hidden>+</span>
          </summary>
          <p className="mt-3 text-gray-600 leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  )
}

export function StatStrip({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-3xl md:text-4xl font-bold text-resolute-primary">{s.value}</p>
            <p className="mt-1 text-sm uppercase tracking-wider text-gray-300">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function CtaBand({
  title = 'Talk to our team',
  body = 'Tell us about your mission and configuration. We respond with a quote and recommended setup.',
  href = '/contact',
  label = 'Request a Quote',
  secondary,
}: {
  title?: string
  body?: string
  href?: string
  label?: string
  secondary?: { href: string; label: string }
}) {
  return (
    <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold">{title}</h2>
          <p className="mt-3 text-gray-300 text-lg">{body}</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button href={href}>{label}</Button>
          {secondary && (
            <Button href={secondary.href} variant="outline">
              {secondary.label}
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}

export function Prose({ children }: { children: React.ReactNode }) {
  return <div className="max-w-3xl text-lg text-gray-700 leading-relaxed space-y-5">{children}</div>
}
