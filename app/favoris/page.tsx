'use client'

import { useFavorites } from '@/lib/favorites'
import { Heart } from 'lucide-react'
import Link from 'next/link'

export default function FavorisPage() {
  const { favorites } = useFavorites()

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="text-center mb-12">
        <h1 className="section-title">Mes Favoris</h1>
        <div className="w-16 h-px bg-gold mx-auto mt-5" />
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20">
          <Heart size={48} className="text-warm-beige mx-auto mb-4" />
          <p className="font-display text-2xl text-taupe mb-4">Aucun favori pour le moment</p>
          <p className="font-body text-sm text-taupe mb-8">
            Cliquez sur le cœur sur les produits pour les ajouter à vos favoris.
          </p>
          <Link href="/produits" className="btn-primary">Découvrir nos produits</Link>
        </div>
      ) : (
        <p className="font-body text-sm text-taupe">
          Vous avez {favorites.length} produit{favorites.length > 1 ? 's' : ''} en favori.
          Les favoris sont sauvegardés localement dans votre session.
        </p>
      )}
    </div>
  )
}
