import { client, FEATURED_PRODUCTS_QUERY, NEW_PRODUCTS_QUERY, CATEGORIES_QUERY, BANNERS_QUERY } from '@/lib/sanity'
import HeroSection from '@/components/HeroSection'
import ProductGrid from '@/components/ProductGrid'
import CategoryGrid from '@/components/CategoryGrid'
import BrandValues from '@/components/BrandValues'
import NewsletterSection from '@/components/NewsletterSection'

export const revalidate = 60

async function getData() {
  const [featured, newProducts, categories, banners] = await Promise.all([
    client.fetch(FEATURED_PRODUCTS_QUERY).catch(() => []),
    client.fetch(NEW_PRODUCTS_QUERY).catch(() => []),
    client.fetch(CATEGORIES_QUERY).catch(() => []),
    client.fetch(BANNERS_QUERY).catch(() => []),
  ])
  return { featured, newProducts, categories, banners }
}

export default async function HomePage() {
  const { featured, newProducts, categories, banners } = await getData()
  const mainBanner = banners?.[0]

  return (
    <div>
      <HeroSection banner={mainBanner} />

      {/* Categories */}
      {categories.length > 0 && (
        <section className="py-16 bg-blush">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="section-title">Top Les Categories</h2>
              <div className="w-16 h-px bg-gold mx-auto mt-4" />
            </div>
            <CategoryGrid categories={categories} />
          </div>
        </section>
      )}

      {/* New Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="section-title">Nouveautés</h2>
            </div>
            <a href="/nouveautes" className="btn-outline hidden sm:block">
              Voir tout
            </a>
          </div>
          {newProducts.length > 0 ? (
            <ProductGrid products={newProducts} />
          ) : (
            <EmptyProductsPlaceholder />
          )}
          <div className="mt-8 text-center sm:hidden">
            <a href="/nouveautes" className="btn-outline">Voir tout</a>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <BrandValues />

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="py-16 px-4 max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="font-body text-xs tracking-widest uppercase text-taupe mb-2">Sélection</p>
              <h2 className="section-title">Coups de Cœur</h2>
            </div>
            <a href="/produits" className="btn-outline hidden sm:block">
              Voir tout
            </a>
          </div>
          <ProductGrid products={featured} />
        </section>
      )}

      {/* Newsletter */}
      <NewsletterSection />
    </div>
  )
}

function EmptyProductsPlaceholder() {
  // Show placeholder cards for when Sanity has no data yet
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="bg-warm-beige animate-pulse">
          <div className="aspect-[4/5]" />
          <div className="p-4 space-y-2">
            <div className="h-3 bg-taupe/20 rounded w-3/4" />
            <div className="h-4 bg-taupe/20 rounded w-full" />
            <div className="h-4 bg-taupe/20 rounded w-1/2" />
          </div>
        </div>
      ))}
    </div>
  )
}
