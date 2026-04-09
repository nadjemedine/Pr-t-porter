import { Suspense } from 'react'
import { client, PRODUCTS_QUERY, CATEGORIES_QUERY } from '@/lib/sanity'
import ProductsPageClient from '@/components/ProductsPageClient'

export const revalidate = 60

export const metadata = {
  title: 'Tous les Produits | Prêt à Porter',
  description: 'Découvrez toute notre collection de prêt-à-porter pour femme.',
}

export default async function ProduitsPage() {
  const [products, categories] = await Promise.all([
    client.fetch(PRODUCTS_QUERY).catch(() => []),
    client.fetch(CATEGORIES_QUERY).catch(() => []),
  ])

  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <ProductsPageClient products={products} categories={categories} />
    </Suspense>
  )
}
