import { client, PRODUCTS_QUERY } from '@/lib/sanity'
import ProductGrid from '@/components/ProductGrid'

export const revalidate = 60

export default async function SoldesPage() {
  const products = await client.fetch(PRODUCTS_QUERY).catch(() => [])
  const soldProducts = products.filter(
    (p: any) => p.comparePrice && p.comparePrice > p.price
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="text-center mb-12">
        <p className="font-body text-xs tracking-[0.4em] uppercase text-red-400 mb-3">Promotions</p>
        <h1 className="section-title">Soldes</h1>
        <div className="w-16 h-px bg-red-400 mx-auto mt-5" />
      </div>

      {soldProducts.length > 0 ? (
        <ProductGrid products={soldProducts} />
      ) : (
        <div className="text-center py-20">
          <p className="font-display text-2xl text-taupe mb-4">Aucune promotion en cours</p>
          <a href="/produits" className="btn-primary mt-4 inline-block">Voir tous les produits</a>
        </div>
      )}
    </div>
  )
}
