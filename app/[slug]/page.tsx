import { notFound } from 'next/navigation'
import { client, PAGE_BY_SLUG_QUERY, LEGAL_SETTINGS_QUERY } from '@/lib/sanity'
import { PortableText } from '@portabletext/react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

// Mapping slugs to legal schema fields
const SLUG_TO_LEGAL_FIELD: Record<string, { field: string, title: string }> = {
  'livraison': { field: 'shippingPage', title: 'Livraison & Délais' },
  'retours': { field: 'returnsPage', title: 'Retours & Échanges' },
  'guide-tailles': { field: 'sizeGuidePage', title: 'Guide des Tailles' },
  'faq': { field: 'faqPage', title: 'FAQ' },
  'a-propos': { field: 'aboutPage', title: 'À Propos' },
  'confidentialite': { field: 'privacyPage', title: 'Politique de Confidentialité' },
}

// Fetch the page content from Sanity
async function getPage(slug: string) {
  try {
    // 1. Check if it's a fixed legal page
    if (SLUG_TO_LEGAL_FIELD[slug]) {
      const legalData = await client.fetch(LEGAL_SETTINGS_QUERY, {}, { next: { revalidate: 60 } })
      if (legalData) {
        const info = SLUG_TO_LEGAL_FIELD[slug]
        return {
          title: info.title,
          content: legalData[info.field] || null
        }
      }
    }

    // 2. Check in dynamic pages
    const page = await client.fetch(PAGE_BY_SLUG_QUERY, { slug }, { next: { revalidate: 60 } })
    return page
  } catch (error) {
    console.error('Error fetching page:', error)
    return null
  }
}

// Generate metadata dynamically
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const page = await getPage(params.slug)
  if (!page) {
    return { title: 'Page introuvable | Prêt à Porter' }
  }
  return {
    title: `${page.title} | Prêt à Porter`,
  }
}

export default async function CustomPage({ params }: { params: { slug: string } }) {
  const page = await getPage(params.slug)

  if (!page) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-cream py-16 px-4">
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-16 shadow-sm border border-warm-beige/30 relative rounded-sm">
        {/* Back Link */}
        <Link href="/" className="inline-flex items-center gap-2 text-taupe hover:text-espresso transition-colors text-xs tracking-widest uppercase mb-12">
          <ArrowLeft size={14} />
          Retour à l'accueil
        </Link>
        
        {/* Title */}
        <h1 className="font-display text-4xl md:text-5xl text-espresso mb-12 text-center">{page.title}</h1>
        
        {/* Decorative divider */}
        <div className="w-20 h-0.5 bg-gold mx-auto mb-16" />
        
        {/* PortableText Content */}
        <div className="prose prose-stone prose-lg max-w-none text-espresso/80 font-body leading-relaxed">
          {page.content ? (
            <PortableText 
              value={page.content}
            />
          ) : (
            <div className="text-center py-20">
              <p className="text-taupe italic">Le contenu de cette صفحه يتم تحضيره حالياً...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
