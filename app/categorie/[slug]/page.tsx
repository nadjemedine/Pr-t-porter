import { client, PRODUCTS_QUERY } from '@/lib/sanity'
import ProductGrid from '@/components/ProductGrid'

export const revalidate = 60

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const allProducts = await client.fetch(PRODUCTS_QUERY).catch(() => [])

  const products = allProducts.filter(
    (p: any) => p.category?.slug?.current === params.slug
  )

  const categoryName =
    products[0]?.category?.name ||
    params.slug.replace(/-/g, ' ').replace(/\b\w/g, (c: string) => c.toUpperCase())

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="text-center mb-12">
        <p className="font-body text-xs tracking-[0.4em] uppercase text-taupe mb-3">Collection</p>
        <h1 className="section-title">{categoryName}</h1>
        <div className="w-16 h-px bg-gold mx-auto mt-5" />
        <p className="font-body text-sm text-taupe mt-4">{products.length} produit{products.length > 1 ? 's' : ''}</p>
      </div>

      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <div className="text-center py-20">
          <p className="font-display text-2xl text-taupe mb-4">Aucun produit dans cette catégorie</p>
          <p className="font-body text-sm text-taupe mb-8">Revenez bientôt pour découvrir nos nouvelles collections.</p>
          <a href="/produits" className="btn-primary">Voir tous les produits</a>
        </div>
      )}
    </div>
  )
}
