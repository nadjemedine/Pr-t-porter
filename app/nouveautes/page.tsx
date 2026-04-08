import { client, NEW_PRODUCTS_QUERY } from '@/lib/sanity'
import ProductGrid from '@/components/ProductGrid'

export const revalidate = 60

export default async function NouveautesPage() {
  const products = await client.fetch(NEW_PRODUCTS_QUERY).catch(() => [])

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="text-center mb-12">
        <p className="font-body text-xs tracking-[0.4em] uppercase text-taupe mb-3">Arrivages</p>
        <h1 className="section-title">Nouveautés</h1>
        <div className="w-16 h-px bg-gold mx-auto mt-5" />
      </div>

      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <div className="text-center py-20">
          <p className="font-display text-2xl text-taupe mb-4">Aucune nouveauté pour le moment</p>
          <a href="/produits" className="btn-primary mt-6 inline-block">Voir tous les produits</a>
        </div>
      )}
    </div>
  )
}
