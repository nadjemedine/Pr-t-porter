'use client'

import Link from 'next/link'
import { Home, Heart, ShoppingBag } from 'lucide-react'
import { useFavorites } from '@/lib/favorites'
import { useCart } from '@/lib/cart'

export default function BottomNav() {
  const { favorites } = useFavorites()
  const { state, dispatch } = useCart()
  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0)

  const handleCartClick = () => {
    dispatch({ type: 'OPEN_CART' })
  }

  return (
    <nav className="fixed bottom-4 left-4 right-4 bg-blush rounded-3xl shadow-lg z-50 md:hidden">
      <div className="flex items-center justify-around py-3">
        {/* Home - Left */}
        <Link 
          href="/" 
          className="flex flex-col items-center gap-1 text-espresso hover:text-gold transition-colors"
        >
          <Home size={22} />
          <span className="text-[10px] tracking-wide font-body">Accueil</span>
        </Link>

        {/* Favorites - Middle */}
        <Link 
          href="/favoris" 
          className="flex flex-col items-center gap-1 text-espresso hover:text-gold transition-colors relative"
        >
          <div className="relative">
            <Heart size={22} />
            {favorites.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-gold text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {favorites.length}
              </span>
            )}
          </div>
          <span className="text-[10px] tracking-wide font-body">Favoris</span>
        </Link>

        {/* Cart - Right */}
        <button 
          onClick={handleCartClick}
          className="flex flex-col items-center gap-1 text-espresso hover:text-gold transition-colors relative"
        >
          <div className="relative">
            <ShoppingBag size={22} />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-gold text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </div>
          <span className="text-[10px] tracking-wide font-body">Panier</span>
        </button>
      </div>
    </nav>
  )
}
