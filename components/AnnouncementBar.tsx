export default function AnnouncementBar() {
  const messages = [
    '✦ Livraison rapide partout en Algérie',
    '✦ Nouvelles collections disponibles',
    '✦ Paiement à la livraison disponible',
    '✦ Service client à votre écoute 7j/7',
  ]

  return (
    <div className="bg-espresso text-cream py-2.5 overflow-hidden relative w-full">
      <div className="flex w-max animate-marquee-fast hover:pause">
        {[...messages, ...messages].map((msg, i) => (
          <div key={i} className="flex items-center">
            {messages.map((m, j) => (
              <span key={`${i}-${j}`} className="mx-8 md:mx-12 text-[10px] md:text-xs tracking-widest uppercase font-body whitespace-nowrap">
                {m}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
