'use client'

import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { SlidersHorizontal, ChevronDown, X } from 'lucide-react'
import ProductCard from './ProductCard'

interface ProductsPageClientProps {
  products: any[]
  categories: any[]
}

const SORT_OPTIONS = [
  { value: 'newest', label: 'Plus récents' },
  { value: 'price-asc', label: 'Prix croissant' },
  { value: 'price-desc', label: 'Prix décroissant' },
  { value: 'name', label: 'Nom A-Z' },
]

export default function ProductsPageClient({ products, categories }: ProductsPageClientProps) {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('category') || 'all'
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory)
  const [sort, setSort] = useState('newest')
  const [showFilters, setShowFilters] = useState(false)
  const [inStockOnly, setInStockOnly] = useState(false)
  const [newOnly, setNewOnly] = useState(false)

  // Update selection if URL changes
  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) setSelectedCategory(cat)
  }, [searchParams])

  const filtered = useMemo(() => {
    let result = [...products]

    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category?.slug?.current === selectedCategory || p.category?._id === selectedCategory)
    }
    if (inStockOnly) result = result.filter(p => p.inStock)
    if (newOnly) result = result.filter(p => p.isNew)

    switch (sort) {
      case 'price-asc': result.sort((a, b) => (a.price || 0) - (b.price || 0)); break
      case 'price-desc': result.sort((a, b) => (b.price || 0) - (a.price || 0)); break
      case 'name': result.sort((a, b) => (a.name || '').localeCompare(b.name || '')); break
    }

    return result
  }, [products, selectedCategory, sort, inStockOnly, newOnly])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <p className="font-body text-xs tracking-widest uppercase text-taupe mb-2">Boutique</p>
        <h1 className="section-title">Tous les Produits</h1>
        <div className="w-16 h-px bg-gold mt-4" />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
        <div className="flex items-center gap-3 flex-wrap">
          {/* Category pills */}
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 text-xs tracking-widest uppercase font-body border transition-all ${
              selectedCategory === 'all'
                ? 'bg-espresso text-cream border-espresso'
                : 'border-warm-beige text-espresso hover:border-taupe'
            }`}
          >
            Tout
          </button>
          {categories.map(cat => (
            <button
              key={cat._id}
              onClick={() => setSelectedCategory(cat.slug?.current || cat._id)}
              className={`px-4 py-2 text-xs tracking-widest uppercase font-body border transition-all ${
                selectedCategory === (cat.slug?.current || cat._id)
                  ? 'bg-espresso text-cream border-espresso'
                  : 'border-warm-beige text-espresso hover:border-taupe'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-xs font-body tracking-widest uppercase text-espresso border border-warm-beige px-3 py-2 hover:border-taupe transition-colors"
          >
            <SlidersHorizontal size={14} />
            Filtres
          </button>

          <div className="relative">
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 text-xs font-body tracking-wide border border-warm-beige bg-cream text-espresso focus:outline-none focus:border-taupe"
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-taupe pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div className="bg-white border border-warm-beige p-5 mb-6 flex flex-wrap gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={e => setInStockOnly(e.target.checked)}
              className="accent-espresso"
            />
            <span className="font-body text-xs tracking-wide">En stock uniquement</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={newOnly}
              onChange={e => setNewOnly(e.target.checked)}
              className="accent-espresso"
            />
            <span className="font-body text-xs tracking-wide">Nouveautés uniquement</span>
          </label>
          {(inStockOnly || newOnly) && (
            <button
              onClick={() => { setInStockOnly(false); setNewOnly(false) }}
              className="flex items-center gap-1 text-xs text-taupe font-body hover:text-espresso transition-colors"
            >
              <X size={12} /> Réinitialiser
            </button>
          )}
        </div>
      )}

      {/* Results count */}
      <p className="font-body text-xs text-taupe mb-6">
        {filtered.length} produit{filtered.length !== 1 ? 's' : ''} trouvé{filtered.length !== 1 ? 's' : ''}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filtered.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="font-display text-2xl text-taupe mb-2">Aucun produit trouvé</p>
          <p className="font-body text-sm text-taupe">Essayez de modifier vos filtres</p>
          <button
            onClick={() => { setSelectedCategory('all'); setInStockOnly(false); setNewOnly(false) }}
            className="btn-outline mt-6"
          >
            Voir tous les produits
          </button>
        </div>
      )}
    </div>
  )
}
