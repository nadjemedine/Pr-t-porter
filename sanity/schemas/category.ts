import { defineField, defineType } from 'sanity'
import { TagIcon } from '@sanity/icons'

export const categorySchema = defineType({
  name: 'category',
  title: 'Catégorie',
  type: 'document',
  icon: TagIcon,

  fields: [
    defineField({
      name: 'name',
      title: 'Nom de la catégorie',
      type: 'string',
      validation: Rule => Rule.required().min(2).max(80),
    }),

    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 80,
      },
      validation: Rule => Rule.required(),
    }),

    defineField({
      name: 'image',
      title: 'Image de la catégorie',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texte alternatif',
          type: 'string',
        }),
      ],
    }),

    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),

    defineField({
      name: 'parent',
      title: 'Catégorie parente',
      type: 'reference',
      to: [{ type: 'category' }],
      description: 'Laisser vide si c\'est une catégorie principale',
    }),

    defineField({
      name: 'order',
      title: 'Ordre d\'affichage',
      type: 'number',
      initialValue: 0,
    }),

    defineField({
      name: 'isActive',
      title: 'Catégorie active',
      type: 'boolean',
      initialValue: true,
    }),
  ],

  preview: {
    select: {
      title: 'name',
      media: 'image',
      subtitle: 'description',
    },
  },

  orderings: [
    {
      title: 'Ordre d\'affichage',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
    {
      title: 'Nom A-Z',
      name: 'nameAsc',
      by: [{ field: 'name', direction: 'asc' }],
    },
  ],
})
