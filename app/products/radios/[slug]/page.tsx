import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductDetail } from '../../../components/ProductPages'
import { radios, findProduct } from '@/lib/site-data'

export function generateStaticParams() {
  return radios.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const item = findProduct(radios, params.slug)
  if (!item) return {}
  return {
    title: `${item.name} on the Resolute Eagle | Resolute ISR`,
    description: item.short,
    alternates: { canonical: `/products/radios/${item.slug}` },
  }
}

export default function RadioPage({ params }: { params: { slug: string } }) {
  const item = findProduct(radios, params.slug)
  if (!item) notFound()
  return <ProductDetail item={item} basePath="/products/radios" crumb="Radios & Comms" ctaLabel="Request a Quote" />
}
