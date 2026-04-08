import { defineField, defineType } from 'sanity'
import { BasketIcon } from '@sanity/icons'

export const productSchema = defineType({
  name: 'product',
  title: 'Produit',
  type: 'document',
  icon: BasketIcon,

  groups: [
    { name: 'general', title: 'Informations générales', default: true },
    { name: 'media', title: 'Images' },
    { name: 'variants', title: 'Variantes & Stock' },
    { name: 'seo', title: 'SEO' },
  ],

  fields: [
    // ─── GENERAL ───────────────────────────────────────────────
    defineField({
      name: 'name',
      title: 'Nom du produit',
      type: 'string',
      group: 'general',
      validation: Rule => Rule.required().min(3).max(150),
    }),

    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      group: 'general',
      options: { source: 'name', maxLength: 120 },
      validation: Rule => Rule.required(),
    }),

    defineField({
      name: 'sku',
      title: 'Référence (SKU)',
      type: 'string',
      group: 'general',
      description: 'Ex: ESC-JULIA-307',
    }),

    defineField({
      name: 'category',
      title: 'Catégorie',
      type: 'reference',
      to: [{ type: 'category' }],
      group: 'general',
      validation: Rule => Rule.required(),
    }),

    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 5,
      group: 'general',
    }),

    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'general',
      options: {
        layout: 'tags',
      },
    }),

    // ─── PRICING ───────────────────────────────────────────────
    defineField({
      name: 'price',
      title: 'Prix (DA)',
      type: 'number',
      group: 'general',
      validation: Rule => Rule.required().positive(),
    }),

    defineField({
      name: 'comparePrice',
      title: 'Ancien prix / Prix barré (DA)',
      type: 'number',
      group: 'general',
      description: 'Remplir uniquement si le produit est en promotion',
    }),

    // ─── FLAGS ─────────────────────────────────────────────────
    defineField({
      name: 'isNew',
      title: 'Nouveau produit',
      type: 'boolean',
      group: 'general',
      initialValue: false,
    }),

    defineField({
      name: 'isFeatured',
      title: 'Mis en avant (Coup de cœur)',
      type: 'boolean',
      group: 'general',
      initialValue: false,
    }),

    defineField({
      name: 'isActive',
      title: 'Produit actif (visible sur le site)',
      type: 'boolean',
      group: 'general',
      initialValue: true,
    }),

    // ─── MEDIA ─────────────────────────────────────────────────
    defineField({
      name: 'mainImage',
      title: 'Image principale',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texte alternatif',
          type: 'string',
          validation: Rule => Rule.required(),
        }),
      ],
      validation: Rule => Rule.required(),
    }),

    defineField({
      name: 'images',
      title: 'Galerie d\'images',
      type: 'array',
      group: 'media',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              title: 'Texte alternatif',
              type: 'string',
            },
          ],
        },
      ],
    }),

    // ─── VARIANTS & STOCK ──────────────────────────────────────
    defineField({
      name: 'inStock',
      title: 'En stock',
      type: 'boolean',
      group: 'variants',
      initialValue: true,
    }),

    defineField({
      name: 'stockQuantity',
      title: 'Quantité en stock',
      type: 'number',
      group: 'variants',
      hidden: ({ document }) => !document?.inStock,
    }),

    defineField({
      name: 'heelHeight',
      title: 'Hauteur du talon (cm)',
      type: 'number',
      group: 'variants',
      description: 'Ex: 9 pour 9 cm',
    }),

    defineField({
      name: 'colors',
      title: 'Couleurs disponibles',
      type: 'array',
      group: 'variants',
      of: [
        {
          type: 'object',
          name: 'colorOption',
          fields: [
            {
              name: 'label',
              title: 'Nom de la couleur',
              type: 'string',
              description: 'Ex: Noir, Beige, Marron',
            },
            {
              name: 'hex',
              title: 'Code couleur HEX',
              type: 'string',
              description: 'Ex: #111111',
            },
          ],
          preview: {
            select: { title: 'label', subtitle: 'hex' },
          },
        },
      ],
    }),

    defineField({
      name: 'sizes',
      title: 'Pointures disponibles',
      type: 'array',
      group: 'variants',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
      description: 'Ex: 36, 37, 38, 39, 40',
    }),

    // ─── SEO ───────────────────────────────────────────────────
    defineField({
      name: 'seoTitle',
      title: 'Titre SEO',
      type: 'string',
      group: 'seo',
      description: 'Laisser vide pour utiliser le nom du produit',
      validation: Rule => Rule.max(70),
    }),

    defineField({
      name: 'seoDescription',
      title: 'Description SEO',
      type: 'text',
      rows: 3,
      group: 'seo',
      validation: Rule => Rule.max(160),
    }),
  ],

  preview: {
    select: {
      title: 'name',
      subtitle: 'price',
      media: 'mainImage',
      inStock: 'inStock',
      isNew: 'isNew',
    },
    prepare({ title, subtitle, media, inStock, isNew }) {
      const badges = [
        !inStock ? '🔴 Épuisé' : '🟢 En stock',
        isNew ? '✨ Nouveau' : '',
      ].filter(Boolean).join(' · ')

      return {
        title,
        subtitle: `${subtitle ? subtitle.toLocaleString('fr-DZ') + ' DA' : ''} — ${badges}`,
        media,
      }
    },
  },

  orderings: [
    {
      title: 'Plus récents',
      name: 'createdAtDesc',
      by: [{ field: '_createdAt', direction: 'desc' }],
    },
    {
      title: 'Prix croissant',
      name: 'priceAsc',
      by: [{ field: 'price', direction: 'asc' }],
    },
    {
      title: 'Prix décroissant',
      name: 'priceDesc',
      by: [{ field: 'price', direction: 'desc' }],
    },
    {
      title: 'Nom A-Z',
      name: 'nameAsc',
      by: [{ field: 'name', direction: 'asc' }],
    },
  ],
})
