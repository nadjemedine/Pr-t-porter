import { defineField, defineType } from 'sanity'
import { DocumentTextIcon } from '@sanity/icons'

export const pageSchema = defineType({
  name: 'page',
  title: 'Pages d\'information',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titre',
      type: 'string',
      validation: (Rule) => Rule.required(),
      description: 'Le titre de la page (ex: Livraison & Délais)',
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
      description: 'Le lien de la page. Cliquer sur "Generate" pour l\'obtenir automatiquement. Ex: livraison',
    }),
    defineField({
      name: 'content',
      title: 'Contenu',
      type: 'array',
      of: [
        { type: 'block' },
        { type: 'image', options: { hotspot: true } }
      ],
      description: 'Le texte et contenu principal de la page',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'slug.current',
    },
    prepare({ title, subtitle }) {
      return {
        title,
        subtitle: `/${subtitle}`,
        icon: DocumentTextIcon,
      }
    },
  },
})
