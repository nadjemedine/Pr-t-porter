'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingBag } from 'lucide-react'
import { useFavorites } from '@/lib/favorites'
import { useCart } from '@/lib/cart'
import { urlFor } from '@/lib/sanity'

interface Product {
  _id: string
  name: string
  slug: { current: string }
  price: number
  comparePrice?: number
  mainImage?: any
  images?: string[]
  colors?: { label: string; hex?: string }[]
  sizes?: string[]
  inStock: boolean
  isNew?: boolean
  category?: { name: string }
}

interface ProductCardProps {
  product: Product
}

const COLOR_MAP: Record<string, string> = {
  noir: '#111111',
  black: '#111111',
  blanc: '#F5F0EB',
  white: '#F5F0EB',
  beige: '#E8DDD3',
  marron: '#6B3E26',
  brown: '#6B3E26',
  camel: '#C19A6B',
  or: '#C9A96E',
  gold: '#C9A96E',
  argent: '#C0C0C0',
  rouge: '#C0392B',
  red: '#C0392B',
  rose: '#E8C4B8',
  bleu: '#2C3E8C',
  vert: '#4A7C59',
  gris: '#9E9E9E',
}

export default function ProductCard({ product }: ProductCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const { dispatch } = useCart()
  const fav = isFavorite(product._id)

  const imageUrl = product.mainImage
    ? urlFor(product.mainImage).width(400).height(500).url()
    : product.images?.[0] || null

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: product._id,
        name: product.name,
        price: product.price,
        image: imageUrl || '',
        color: product.colors?.[0]?.label || '',
        size: product.sizes?.[0] || '',
        quantity: 1,
        slug: product.slug?.current || '',
      },
    })
    dispatch({ type: 'OPEN_CART' })
  }

  return (
    <div className="product-card">
      <Link href={`/produit/${product.slug?.current}`}>
        {/* Image */}
        <div className="relative aspect-[4/5] bg-warm-beige overflow-hidden">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-warm-beige to-taupe/30 flex items-center justify-center">
              <span className="font-display text-taupe text-lg">Photo</span>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            {product.isNew && <span className="badge-new">Nouveau</span>}
            {product.comparePrice && product.comparePrice > product.price && (
              <span className="bg-red-500 text-white text-xs px-2 py-0.5 font-body tracking-wider uppercase">
                Solde
              </span>
            )}
            {!product.inStock && (
              <span className="bg-taupe text-white text-xs px-2 py-0.5 font-body tracking-wider uppercase">
                Épuisé
              </span>
            )}
          </div>

          {/* Favorite button */}
          <button
            onClick={(e) => {
              e.preventDefault()
              toggleFavorite(product._id)
            }}
            className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
            aria-label="Ajouter aux favoris"
          >
            <Heart
              size={15}
              className={fav ? 'fill-red-400 text-red-400' : 'text-taupe'}
            />
          </button>

          {/* Quick add overlay */}
          {product.inStock && (
            <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <button
                onClick={handleQuickAdd}
                className="w-full bg-espresso/90 text-cream py-3 text-xs tracking-widest uppercase font-body flex items-center justify-center gap-2 hover:bg-espresso transition-colors"
              >
                <ShoppingBag size={14} />
                Ajouter au panier
              </button>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          {product.category && (
            <p className="text-[10px] tracking-widest uppercase text-taupe font-body mb-1">
              {product.category.name}
            </p>
          )}
          <h3 className="font-body text-sm font-medium text-espresso line-clamp-2 leading-snug">
            {product.name}
          </h3>

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-1.5 mt-2">
              {product.colors.slice(0, 4).map((color) => {
                const hex = color.hex || COLOR_MAP[color.label?.toLowerCase() || ''] || '#cccccc'
                return (
                  <div
                    key={color.label || Math.random().toString()}
                    className="w-4 h-4 rounded-full border border-warm-beige"
                    style={{ backgroundColor: hex }}
                    title={color.label}
                  />
                )
              })}
              {product.colors.length > 4 && (
                <span className="text-[10px] text-taupe font-body">+{product.colors.length - 4}</span>
              )}
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-2 mt-2">
            <span className="font-body text-base font-medium text-espresso">
              {product.price ? product.price.toLocaleString('fr-DZ') : '0'} DA
            </span>
            {product.comparePrice && product.comparePrice > product.price && (
              <span className="font-body text-xs text-taupe line-through">
                {product.comparePrice.toLocaleString('fr-DZ')} DA
              </span>
            )}
          </div>

          {/* In stock indicator */}
          <div className="flex items-center gap-1.5 mt-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${product.inStock ? 'bg-sage' : 'bg-taupe'}`} />
            <span className="text-[10px] font-body text-taupe">
              {product.inStock ? 'En stock' : 'Épuisé'}
            </span>
          </div>
        </div>
      </Link>
    </div>
  )
}
