import Link from 'next/link'
import Image from 'next/image'
import { urlFor } from '@/lib/sanity'

// Define category groupings for each row
const ROW_1_CATEGORIES = ['caftan', 'robe', 'jupe']
const ROW_2_CATEGORIES = ['pantalon', 'chemise']
const ROW_3_CATEGORIES = ['ensemble', 'veste']

export default function CategoryGrid({ categories }: { categories: any[] }) {
  const getCategoriesForRow = (keywords: string[]) => {
    return categories.filter(cat => {
      const name = cat.name?.toLowerCase() || ''
      return keywords.some(keyword => name.includes(keyword))
    })
  }

  const ScrollableRow = ({ cats, title }: { cats: any[], title: string }) => {
    if (cats.length === 0) return null
    
    return (
      <div className="mb-4">
        <h3 className="font-body text-[11px] font-medium text-espresso/50 tracking-[0.2em] uppercase mb-2 px-1">
          {title}
        </h3>
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
          {cats.map((cat) => {
            const imageUrl = cat.image ? urlFor(cat.image).width(300).height(350).url() : null
            return (
              <Link
                key={cat._id}
                href={`/categorie/${cat.slug?.current || cat._id}`}
                className="group relative flex-shrink-0 w-28 md:w-36 aspect-[4/5] overflow-hidden bg-warm-beige rounded-md snap-start"
              >
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-warm-beige to-taupe/20" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-2">
                  <p className="font-display text-sm md:text-base text-cream font-light truncate">{cat.name}</p>
                  <p className="font-body text-[9px] text-cream/70 tracking-widest uppercase mt-0.5 group-hover:text-gold transition-colors">
                    VOIR →
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <ScrollableRow 
        cats={getCategoriesForRow(ROW_1_CATEGORIES)} 
        title="Caftan Robe Jupe" 
      />
      <ScrollableRow 
        cats={getCategoriesForRow(ROW_2_CATEGORIES)} 
        title="Pantalon Chemise" 
      />
      <ScrollableRow 
        cats={getCategoriesForRow(ROW_3_CATEGORIES)} 
        title="Ensemble Veste" 
      />
    </div>
  )
}
