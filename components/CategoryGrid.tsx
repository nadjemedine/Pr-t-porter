import Link from 'next/link'
import Image from 'next/image'
import { urlFor } from '@/lib/sanity'

export default function CategoryGrid({ categories }: { categories: any[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {categories.map((cat) => {
        const imageUrl = cat.image ? urlFor(cat.image).width(300).height(350).url() : null
        return (
          <Link
            key={cat._id}
            href={`/categorie/${cat.slug?.current || cat._id}`}
            className="group relative aspect-[3/4] overflow-hidden bg-warm-beige"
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
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="font-display text-xl text-cream font-light">{cat.name}</p>
              <p className="font-body text-xs text-cream/70 tracking-widest uppercase mt-1 group-hover:text-gold transition-colors">
                Découvrir →
              </p>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
