import { defineField, defineType } from 'sanity'
import { ImageIcon } from '@sanity/icons'

export const bannerSchema = defineType({
  name: 'banner',
  title: 'Bannière Hero (Slider)',
  type: 'document',
  icon: ImageIcon,

  fields: [
    defineField({
      name: 'slides',
      title: 'Slides du Banner',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'slide',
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
              type: 'text',
              rows: 2,
            }),
            defineField({
              name: 'image',
              title: 'Image de fond (Desktop)',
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
              title: 'Image de fond (Mobile)',
              type: 'image',
              options: { hotspot: true },
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Texte alternatif',
                  type: 'string',
                }),
              ],
              description: 'Image optimisée pour mobile (optionnel)',
            }),
            defineField({
              name: 'ctaLabel',
              title: 'Texte du bouton',
              type: 'string',
              initialValue: 'Découvrir',
            }),
            defineField({
              name: 'ctaLink',
              title: 'Lien du bouton',
              type: 'string',
              initialValue: '/produits',
            }),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'subtitle',
              media: 'image',
            },
            prepare({ title, subtitle, media }) {
              return {
                title,
                subtitle,
                media,
              }
            },
          },
        },
      ],
      validation: Rule => Rule.min(1).required(),
    }),

    defineField({
      name: 'autoPlay',
      title: 'Défilement automatique',
      type: 'boolean',
      initialValue: true,
      description: 'Activer le défilement automatique des slides',
    }),

    defineField({
      name: 'interval',
      title: 'Intervalle de défilement (secondes)',
      type: 'number',
      initialValue: 5,
      description: 'Durée d\'affichage de chaque slide en secondes',
      hidden: ({ parent }) => !parent?.autoPlay,
    }),

    defineField({
      name: 'isActive',
      title: 'Actif',
      type: 'boolean',
      initialValue: true,
    }),
  ],

  preview: {
    select: {
      slides: 'slides',
      isActive: 'isActive',
    },
    prepare({ slides, isActive }) {
      return {
        title: `Hero Slider (${slides?.length || 0} slides)`,
        subtitle: `${isActive ? '🟢' : '🔴'} ${slides?.length || 0} slide(s)`,
      }
    },
  },
})
