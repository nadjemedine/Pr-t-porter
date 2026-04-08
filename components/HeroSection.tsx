import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-warm-beige">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cream/60 to-transparent" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-blush/20 -translate-x-1/2 translate-y-1/2" />
        <div className="absolute top-20 right-20 w-32 h-32 rounded-full bg-gold/10" />
      </div>

      {/* Geometric accent */}
      <div className="absolute right-0 top-0 h-full w-1/2 hidden lg:block">
        <div className="h-full bg-cream" style={{
          clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)'
        }}>
          {/* Placeholder for hero image - in production this would be from Sanity */}
          <div className="h-full flex items-center justify-center bg-gradient-to-br from-warm-beige to-blush/40">
            <div className="text-center opacity-30">
              <div className="w-48 h-64 border-2 border-taupe mx-auto mb-4" />
              <p className="font-display text-taupe text-sm">Photo Collection</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-xl">
          <p className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-6 animate-fade-up">
            Nouvelle Collection
          </p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-light text-espresso leading-[1.05] mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            L'élégance
            <br />
            <em className="font-light italic text-taupe">à votre portée</em>
          </h1>
          <p className="font-body text-base text-taupe leading-relaxed mb-10 max-w-md animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Découvrez notre sélection raffinée de chaussures et accessoires pour femme,
            livrés directement à votre porte partout en Algérie.
          </p>
          <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Link href="/nouveautes" className="btn-primary inline-flex items-center gap-3">
              Découvrir la Collection
              <ArrowRight size={16} />
            </Link>
            <Link href="/categorie/chaussures" className="btn-outline">
              Nos Chaussures
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom decorative strip */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold/40 via-taupe/20 to-gold/40" />
    </section>
  )
}
