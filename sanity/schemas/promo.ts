import { defineField, defineType } from 'sanity'
import { ControlsIcon } from '@sanity/icons'

export const promoSchema = defineType({
  name: 'promo',
  title: 'Code Promo',
  type: 'document',
  icon: ControlsIcon,

  fields: [
    defineField({
      name: 'code',
      title: 'Code promo',
      type: 'string',
      description: 'Ex: SOLDES20 (toujours en majuscules)',
      validation: Rule => Rule.required().uppercase(),
    }),

    defineField({
      name: 'description',
      title: 'Description interne',
      type: 'string',
      description: 'Usage interne uniquement',
    }),

    defineField({
      name: 'discountType',
      title: 'Type de remise',
      type: 'string',
      options: {
        list: [
          { title: 'Pourcentage (%)', value: 'percentage' },
          { title: 'Montant fixe (DA)', value: 'fixed' },
          { title: 'Livraison gratuite', value: 'free_shipping' },
        ],
        layout: 'radio',
      },
      initialValue: 'percentage',
    }),

    defineField({
      name: 'discountValue',
      title: 'Valeur de la remise',
      type: 'number',
      description: 'Ex: 20 pour 20% ou 500 pour 500 DA',
      hidden: ({ document }) => document?.discountType === 'free_shipping',
    }),

    defineField({
      name: 'minOrderAmount',
      title: 'Montant minimum de commande (DA)',
      type: 'number',
      description: 'Laisser vide = pas de minimum',
    }),

    defineField({
      name: 'maxUsage',
      title: 'Nombre d\'utilisations maximum',
      type: 'number',
      description: 'Laisser vide = illimité',
    }),

    defineField({
      name: 'currentUsage',
      title: 'Nombre d\'utilisations actuelles',
      type: 'number',
      initialValue: 0,
      readOnly: true,
    }),

    defineField({
      name: 'isActive',
      title: 'Actif',
      type: 'boolean',
      initialValue: true,
    }),

    defineField({
      name: 'startDate',
      title: 'Date de début',
      type: 'datetime',
    }),

    defineField({
      name: 'endDate',
      title: 'Date d\'expiration',
      type: 'datetime',
    }),

    defineField({
      name: 'applicableCategories',
      title: 'Catégories concernées',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'category' }] }],
      description: 'Laisser vide = s\'applique à toute la boutique',
    }),
  ],

  preview: {
    select: {
      title: 'code',
      discountType: 'discountType',
      discountValue: 'discountValue',
      isActive: 'isActive',
    },
    prepare({ title, discountType, discountValue, isActive }) {
      const typeMap: Record<string, string> = {
        percentage: `${discountValue}% de remise`,
        fixed: `${discountValue?.toLocaleString('fr-DZ')} DA de remise`,
        free_shipping: 'Livraison gratuite',
      }
      return {
        title,
        subtitle: `${typeMap[discountType] || ''} — ${isActive ? '🟢 Actif' : '🔴 Inactif'}`,
      }
    },
  },
})
