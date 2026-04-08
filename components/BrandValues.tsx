import { Truck, RefreshCw, Shield, Phone } from 'lucide-react'

const values = [
  {
    icon: Truck,
    title: 'Livraison Rapide',
    desc: 'Livraison dans toutes les wilayas d\'Algérie directement à votre porte.',
  },
  {
    icon: RefreshCw,
    title: 'Retours Gratuits',
    desc: 'Retours acceptés sous 14 jours. Votre satisfaction est notre priorité.',
  },
  {
    icon: Shield,
    title: 'Paiement Sécurisé',
    desc: 'Paiement à la livraison disponible. Commandez en toute confiance.',
  },
  {
    icon: Phone,
    title: 'Service Client',
    desc: 'Notre équipe est disponible 7j/7 pour vous accompagner.',
  },
]

export default function BrandValues() {
  return (
    <section className="py-16 bg-espresso text-cream">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v) => {
            const Icon = v.icon
            return (
              <div key={v.title} className="flex flex-col items-center text-center gap-4">
                <div className="w-12 h-12 border border-gold/40 flex items-center justify-center">
                  <Icon size={22} className="text-gold" />
                </div>
                <div>
                  <h3 className="font-display text-lg text-cream mb-1">{v.title}</h3>
                  <p className="font-body text-xs text-cream/60 leading-relaxed">{v.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
