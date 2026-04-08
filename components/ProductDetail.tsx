'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Heart, ShoppingBag, ChevronLeft, ChevronRight, Eye } from 'lucide-react'
import { useCart } from '@/lib/cart'
import { useFavorites } from '@/lib/favorites'
import { urlFor } from '@/lib/sanity'

const COLOR_MAP: Record<string, string> = {
  noir: '#111111', black: '#111111',
  blanc: '#F5F0EB', white: '#F5F0EB',
  beige: '#E8DDD3', marron: '#6B3E26',
  camel: '#C19A6B', or: '#C9A96E', gold: '#C9A96E',
  argent: '#C0C0C0', rouge: '#C0392B',
  rose: '#E8C4B8', bleu: '#2C3E8C', vert: '#4A7C59', gris: '#9E9E9E',
}

export default function ProductDetail({ product }: { product: any }) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.label || '')
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [addedMessage, setAddedMessage] = useState(false)

  const { dispatch } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const fav = isFavorite(product._id)

  // Build image list
  const images: string[] = []
  if (product.mainImage) images.push(urlFor(product.mainImage).width(700).height(875).url())
  if (product.images) images.push(...product.images.slice(0, 4))

  const currentImage = images[selectedImage] || null

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes?.length > 0) {
      alert('Veuillez choisir une pointure.')
      return
    }
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: product._id,
        name: product.name,
        price: product.price,
        image: images[0] || '',
        color: selectedColor,
        size: selectedSize,
        quantity,
        slug: product.slug?.current,
      },
    })
    setAddedMessage(true)
    setTimeout(() => setAddedMessage(false), 2000)
    dispatch({ type: 'OPEN_CART' })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-14">
      {/* Breadcrumb */}
      <nav className="text-xs font-body text-taupe mb-8 flex items-center gap-2 flex-wrap">
        <a href="/" className="hover:text-gold">Accueil</a>
        <span>/</span>
        {product.category && (
          <>
            <a href={`/categorie/${product.category.slug?.current}`} className="hover:text-gold">
              {product.category.name}
            </a>
            <span>/</span>
          </>
        )}
        <span className="text-espresso">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
        {/* Images */}
        <div className="space-y-4">
          {/* Main image */}
          <div className="relative aspect-[4/5] bg-warm-beige overflow-hidden group">
            {currentImage ? (
              <Image src={currentImage} alt={product.name} fill className="object-cover" priority />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-warm-beige to-taupe/20 flex items-center justify-center">
                <span className="font-display text-taupe text-2xl">Photo produit</span>
              </div>
            )}

            {product.isNew && (
              <div className="absolute top-4 left-4">
                <span className="badge-new">Nouveau</span>
              </div>
            )}

            {/* Nav arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setSelectedImage(i => (i - 1 + images.length) % images.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => setSelectedImage(i => (i + 1) % images.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-16 h-20 flex-shrink-0 overflow-hidden border-2 transition-colors ${
                    selectedImage === i ? 'border-espresso' : 'border-transparent'
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="space-y-6">
          {product.category && (
            <p className="font-body text-xs tracking-widest uppercase text-taupe">
              {product.category.name}
            </p>
          )}

          <div className="flex items-start justify-between gap-4">
            <h1 className="font-display text-3xl md:text-4xl font-light text-espresso leading-tight">
              {product.name}
            </h1>
            <button
              onClick={() => toggleFavorite(product._id)}
              className="mt-1 flex-shrink-0 w-10 h-10 border border-warm-beige flex items-center justify-center hover:border-taupe transition-colors"
              aria-label="Favoris"
            >
              <Heart size={18} className={fav ? 'fill-red-400 text-red-400' : 'text-taupe'} />
            </button>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="font-display text-3xl text-espresso">
              {product.price.toLocaleString('fr-DZ')} DA
            </span>
            {product.comparePrice && product.comparePrice > product.price && (
              <span className="font-body text-base text-taupe line-through">
                {product.comparePrice.toLocaleString('fr-DZ')} DA
              </span>
            )}
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-sage' : 'bg-red-400'}`} />
            <span className="font-body text-sm text-taupe">
              {product.inStock ? 'En stock' : 'Épuisé'}
            </span>
          </div>

          <div className="w-full h-px bg-warm-beige" />

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div>
              <p className="font-body text-xs tracking-widest uppercase text-espresso mb-3">
                Couleur : <span className="text-taupe normal-case tracking-normal">{selectedColor}</span>
              </p>
              <div className="flex items-center gap-2">
                {product.colors.map((color: { label: string; hex?: string }) => {
                  const hex = color.hex || COLOR_MAP[color.label?.toLowerCase()] || '#cccccc'
                  return (
                    <button
                      key={color.label}
                      onClick={() => setSelectedColor(color.label)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        selectedColor === color.label ? 'border-espresso scale-110' : 'border-warm-beige'
                      }`}
                      style={{ backgroundColor: hex }}
                      title={color.label}
                    />
                  )
                })}
              </div>
            </div>
          )}

          {/* Sizes */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <p className="font-body text-xs tracking-widest uppercase text-espresso mb-3">
                Pointure
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size: string) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[3rem] px-3 py-2.5 text-sm font-body border transition-all ${
                      selectedSize === size
                        ? 'border-espresso bg-espresso text-cream'
                        : 'border-warm-beige text-espresso hover:border-taupe'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div>
            <p className="font-body text-xs tracking-widest uppercase text-espresso mb-3">Quantité</p>
            <div className="flex items-center border border-warm-beige w-fit">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center text-espresso hover:bg-warm-beige transition-colors"
              >
                −
              </button>
              <span className="w-12 text-center font-body text-sm">{quantity}</span>
              <button
                onClick={() => setQuantity(q => q + 1)}
                className="w-10 h-10 flex items-center justify-center text-espresso hover:bg-warm-beige transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Watching */}
          <div className="flex items-center gap-2 text-taupe">
            <Eye size={14} />
            <span className="font-body text-xs">
              {Math.floor(Math.random() * 20) + 5} personnes consultent ce produit
            </span>
          </div>

          {/* CTAs */}
          <div className="space-y-3">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="btn-outline w-full flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingBag size={16} />
              {addedMessage ? 'Ajouté !' : 'Ajouter au Panier'}
            </button>
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="btn-primary w-full flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Commander Maintenant
            </button>
          </div>

          {/* Description */}
          {product.description && (
            <div className="pt-4 border-t border-warm-beige">
              <p className="font-body text-xs tracking-widest uppercase text-espresso mb-3">Description</p>
              <p className="font-body text-sm text-taupe leading-relaxed">{product.description}</p>
            </div>
          )}

          {/* Tags */}
          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {product.tags.map((tag: string) => (
                <span key={tag} className="px-3 py-1 text-xs font-body border border-warm-beige text-taupe">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
