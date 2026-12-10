import type { Metadata } from 'next'
import { ProductIndex } from '../../components/ProductPages'
import { payloads } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Payloads for the Resolute Eagle | Arkeus & Trillium | Resolute ISR',
  description: 'Integrated, proven sensor payloads for the Resolute Eagle UAS, including Arkeus and Trillium, plus custom payload integration.',
  alternates: { canonical: '/products/payloads' },
}

export default function PayloadsPage() {
  return (
    <ProductIndex
      eyebrow="Payloads"
      title="Integrated sensor payloads"
      lead="Proven payloads for the Resolute Eagle. The fuselage bay carries up to 80 lbs (tested) and under-wing hardpoints add more, so multiple payloads can fly together."
      basePath="/products/payloads"
      crumb="Payloads"
      items={payloads}
    />
  )
}
