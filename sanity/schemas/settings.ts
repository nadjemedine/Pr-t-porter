import { defineField, defineType } from 'sanity'
import { CogIcon } from '@sanity/icons'

export const settingsSchema = defineType({
  name: 'settings',
  title: 'Paramètres du site',
  type: 'document',
  icon: CogIcon,

  groups: [
    { name: 'general', title: 'Général', default: true },
    { name: 'contact', title: 'Contact & Réseaux' },
    { name: 'shipping', title: 'Livraison' },
    { name: 'appearance', title: 'Apparence' },
  ],

  fields: [
    // ─── GENERAL ───────────────────────────────────────────────
    defineField({
      name: 'siteName',
      title: 'Nom du site',
      type: 'string',
      group: 'general',
      initialValue: 'Prêt à Porter',
    }),

    defineField({
      name: 'tagline',
      title: 'Slogan',
      type: 'string',
      group: 'general',
      initialValue: 'Votre Boutique En Ligne',
    }),

    defineField({
      name: 'seoDescription',
      title: 'Description SEO (méta)',
      type: 'text',
      rows: 3,
      group: 'general',
      validation: Rule => Rule.max(160),
    }),

    defineField({
      name: 'logo',
      title: 'Logo du site',
      type: 'image',
      group: 'general',
      options: { hotspot: true },
      description: 'Téléchargez le logo de votre site (PNG, SVG ou JPG avec fond transparent recommandé)',
      fields: [
        {
          name: 'alt',
          title: 'Texte alternatif',
          type: 'string',
          description: 'Description du logo pour l\'accessibilité',
        },
      ],
    }),

    defineField({
      name: 'favicon',
      title: 'Favicon',
      type: 'image',
      group: 'general',
      description: 'Icône du navigateur (format ICO ou PNG, taille recommandée: 32x32 ou 64x64)',
    }),

    defineField({
      name: 'announcementBar',
      title: 'Barre d\'annonce',
      type: 'object',
      group: 'general',
      fields: [
        { name: 'isActive', title: 'Actif', type: 'boolean', initialValue: true },
        {
          name: 'messages',
          title: 'Messages (défilants)',
          type: 'array',
          of: [{ type: 'string' }],
          description: 'Ex: ✦ Livraison rapide partout en Algérie',
        },
      ],
    }),

    // ─── CONTACT ───────────────────────────────────────────────
    defineField({
      name: 'phone',
      title: 'Téléphone / WhatsApp',
      type: 'string',
      group: 'contact',
    }),

    defineField({
      name: 'email',
      title: 'Email de contact',
      type: 'string',
      group: 'contact',
    }),

    defineField({
      name: 'instagram',
      title: 'Lien Instagram',
      type: 'url',
      group: 'contact',
    }),

    defineField({
      name: 'facebook',
      title: 'Lien Facebook',
      type: 'url',
      group: 'contact',
    }),

    defineField({
      name: 'tiktok',
      title: 'Lien TikTok',
      type: 'url',
      group: 'contact',
    }),



    // ─── SHIPPING ──────────────────────────────────────────────
    defineField({
      name: 'defaultDeliveryFee',
      title: 'Frais de livraison par défaut (DA)',
      type: 'number',
      group: 'shipping',
      initialValue: 500,
    }),

    defineField({
      name: 'freeShippingThreshold',
      title: 'Livraison gratuite à partir de (DA)',
      type: 'number',
      group: 'shipping',
      description: 'Laisser vide = pas de livraison gratuite automatique',
    }),

    defineField({
      name: 'deliveryTimeMin',
      title: 'Délai minimum de livraison (jours)',
      type: 'number',
      group: 'shipping',
      initialValue: 2,
    }),

    defineField({
      name: 'deliveryTimeMax',
      title: 'Délai maximum de livraison (jours)',
      type: 'number',
      group: 'shipping',
      initialValue: 5,
    }),

    defineField({
      name: 'wilayas',
      title: 'Wilayas desservies avec tarifs',
      type: 'array',
      group: 'shipping',
      of: [
        {
          type: 'object',
          name: 'wilayaRate',
          fields: [
            { name: 'wilaya', title: 'Wilaya', type: 'string' },
            { name: 'fee', title: 'Frais (DA)', type: 'number' },
          ],
          preview: {
            select: { title: 'wilaya', subtitle: 'fee' },
            prepare({ title, subtitle }) {
              return { title, subtitle: `${subtitle} DA` }
            },
          },
        },
      ],
    }),

    // ─── APPEARANCE ────────────────────────────────────────────
    defineField({
      name: 'primaryColor',
      title: 'Couleur principale',
      type: 'string',
      group: 'appearance',
      description: 'Code HEX ex: #3D2B1F',
      initialValue: '#3D2B1F',
    }),

    defineField({
      name: 'accentColor',
      title: 'Couleur d\'accent (or)',
      type: 'string',
      group: 'appearance',
      initialValue: '#C9A96E',
    }),
  ],

  preview: {
    select: { title: 'siteName', subtitle: 'tagline' },
  },
})
