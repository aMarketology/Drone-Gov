import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import Navigation from '../../components/Navigation'
import Footer from '../../components/Footer'
import SolutionHero from '../../components/SolutionHero'
import { Faq, JsonLd, breadcrumbSchema, faqSchema } from '../../components/ui'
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
    openGraph: { title: `${s.h1} | Resolute ISR`, description: s.intro, url: `${SITE_URL}/solutions/${s.slug}` },
  }
}

export default function SolutionPage({ params }: { params: { slug: string } }) {
  const s = solutions.find((x) => x.slug === params.slug)
  if (!s) notFound()

  const related = s.payloads
    .map((slug) => {
      const p = payloads.find((x) => x.slug === slug)
      if (p) return { name: p.name, href: `/products#${p.slug}`, eyebrow: p.category, body: p.short }
      const r = radios.find((x) => x.slug === slug)
      if (r) return { name: r.name, href: `/products#${r.slug}`, eyebrow: r.category, body: r.short }
      return null
    })
    .filter(Boolean) as { name: string; href: string; eyebrow: string; body: string }[]

  const others = solutions.filter((x) => x.slug !== s.slug).slice(0, 3)

  return (
    <div className="bg-white text-[#414042]">
      <Navigation />

      <JsonLd data={faqSchema(s.faq)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', href: '/' },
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

      <main>
        {/* Homepage-branded hero */}
        <SolutionHero
          eyebrow={s.eyebrow}
          title={s.h1}
          lead={s.intro}
          image={s.image}
          crumbTitle={s.title}
          stats={s.stats}
        />

        {/* === WHAT THIS CAPABILITY DOES + MISSION PROFILE === */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
              {/* Left: Deep explanation */}
              <div className="lg:col-span-7">
                <div className="w-16 h-1 bg-[#ee3124] mb-6" />
                <h2 className="text-3xl md:text-4xl font-light text-[#414042] mb-8">
                  What {s.title.toLowerCase()} delivers with the Resolute Eagle
                </h2>
                <div className="space-y-6 text-lg text-[#414042] leading-relaxed">
                  {s.whatItDoes.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Right: Mission Profile Card (matches homepage HQ / spec card styling) */}
              <aside className="lg:col-span-5 bg-[#f2f2f2] rounded-lg p-8 lg:p-10">
                <div className="w-16 h-1 bg-[#ee3124] mb-6" />
                <h3 className="text-2xl font-light text-[#414042] uppercase tracking-wide mb-6">
                  Mission Profile
                </h3>

                <dl className="divide-y divide-gray-300 text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="font-semibold text-[#414042]">Platform</dt>
                    <dd className="text-right text-gray-700">Resolute Eagle (Group 3)</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="font-semibold text-[#414042]">MTOW / Wingspan</dt>
                    <dd className="text-right text-gray-700">350 lbs / 18.2 ft</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="font-semibold text-[#414042]">Cruise / Ceiling</dt>
                    <dd className="text-right text-gray-700">70–100 KIAS / 21,000 ft DA</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="font-semibold text-[#414042]">Payload Bay</dt>
                    <dd className="text-right text-gray-700">10.5&quot; × 8.66&quot; × 11&quot; (up to 80 lbs)</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="font-semibold text-[#414042]">Launch &amp; Recovery</dt>
                    <dd className="text-right text-gray-700">Pneumatic launcher / Kevlar skid tray</dd>
                  </div>
                </dl>

                <div className="mt-6 border-l-4 border-[#ee3124] bg-white p-5">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#ee3124] font-semibold">
                    Recommended Engine Option
                  </p>
                  <p className="mt-1 text-lg font-semibold text-[#414042]">{s.engineRecommendation.primary}</p>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">{s.engineRecommendation.note}</p>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center px-8 py-3.5 bg-[#ee3124] rounded-full font-semibold text-white hover:bg-[#d12b1f] transition uppercase tracking-wider text-sm shadow-md"
                  >
                    Discuss Your Mission
                  </Link>
                  <Link
                    href="/products#aircraft"
                    className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-[#414042] rounded-full font-semibold text-[#414042] hover:bg-[#414042] hover:text-white transition uppercase tracking-wider text-sm"
                  >
                    Full Aircraft Specifications
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* === CORE CAPABILITIES === */}
        <section className="py-20 bg-[#f2f2f2]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <div className="w-16 h-1 bg-[#ee3124] mb-6" />
              <h2 className="text-3xl md:text-4xl font-light text-[#414042]">
                Core operational capabilities
              </h2>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                Key advantages the Resolute Eagle brings to {s.title.toLowerCase()} missions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {s.capabilities.map((cap) => (
                <div key={cap.title} className="bg-white rounded-lg p-8 shadow-sm border-t-2 border-[#ee3124]">
                  <h3 className="text-xl font-semibold text-[#414042] mb-3">{cap.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{cap.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* === CHALLENGE VS. RESOLUTE ADVANTAGE === */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
              {/* Challenge */}
              <div>
                <div className="w-16 h-1 bg-[#323232] mb-6" />
                <h2 className="text-3xl md:text-4xl font-light text-[#414042] mb-6">
                  The operational challenge
                </h2>
                <div className="space-y-5 text-lg text-gray-700 leading-relaxed border-l-4 border-[#323232] pl-6">
                  {s.challenge.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Approach */}
              <div>
                <div className="w-16 h-1 bg-[#ee3124] mb-6" />
                <h2 className="text-3xl md:text-4xl font-light text-[#414042] mb-6">
                  How the Resolute Eagle solves it
                </h2>
                <ul className="space-y-4">
                  {s.approach.map((item) => (
                    <li key={item} className="flex gap-4 items-start bg-[#f2f2f2] rounded-lg p-4 border-l-4 border-[#ee3124]">
                      <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#ee3124]" aria-hidden />
                      <span className="text-gray-700 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* === MISSION WORKFLOW / CONCEPT OF OPERATIONS === */}
        <section className="py-20 bg-[#f2f2f2]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <div className="w-16 h-1 bg-[#ee3124] mb-6" />
              <h2 className="text-3xl md:text-4xl font-light text-[#414042]">
                How a mission runs end to end
              </h2>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                From austere launch to live intelligence dissemination and rapid turnaround.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {s.conceptOfOps.map((stage) => (
                <div key={stage.step} className="bg-white rounded-lg p-7 shadow-sm flex flex-col">
                  <span className="font-mono text-3xl font-bold text-[#ee3124]">{stage.step}</span>
                  <h3 className="mt-4 text-xl font-semibold text-[#414042]">{stage.title}</h3>
                  <p className="mt-3 text-gray-600 leading-relaxed text-sm">{stage.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* === RECOMMENDED PAYLOADS & COMMS + CUSTOM INTEGRATION === */}
        {related.length > 0 && (
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="max-w-3xl mb-12">
                <div className="w-16 h-1 bg-[#ee3124] mb-6" />
                <h2 className="text-3xl md:text-4xl font-light text-[#414042]">
                  Recommended payloads &amp; communications
                </h2>
                <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                  Integrated, proven sensors and links that pair with the Resolute Eagle for {s.title.toLowerCase()}. Multiple payloads can fly together in supported configurations.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
                {related.map((r) => (
                  <Link
                    key={r.href}
                    href={r.href}
                    className="group block bg-[#f2f2f2] rounded-lg p-8 border-l-4 border-[#ee3124] hover:bg-[#e8e8e8] transition"
                  >
                    <p className="font-mono text-xs uppercase tracking-widest text-[#ee3124] font-semibold mb-2">
                      {r.eyebrow}
                    </p>
                    <h3 className="text-2xl font-light text-[#414042] group-hover:text-[#ee3124] transition">
                      {r.name}
                    </h3>
                    <p className="mt-3 text-gray-600 leading-relaxed">{r.body}</p>
                    <span className="inline-block mt-4 font-semibold text-[#ee3124]">View details →</span>
                  </Link>
                ))}
              </div>

              {/* Homepage-matched dark banner */}
              <div className="bg-[#414042] text-white rounded-lg p-10 md:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div className="max-w-2xl">
                  <h3 className="text-2xl md:text-3xl font-light mb-3">
                    Need a specialized sensor? Your payload. Our aircraft.
                  </h3>
                  <p className="text-gray-200 leading-relaxed">
                    Resolute ISR engineers rapidly integrate customer-requested payloads on a modular architecture based on your SWaP-C requirements.
                  </p>
                </div>
                <Link
                  href="/integration"
                  className="inline-flex flex-shrink-0 items-center justify-center px-8 py-4 bg-[#ee3124] rounded-full font-semibold text-white hover:bg-[#d12b1f] transition uppercase tracking-wider text-sm"
                >
                  Submit Payload Specs
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* === PROOF & NEWS === */}
        {s.proof && s.proof.length > 0 && (
          <section className="py-16 bg-[#f2f2f2]">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="w-16 h-1 bg-[#ee3124] mb-6" />
              <h2 className="text-3xl font-light text-[#414042] mb-8">Related news &amp; demonstrations</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {s.proof.map((p) => (
                  <Link
                    key={p.href}
                    href={p.href}
                    className="group bg-white rounded-lg p-7 shadow-sm border-l-4 border-[#ee3124] hover:shadow-md transition flex items-center justify-between gap-4"
                  >
                    <span className="text-lg font-semibold text-[#414042] group-hover:text-[#ee3124] transition">
                      {p.title}
                    </span>
                    <span className="text-[#ee3124] font-bold text-xl flex-shrink-0">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* === FAQ === */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <div className="w-16 h-1 bg-[#ee3124] mb-6" />
              <h2 className="text-3xl md:text-4xl font-light text-[#414042]">
                Frequently asked questions
              </h2>
            </div>
            <div className="max-w-4xl">
              <Faq items={s.faq} />
            </div>
          </div>
        </section>

        {/* === EXPLORE OTHER SOLUTIONS === */}
        <section className="py-20 bg-[#f2f2f2]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <div className="w-16 h-1 bg-[#323232] mb-6" />
              <h2 className="text-3xl md:text-4xl font-light text-[#414042]">
                Explore other mission solutions
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/solutions/${o.slug}`}
                  className="group block bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={o.image}
                      alt={o.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="w-10 h-1 bg-[#ee3124] mb-4" />
                    <h3 className="text-xl font-semibold text-[#414042] group-hover:text-[#ee3124] transition">
                      {o.title}
                    </h3>
                    <p className="mt-2 text-gray-600 text-sm leading-relaxed">{o.short}</p>
                    <span className="inline-block mt-4 text-sm font-semibold text-[#ee3124]">Explore →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* === CLOSING CTA BAND === */}
        <section className="bg-gradient-to-r from-gray-900 to-[#414042] text-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-light">
                Plan your {s.title.toLowerCase()} capability
              </h2>
              <p className="mt-3 text-gray-300 text-lg leading-relaxed">
                Tell us about your operating environment, range, and payload needs. Our team will recommend a Resolute Eagle configuration and quote.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-[#ee3124] px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white hover:bg-[#d12b1f] transition shadow-lg"
              >
                Request a Quote
              </Link>
              <Link
                href="/products"
                className="rounded-full border-2 border-white px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white hover:bg-white hover:text-gray-900 transition"
              >
                Explore Products
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
