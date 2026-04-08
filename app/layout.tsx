import type { Metadata } from 'next'
import './globals.css'
import StoreShell from '@/components/StoreShell'

export const metadata: Metadata = {
  title: 'Prêt à Porter | Votre Boutique En Ligne',
  description: 'Découvrez notre sélection élégante de prêt-à-porter pour femme. Livraison rapide partout en Algérie.',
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
