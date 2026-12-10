import type { Metadata } from 'next'
import { ProductIndex } from '../../components/ProductPages'
import { radios } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Radios & Communications | pLEO SATCOM, Silvus, MPU5, ATAK | Resolute ISR',
  description: 'Communications links supported on the Resolute Eagle: pLEO SATCOM (Starlink / Starshield), Silvus StreamCaster 4400, Persistent Systems MPU5, and LOI 3 with ATAK.',
  alternates: { canonical: '/products/radios' },
}

export default function RadiosPage() {
  return (
    <ProductIndex
      eyebrow="Radios & Comms"
      title="Links that keep the mission connected"
      lead="pLEO SATCOM is the primary beyond-line-of-sight link. Silvus StreamCaster is the line-of-sight secondary. MPU5 and ATAK interoperability connect the aircraft to your teams."
      basePath="/products/radios"
      crumb="Radios & Comms"
      items={radios}
    />
  )
}
