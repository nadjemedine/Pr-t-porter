'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Heart, ShoppingBag, Share2, ChevronLeft, ChevronRight, Eye } from 'lucide-react'
import { useCart } from '@/lib/cart'
import { useFavorites } from '@/lib/favorites'
import { urlFor } from '@/lib/sanity'
import Link from 'next/link'
import { PortableText } from '@portabletext/react'
import { X } from 'lucide-react'

const COLOR_MAP: Record<string, string> = {
  noir: '#111111', black: '#111111',
  blanc: '#F5F0EB', white: '#F5F0EB',
  beige: '#E8DDD3', marron: '#6B3E26',
  camel: '#C19A6B', or: '#C9A96E', gold: '#C9A96E',
  argent: '#C0C0C0', rouge: '#C0392B',
  rose: '#E8C4B8', bleu: '#2C3E8C',
  vert: '#4A7C59', gris: '#9E9E9E',
  jaune: '#F4D03F',
}

export default function ProductDetailClient({ product, sizeGuide }: { product: any; sizeGuide?: any }) {
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.label || '')
  const [selectedSize, setSelectedSize] = useState('')
  const [qty, setQty] = useState(1)
  const [currentImg, setCurrentImg] = useState(0)
  const [addedToCart, setAddedToCart] = useState(false)
  const [sizeError, setSizeError] = useState(false)
  const [showSizeGuide, setShowSizeGuide] = useState(false)
  const { dispatch } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()

  // Build images array
  const images: string[] = []
  if (product.mainImage) images.push(urlFor(product.mainImage).width(700).height(875).url())
  if (product.images) product.images.forEach((url: string) => { if (url && !images.includes(url)) images.push(url) })
  if (images.length === 0) images.push('')

  const handleAddToCart = () => {
    if (product.sizes?.length > 0 && !selectedSize) {
      setSizeError(true)
      return
    }
    setSizeError(false)
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: product._id,
        name: product.name,
        price: product.price,
        image: images[0],
        color: selectedColor,
        size: selectedSize,
        quantity: qty,
        slug: product.slug?.current || '',
      },
    })
    setAddedToCart(true)
    dispatch({ type: 'OPEN_CART' })
    setTimeout(() => setAddedToCart(false), 3000)
  }

  const discount = product.comparePrice && product.comparePrice > product.price
    ? Math.round((1 - product.price / product.comparePrice) * 100)
    : null

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 mb-8 text-xs font-body text-taupe">
        <Link href="/" className="hover:text-espresso transition-colors">Accueil</Link>
        <span>/</span>
        {product.category && (
          <>
            <Link href={`/categorie/${product.category.slug?.current || ''}`} className="hover:text-espresso transition-colors capitalize">
              {product.category.name}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-espresso">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Images */}
        <div className="space-y-3">
          {/* Main image */}
          <div className="relative aspect-[4/5] bg-warm-beige overflow-hidden group">
            {images[currentImg] ? (
              <Image
                src={images[currentImg]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-warm-beige to-taupe/20 flex items-center justify-center">
                <span className="font-display text-taupe text-xl">Photo</span>
              </div>
            )}

            {product.isNew && (
              <span className="absolute top-4 left-4 badge-new">Nouveau</span>
            )}
            {discount && (
              <span className="absolute top-4 right-4 bg-red-500 text-white text-xs px-2 py-1 font-body">
                -{discount}%
              </span>
            )}

            {/* Nav arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentImg(i => (i - 1 + images.length) % images.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => setCurrentImg(i => (i + 1) % images.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImg(i)}
                  className={`relative w-16 h-20 flex-shrink-0 overflow-hidden border-2 transition-colors ${
                    currentImg === i ? 'border-espresso' : 'border-transparent'
                  }`}
                >
                  {img ? (
                    <Image src={img} alt={`Vue ${i + 1}`} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full bg-warm-beige" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          {product.category && (
            <Link
              href={`/categorie/${product.category.slug?.current}`}
              className="font-body text-xs tracking-widest uppercase text-taupe hover:text-gold transition-colors mb-2"
            >
              {product.category.name}
            </Link>
          )}

          <h1 className="font-display text-3xl md:text-4xl font-light text-espresso leading-tight mb-4">
            {product.name}
          </h1>

          {/* Price */}
          <div className="flex items-center gap-3 mb-6">
            <span className="font-body text-2xl font-medium text-espresso">
              {product.price ? product.price.toLocaleString('fr-DZ') : '0'} DA
            </span>
            {product.comparePrice && product.comparePrice > product.price && (
              <span className="font-body text-lg text-taupe line-through">
                {product.comparePrice.toLocaleString('fr-DZ')} DA
              </span>
            )}
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2 mb-6">
            <span className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-sage' : 'bg-taupe'}`} />
            <span className="font-body text-sm text-taupe">
              {product.inStock ? 'En stock — Livraison sous 2-5 jours' : 'Épuisé'}
            </span>
          </div>

          <div className="w-full h-px bg-warm-beige mb-6" />

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="mb-6">
              <p className="font-body text-xs tracking-widest uppercase text-taupe mb-3">
                Couleur : <span className="text-espresso capitalize">{selectedColor}</span>
              </p>
              <div className="flex gap-2">
                {product.colors.map((color: { label: string; hex?: string }) => {
                  const hex = color.hex || COLOR_MAP[color.label?.toLowerCase()] || '#cccccc'
                  return (
                    <button
                      key={color.label}
                      onClick={() => setSelectedColor(color.label)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        selectedColor === color.label ? 'border-espresso scale-110' : 'border-warm-beige hover:border-taupe'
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
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p className={`font-body text-xs tracking-widest uppercase ${sizeError ? 'text-red-400' : 'text-taupe'}`}>
                  Pointure {sizeError && '— Veuillez sélectionner une taille'}
                </p>
                <button 
                  onClick={() => setShowSizeGuide(true)}
                  className="font-body text-xs text-taupe underline hover:text-gold transition-colors"
                >
                  Guide des tailles
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size: string) => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false) }}
                    className={`min-w-[48px] h-10 px-3 border font-body text-sm transition-all ${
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
          <div className="mb-6">
            <p className="font-body text-xs tracking-widest uppercase text-taupe mb-3">Quantité</p>
            <div className="flex items-center gap-0 border border-warm-beige w-fit">
              <button
                onClick={() => setQty(q => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center text-espresso hover:bg-warm-beige transition-colors font-body"
              >
                -
              </button>
              <span className="w-12 h-10 flex items-center justify-center font-body text-sm border-x border-warm-beige">
                {qty}
              </span>
              <button
                onClick={() => setQty(q => q + 1)}
                className="w-10 h-10 flex items-center justify-center text-espresso hover:bg-warm-beige transition-colors font-body"
              >
                +
              </button>
            </div>
          </div>

          {/* Social proof */}
          <div className="flex items-center gap-2 mb-6 text-taupe">
            <Eye size={14} />
            <span className="font-body text-xs">
              {Math.floor(Math.random() * 20) + 5} personnes consultent ce produit en ce moment
            </span>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`btn-primary w-full flex items-center justify-center gap-3 ${
                !product.inStock ? 'opacity-50 cursor-not-allowed' : ''
              } ${addedToCart ? 'bg-sage' : ''}`}
            >
              <ShoppingBag size={18} />
              {addedToCart ? '✓ Ajouté au panier !' : !product.inStock ? 'Épuisé' : 'Ajouter au Panier'}
            </button>

            <Link
              href="/commander"
              className="btn-outline w-full text-center block"
              onClick={() => {
                if (!selectedSize && product.sizes?.length > 0) {
                  setSizeError(true)
                  return
                }
                handleAddToCart()
              }}
            >
              Commander Maintenant
            </Link>

            <div className="flex gap-3">
              <button
                onClick={() => toggleFavorite(product._id)}
                className={`flex-1 border py-3 flex items-center justify-center gap-2 text-xs tracking-widest uppercase font-body transition-all ${
                  isFavorite(product._id)
                    ? 'border-red-300 text-red-400 bg-red-50'
                    : 'border-warm-beige text-espresso hover:border-taupe'
                }`}
              >
                <Heart size={16} className={isFavorite(product._id) ? 'fill-red-400' : ''} />
                {isFavorite(product._id) ? 'Favoris' : 'Ajouter aux favoris'}
              </button>
              <button
                onClick={() => navigator.share?.({ title: product.name, url: window.location.href })}
                className="border border-warm-beige py-3 px-4 flex items-center justify-center text-espresso hover:border-taupe transition-colors"
              >
                <Share2 size={16} />
              </button>
            </div>
          </div>

          {/* Description */}
          {product.description && (
            <div className="mt-8 pt-6 border-t border-warm-beige">
              <h3 className="font-body text-xs tracking-widest uppercase text-taupe mb-3">Description</h3>
              <p className="font-body text-sm text-espresso/80 leading-relaxed">{product.description}</p>
            </div>
          )}

          {/* Tags */}
          {product.tags && product.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {product.tags.map((tag: string) => (
                <span key={tag} className="font-body text-[10px] tracking-widest uppercase text-taupe border border-warm-beige px-2 py-1">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* SKU */}
          <div className="mt-6 pt-4 border-t border-warm-beige">
            <p className="font-body text-[10px] text-taupe">
              UGS : {product._id?.slice(-8).toUpperCase()}
            </p>
          </div>
        </div>
      </div>

      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-espresso/60 backdrop-blur-sm" onClick={() => setShowSizeGuide(false)} />
          <div className="relative w-full max-w-2xl bg-white shadow-2xl animate-fade-up overflow-hidden rounded-sm">
            <div className="flex items-center justify-between p-4 border-b border-warm-beige">
              <h3 className="font-display text-xl text-espresso tracking-wide">Guide des Tailles</h3>
              <button 
                onClick={() => setShowSizeGuide(false)}
                className="w-8 h-8 flex items-center justify-center text-espresso hover:bg-cream transition-colors rounded-full"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6 md:p-10 max-h-[70vh] overflow-y-auto font-body text-espresso/80 prose prose-stone max-w-none">
              {sizeGuide ? (
                <PortableText value={sizeGuide} />
              ) : (
                <div className="text-center py-10 opacity-60">
                  <p>Le guide des tailles est en cours de mise à jour.</p>
                </div>
              )}
            </div>
            <div className="p-4 border-t border-warm-beige bg-cream/30 text-center">
              <button 
                onClick={() => setShowSizeGuide(false)}
                className="btn-primary py-2 px-8 text-xs"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
