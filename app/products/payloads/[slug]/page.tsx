import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductDetail } from '../../../components/ProductPages'
import { payloads, findProduct } from '@/lib/site-data'

export function generateStaticParams() {
  return payloads.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const item = findProduct(payloads, params.slug)
  if (!item) return {}
  return {
    title: `${item.name} Payload for the Resolute Eagle | Resolute ISR`,
    description: item.short,
    alternates: { canonical: `/products/payloads/${item.slug}` },
  }
}

export default function PayloadPage({ params }: { params: { slug: string } }) {
  const item = findProduct(payloads, params.slug)
  if (!item) notFound()
  return <ProductDetail item={item} basePath="/products/payloads" crumb="Payloads" ctaLabel="Request a Quote" />
}
