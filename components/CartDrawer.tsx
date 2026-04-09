'use client'

import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/lib/cart'

export default function CartDrawer() {
  const { state, dispatch, totalItems, totalPrice } = useCart()

  if (!state.isOpen) return null

  return (
    <div className="fixed inset-0 z-[60]">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-espresso/40 backdrop-blur-sm"
        onClick={() => dispatch({ type: 'CLOSE_CART' })}
      />

      {/* Drawer */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-cream flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-warm-beige">
          <div className="flex items-center gap-3">
            <ShoppingBag size={20} className="text-espresso" />
            <span className="font-display text-xl text-espresso">
              Panier ({totalItems})
            </span>
          </div>
          <button
            onClick={() => dispatch({ type: 'CLOSE_CART' })}
            className="text-taupe hover:text-espresso transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {state.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <ShoppingBag size={48} className="text-warm-beige" />
              <p className="font-display text-xl text-taupe">Votre panier est vide</p>
              <p className="text-sm font-body text-taupe">Découvrez nos nouvelles collections</p>
              <button
                onClick={() => dispatch({ type: 'CLOSE_CART' })}
                className="btn-outline mt-4"
              >
                Continuer mes achats
              </button>
            </div>
          ) : (
            state.items.map((item) => (
              <div key={`${item.id}-${item.color}-${item.size}`} className="flex gap-4 bg-white p-3">
                <div className="relative w-20 h-24 flex-shrink-0 bg-warm-beige overflow-hidden">
                  {item.image ? (
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full bg-warm-beige" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-body text-sm font-medium text-espresso line-clamp-2">{item.name}</p>
                  <p className="text-xs text-taupe font-body mt-1">
                    {item.color && `Couleur: ${item.color}`}
                    {item.color && item.size && ' · '}
                    {item.size && `Pointure: ${item.size}`}
                  </p>
                  <p className="font-body text-sm font-medium text-gold mt-2">
                    {(item.price * item.quantity).toLocaleString('fr-DZ')} DA
                  </p>

                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() =>
                        item.quantity > 1
                          ? dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, color: item.color, size: item.size, quantity: item.quantity - 1 } })
                          : dispatch({ type: 'REMOVE_ITEM', payload: { id: item.id, color: item.color, size: item.size } })
                      }
                      className="w-6 h-6 border border-warm-beige flex items-center justify-center text-espresso hover:bg-warm-beige transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="font-body text-sm w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() =>
                        dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, color: item.color, size: item.size, quantity: item.quantity + 1 } })
                      }
                      className="w-6 h-6 border border-warm-beige flex items-center justify-center text-espresso hover:bg-warm-beige transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                    <button
                      onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: { id: item.id, color: item.color, size: item.size } })}
                      className="ml-auto text-taupe hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {state.items.length > 0 && (
          <div className="px-6 py-5 border-t border-warm-beige space-y-4 bg-white">
            <div className="flex items-center justify-between">
              <span className="font-body text-sm text-taupe uppercase tracking-widest">Total</span>
              <span className="font-display text-2xl text-espresso">
                {totalPrice.toLocaleString('fr-DZ')} DA
              </span>
            </div>
            <p className="text-xs text-taupe font-body">Livraison calculée à la commande</p>
            <Link
              href="/commander"
              className="btn-primary w-full text-center block"
              onClick={() => dispatch({ type: 'CLOSE_CART' })}
            >
              Commander Maintenant
            </Link>
            <button
              onClick={() => dispatch({ type: 'CLOSE_CART' })}
              className="btn-outline w-full text-center"
            >
              Continuer mes achats
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
