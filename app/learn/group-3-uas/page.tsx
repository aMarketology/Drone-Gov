import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteShell, PageHero, Section, SpecTable, Prose, CtaBand, JsonLd, breadcrumbSchema, Faq, faqSchema } from '../../components/ui'
import { group3 } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'What Is a Group 3 UAS? DoD Classification Explained | Resolute ISR',
  description: 'Group 3 UAS are unmanned aircraft over 55 lbs and under 1,320 lbs, flying below 18,000 ft MSL at under 250 knots. Learn what that means and how the Resolute Eagle fits.',
  alternates: { canonical: '/learn/group-3-uas' },
}

const faq = [
  { q: 'What weight is a Group 3 UAS?', a: 'Group 3 covers aircraft with a maximum takeoff weight greater than 55 lbs and less than 1,320 lbs.' },
  { q: 'Is the Resolute Eagle a Group 3 UAS?', a: 'Yes. The Resolute Eagle has a 350 lb maximum takeoff weight, a ceiling of 21,000 ft density altitude and cruises at 70–100 KIAS.' },
  { q: 'Who defines the UAS groups?', a: 'The groups are defined in U.S. Department of Defense joint doctrine (JP 3-30).' },
]

export default function Group3Page() {
  return (
    <SiteShell>
      <JsonLd data={faqSchema(faq)} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', href: '/' }, { name: 'Learn', href: '/learn/group-3-uas' }, { name: 'Group 3 UAS', href: '/learn/group-3-uas' }])} />
      <PageHero
        eyebrow="Learn"
        title="What is a Group 3 UAS?"
        lead={group3.summary}
        image="/IMG_1198 Kenneth Burger.JPG"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Learn' }, { name: 'Group 3 UAS' }]}
      />
      <Section title="Group 3 at a glance">
        <SpecTable rows={group3.criteria} />
      </Section>
      <Section title="Why it matters" tone="gray">
        <Prose>
          <p>
            Group 3 sits between small tactical aircraft and large, runway-bound systems. It offers meaningful payload, range and endurance while remaining practical to deploy and support.
          </p>
          <p>
            The Resolute Eagle is built for this class: 350 lbs MTOW, up to 1,000 nm of range, up to 21 hours of endurance, and runway-independent launch and recovery. See the full <Link href="/products/resolute-eagle" className="text-resolute-primary font-semibold hover:underline">Resolute Eagle specifications</Link>.
          </p>
        </Prose>
      </Section>
      <Section title="Questions">
        <Faq items={faq} />
      </Section>
      <CtaBand />
    </SiteShell>
  )
}
