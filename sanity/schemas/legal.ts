import { defineField, defineType } from 'sanity'
import { InfoOutlineIcon } from '@sanity/icons'

export const legalSchema = defineType({
  name: 'legal',
  title: 'Informations Légales & FAQ',
  type: 'document',
  icon: InfoOutlineIcon,
  groups: [
    { name: 'shipping', title: 'Livraison' },
    { name: 'returns', title: 'Retours' },
    { name: 'guide', title: 'Guide des Tailles' },
    { name: 'faq', title: 'FAQ' },
    { name: 'about', title: 'À Propos' },
    { name: 'privacy', title: 'Confidentialité' },
  ],
  fields: [
    defineField({
      name: 'shippingPage',
      title: 'Livraison & Délais',
      type: 'array',
      group: 'shipping',
      of: [{ type: 'block' }, { type: 'image' }],
    }),
    defineField({
      name: 'returnsPage',
      title: 'Retours & Échanges',
      type: 'array',
      group: 'returns',
      of: [{ type: 'block' }, { type: 'image' }],
    }),
    defineField({
      name: 'sizeGuidePage',
      title: 'Guide des Tailles',
      type: 'array',
      group: 'guide',
      of: [{ type: 'block' }, { type: 'image' }],
    }),
    defineField({
      name: 'faqPage',
      title: 'FAQ (Questions Fréquentes)',
      type: 'array',
      group: 'faq',
      of: [{ type: 'block' }, { type: 'image' }],
    }),
    defineField({
      name: 'aboutPage',
      title: 'À Propos de nous',
      type: 'array',
      group: 'about',
      of: [{ type: 'block' }, { type: 'image' }],
    }),
    defineField({
      name: 'privacyPage',
      title: 'Politique de Confidentialité',
      type: 'array',
      group: 'privacy',
      of: [{ type: 'block' }, { type: 'image' }],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Pages d\'information',
      }
    },
  },
})
