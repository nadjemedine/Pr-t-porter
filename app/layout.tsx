import type { Metadata } from 'next'
import './globals.css'
import StoreShell from '@/components/StoreShell'

export const metadata: Metadata = {
  title: 'Mariposa | Prêt à Porter Femme',
  description: 'Découvrez notre sélection élégante de prêt-à-porter pour femme chez Mariposa. Livraison rapide partout en Algérie.',
  keywords: 'prêt-à-porter femme, vêtements, boutique en ligne, Algérie, mode',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>
        <StoreShell>
          {children}
        </StoreShell>
      </body>
    </html>
  )
}
