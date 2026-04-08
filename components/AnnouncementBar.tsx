export default function AnnouncementBar() {
  const messages = [
    '✦ Livraison rapide partout en Algérie',
    '✦ Nouvelles collections disponibles',
    '✦ Paiement à la livraison disponible',
    '✦ Retours gratuits sous 14 jours',
  ]

  return (
    <div className="bg-espresso text-cream py-2 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...messages, ...messages].map((msg, i) => (
          <span key={i} className="mx-12 text-xs tracking-widest uppercase font-body">
            {msg}
          </span>
        ))}
      </div>
    </div>
  )
}
