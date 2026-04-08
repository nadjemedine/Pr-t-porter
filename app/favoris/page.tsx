'use client'

import { useState, useEffect } from 'react'
import { useFavorites } from '@/lib/favorites'
import { Heart } from 'lucide-react'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import { client } from '@/lib/sanity'

export default function FavorisPage() {
  const { favorites } = useFavorites()
  const [favoriteProducts, setFavoriteProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFavoriteProducts = async () => {
      if (favorites.length === 0) {
        setFavoriteProducts([])
        setLoading(false)
        return
      }

      try {
        const productIds = favorites.map(id => `"${id}"`).join(', ')
        const query = `*[_type == "product" && _id in [${productIds}]] {
          _id,
          name,
          slug,
          price,
          comparePrice,
          mainImage,
          "images": images[].asset->url,
          category->{name, slug},
          colors,
          sizes,
          inStock,
          isNew
        }`
        
        const products = await client.fetch(query)
        setFavoriteProducts(products)
      } catch (error) {
        console.error('Error fetching favorite products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchFavoriteProducts()
  }, [favorites])

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="text-center mb-12">
        <h1 className="section-title">Mes Favoris</h1>
        <div className="w-16 h-px bg-gold mx-auto mt-5" />
      </div>

      {loading ? (
        <div className="text-center py-20">
          <p className="font-body text-sm text-taupe">Chargement...</p>
        </div>
      ) : favorites.length === 0 ? (
        <div className="text-center py-20">
          <Heart size={48} className="text-warm-beige mx-auto mb-4" />
          <p className="font-display text-2xl text-taupe mb-4">Aucun favori pour le moment</p>
          <p className="font-body text-sm text-taupe mb-8">
            Cliquez sur le cœur sur les produits pour les ajouter à vos favoris.
          </p>
          <Link href="/produits" className="btn-primary">Découvrir nos produits</Link>
        </div>
      ) : favoriteProducts.length === 0 ? (
        <div className="text-center py-20">
          <Heart size={48} className="text-warm-beige mx-auto mb-4" />
          <p className="font-display text-2xl text-taupe mb-4">Aucun produit trouvé</p>
          <p className="font-body text-sm text-taupe mb-8">
            Les produits que vous avez ajoutés ne sont plus disponibles.
          </p>
          <Link href="/produits" className="btn-primary">Découvrir nos produits</Link>
        </div>
      ) : (
        <div>
          <p className="font-body text-sm text-taupe mb-8">
            Vous avez {favoriteProducts.length} produit{favoriteProducts.length > 1 ? 's' : ''} en favori.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {favoriteProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
