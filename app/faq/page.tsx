import type { Metadata } from 'next'
import { SiteShell, PageHero, Section, Faq, CtaBand, JsonLd, breadcrumbSchema, faqSchema } from '../components/ui'
import { faqs } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'FAQ | Resolute Eagle UAS Questions Answered | Resolute ISR',
  description: 'Answers about the Resolute Eagle Group 3 UAS: range, endurance, payloads, launch and recovery, communications, training and pricing.',
  alternates: { canonical: '/faq' },
}

export default function FaqPage() {
  return (
    <SiteShell>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', href: '/' }, { name: 'FAQ', href: '/faq' }])} />
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        lead="Quick answers about the Resolute Eagle system."
        image="/IMG_1199 Kenneth Burger.JPG"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'FAQ' }]}
      />
      <Section>
        <div className="max-w-4xl">
          <Faq items={faqs} />
        </div>
      </Section>
      <CtaBand title="Still have questions?" body="Our team is happy to help." />
    </SiteShell>
  )
}
