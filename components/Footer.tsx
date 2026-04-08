import Link from 'next/link'
import { Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-blush text-espresso">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-6">
              <h3 className="font-display text-2xl font-light tracking-wider uppercase">Mariposa</h3>
              <p className="font-body text-[10px] tracking-[0.3em] uppercase text-taupe mt-0.5">
                Prêt à Porter
              </p>
            </div>
            <p className="font-body text-xs text-espresso/60 leading-relaxed mb-6">
              Sélection élégante de prêt-à-porter pour femme. 
              Livraison rapide partout en Algérie.
            </p>
            <div className="flex gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 border border-espresso/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                <Instagram size={16} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 border border-espresso/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase text-taupe mb-5">Navigation</h4>
            <ul className="space-y-3">
              {[
                { label: 'Nouveautés', href: '/nouveautes' },
                { label: 'Soldes', href: '/soldes' },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="font-body text-xs text-espresso/70 hover:text-gold transition-colors tracking-wide">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase text-taupe mb-5">Informations</h4>
            <ul className="space-y-3">
              {[
                { label: 'Livraison & Délais', href: '/livraison' },
                { label: 'Retours & Échanges', href: '/retours' },
                { label: 'Guide des Tailles', href: '/guide-tailles' },
                { label: 'FAQ', href: '/faq' },
                { label: 'À Propos', href: '/a-propos' },
                { label: 'Politique de Confidentialité', href: '/confidentialite' },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="font-body text-xs text-espresso/70 hover:text-gold transition-colors tracking-wide">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-espresso/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-body text-[10px] text-espresso/40 tracking-wide">
            © {new Date().getFullYear()} Mariposa. Tous droits réservés.
          </p>
          <p className="font-body text-[10px] text-espresso/40 tracking-wide">
            Livraison dans toutes les wilayas d'Algérie
          </p>
        </div>
      </div>
    </footer>
  )
}
