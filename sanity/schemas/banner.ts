import { defineField, defineType } from 'sanity'
import { ImageIcon } from '@sanity/icons'

export const bannerSchema = defineType({
  name: 'banner',
  title: 'Bannière Hero',
  type: 'document',
  icon: ImageIcon,

  fields: [
    defineField({
      name: 'title',
      title: 'Titre principal',
      type: 'string',
      validation: Rule => Rule.required(),
    }),

    defineField({
      name: 'subtitle',
      title: 'Sous-titre / Accroche',
      type: 'string',
    }),

    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),

    defineField({
      name: 'image',
      title: 'Image de fond',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texte alternatif',
          type: 'string',
        }),
      ],
      validation: Rule => Rule.required(),
    }),

    defineField({
      name: 'imageMobile',
      title: 'Image mobile (optionnel)',
      type: 'image',
      options: { hotspot: true },
    }),

    defineField({
      name: 'ctaLabel',
      title: 'Texte du bouton principal',
      type: 'string',
      description: 'Ex: Découvrir la Collection',
    }),

    defineField({
      name: 'ctaLink',
      title: 'Lien du bouton principal',
      type: 'string',
      description: 'Ex: /nouveautes ou /categorie/escarpins',
    }),

    defineField({
      name: 'ctaSecondaryLabel',
      title: 'Texte du bouton secondaire',
      type: 'string',
    }),

    defineField({
      name: 'ctaSecondaryLink',
      title: 'Lien du bouton secondaire',
      type: 'string',
    }),

    defineField({
      name: 'badge',
      title: 'Badge (ex: Nouvelle Collection)',
      type: 'string',
    }),

    defineField({
      name: 'isActive',
      title: 'Actif',
      type: 'boolean',
      initialValue: true,
    }),

    defineField({
      name: 'order',
      title: 'Ordre d\'affichage',
      type: 'number',
      initialValue: 0,
    }),

    defineField({
      name: 'startDate',
      title: 'Date de début',
      type: 'datetime',
      description: 'Laisser vide pour afficher immédiatement',
    }),

    defineField({
      name: 'endDate',
      title: 'Date de fin',
      type: 'datetime',
      description: 'Laisser vide pour afficher indéfiniment',
    }),
  ],

  preview: {
    select: {
      title: 'title',
      media: 'image',
      isActive: 'isActive',
    },
    prepare({ title, media, isActive }) {
      return {
        title,
        subtitle: isActive ? '🟢 Active' : '🔴 Inactive',
        media,
      }
    },
  },

  orderings: [
    {
      title: 'Ordre d\'affichage',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
})
