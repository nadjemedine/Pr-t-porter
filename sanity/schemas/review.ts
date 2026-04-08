import { defineField, defineType } from 'sanity'
import { StarIcon } from '@sanity/icons'

export const reviewSchema = defineType({
  name: 'review',
  title: 'Avis client',
  type: 'document',
  icon: StarIcon,

  fields: [
    defineField({
      name: 'product',
      title: 'Produit concerné',
      type: 'reference',
      to: [{ type: 'product' }],
      validation: Rule => Rule.required(),
    }),

    defineField({
      name: 'customerName',
      title: 'Nom du client',
      type: 'string',
      validation: Rule => Rule.required(),
    }),

    defineField({
      name: 'rating',
      title: 'Note (1 à 5)',
      type: 'number',
      validation: Rule => Rule.required().min(1).max(5).integer(),
      options: {
        list: [
          { title: '⭐ 1 — Très mauvais', value: 1 },
          { title: '⭐⭐ 2 — Mauvais', value: 2 },
          { title: '⭐⭐⭐ 3 — Moyen', value: 3 },
          { title: '⭐⭐⭐⭐ 4 — Bien', value: 4 },
          { title: '⭐⭐⭐⭐⭐ 5 — Excellent', value: 5 },
        ],
        layout: 'radio',
      },
    }),

    defineField({
      name: 'comment',
      title: 'Commentaire',
      type: 'text',
      rows: 4,
    }),

    defineField({
      name: 'wilaya',
      title: 'Wilaya (optionnel)',
      type: 'string',
      description: 'Ex: Alger, Oran...',
    }),

    defineField({
      name: 'isApproved',
      title: 'Avis approuvé (visible sur le site)',
      type: 'boolean',
      initialValue: false,
    }),

    defineField({
      name: 'verifiedPurchase',
      title: 'Achat vérifié',
      type: 'boolean',
      initialValue: false,
    }),

    defineField({
      name: 'createdAt',
      title: 'Date de l\'avis',
      type: 'datetime',
    }),
  ],

  preview: {
    select: {
      customerName: 'customerName',
      rating: 'rating',
      product: 'product.name',
      isApproved: 'isApproved',
    },
    prepare({ customerName, rating, product, isApproved }) {
      const stars = '⭐'.repeat(rating)
      return {
        title: `${customerName} — ${stars}`,
        subtitle: `${product} — ${isApproved ? '✅ Approuvé' : '⏳ En attente'}`,
      }
    },
  },

  orderings: [
    {
      title: 'Plus récents',
      name: 'createdAtDesc',
      by: [{ field: 'createdAt', direction: 'desc' }],
    },
    {
      title: 'Meilleure note',
      name: 'ratingDesc',
      by: [{ field: 'rating', direction: 'desc' }],
    },
  ],
})
