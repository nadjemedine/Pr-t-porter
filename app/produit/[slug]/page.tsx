import { client, PRODUCT_BY_SLUG_QUERY, PRODUCTS_QUERY, urlFor } from '@/lib/sanity'
import { notFound } from 'next/navigation'
import ProductDetailClient from '@/components/ProductDetailClient'
import ProductGrid from '@/components/ProductGrid'

export const revalidate = 60

export async function generateStaticParams() {
  const products = await client.fetch(PRODUCTS_QUERY).catch(() => [])
  return products.map((p: any) => ({ slug: p.slug?.current })).filter(Boolean)
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = await client.fetch(PRODUCT_BY_SLUG_QUERY, { slug: params.slug }).catch(() => null)
  if (!product) return {}
  return {
    title: `${product.name} | Prêt à Porter`,
    description: product.description || `Achetez ${product.name} - Livraison en Algérie`,
  }
}

async function getSimilarProducts(category: string) {
  const query = `*[_type == "product" && category->name == $category][0...4] {
    _id, name, slug, price, comparePrice, mainImage, images, category->{name}, colors, sizes, inStock, isNew
  }`
  return client.fetch(query, { category }).catch(() => [])
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const [product, legal] = await Promise.all([
    client.fetch(PRODUCT_BY_SLUG_QUERY, { slug: params.slug }).catch(() => null),
    client.fetch(`*[_type == "legal" && _id == "legalSettings"][0]`).catch(() => null)
  ])

  if (!product) return notFound()

  const similar = product.category?.name
    ? await getSimilarProducts(product.category.name)
    : []

  const filteredSimilar = similar.filter((p: any) => p._id !== product._id)

  return (
    <div>
      <ProductDetailClient product={product} sizeGuide={legal?.sizeGuidePage} />

      {filteredSimilar.length > 0 && (
        <section className="py-16 bg-cream">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="section-title">Produits Similaires</h2>
              <div className="w-16 h-px bg-gold mx-auto mt-4" />
            </div>
            <ProductGrid products={filteredSimilar} />
          </div>
        </section>
      )}
    </div>
  )
}
