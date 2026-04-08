import { defineField, defineType } from 'sanity'
import { DocumentTextIcon } from '@sanity/icons'

export const orderSchema = defineType({
  name: 'order',
  title: 'Commande',
  type: 'document',
  icon: DocumentTextIcon,
  readOnly: true, // orders are created from frontend only

  fields: [
    defineField({
      name: 'orderNumber',
      title: 'Numéro de commande',
      type: 'string',
      validation: Rule => Rule.required(),
    }),

    defineField({
      name: 'status',
      title: 'Statut',
      type: 'string',
      options: {
        list: [
          { title: '⏳ En attente', value: 'pending' },
          { title: '✅ Confirmée', value: 'confirmed' },
          { title: '📦 En préparation', value: 'processing' },
          { title: '🚚 Expédiée', value: 'shipped' },
          { title: '🎉 Livrée', value: 'delivered' },
          { title: '❌ Annulée', value: 'cancelled' },
          { title: '↩️ Retournée', value: 'returned' },
        ],
        layout: 'radio',
      },
      initialValue: 'pending',
    }),

    // ─── CUSTOMER ──────────────────────────────────────────────
    defineField({
      name: 'customer',
      title: 'Informations client',
      type: 'object',
      fields: [
        defineField({ name: 'firstName', title: 'Prénom', type: 'string' }),
        defineField({ name: 'lastName', title: 'Nom', type: 'string' }),
        defineField({ name: 'phone', title: 'Téléphone', type: 'string' }),
        defineField({ name: 'email', title: 'Email', type: 'string' }),
      ],
    }),

    // ─── SHIPPING ADDRESS ──────────────────────────────────────
    defineField({
      name: 'shippingAddress',
      title: 'Adresse de livraison',
      type: 'object',
      fields: [
        defineField({ name: 'wilaya', title: 'Wilaya', type: 'string' }),
        defineField({ name: 'commune', title: 'Commune', type: 'string' }),
        defineField({ name: 'address', title: 'Adresse complète', type: 'text', rows: 2 }),
        defineField({ name: 'notes', title: 'Notes de livraison', type: 'text', rows: 2 }),
      ],
    }),

    // ─── ITEMS ─────────────────────────────────────────────────
    defineField({
      name: 'items',
      title: 'Articles commandés',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'orderItem',
          fields: [
            {
              name: 'product',
              title: 'Produit',
              type: 'reference',
              to: [{ type: 'product' }],
            },
            { name: 'productName', title: 'Nom (snapshot)', type: 'string' },
            { name: 'price', title: 'Prix unitaire (DA)', type: 'number' },
            { name: 'quantity', title: 'Quantité', type: 'number' },
            { name: 'color', title: 'Couleur', type: 'string' },
            { name: 'size', title: 'Pointure', type: 'string' },
          ],
          preview: {
            select: {
              title: 'productName',
              subtitle: 'quantity',
              price: 'price',
            },
            prepare({ title, subtitle, price }) {
              return {
                title,
                subtitle: `×${subtitle} — ${(price * subtitle).toLocaleString('fr-DZ')} DA`,
              }
            },
          },
        },
      ],
    }),

    // ─── TOTALS ────────────────────────────────────────────────
    defineField({
      name: 'subtotal',
      title: 'Sous-total (DA)',
      type: 'number',
    }),

    defineField({
      name: 'deliveryFee',
      title: 'Frais de livraison (DA)',
      type: 'number',
      initialValue: 500,
    }),

    defineField({
      name: 'total',
      title: 'Total (DA)',
      type: 'number',
    }),

    defineField({
      name: 'paymentMethod',
      title: 'Mode de paiement',
      type: 'string',
      options: {
        list: [
          { title: 'Paiement à la livraison', value: 'cod' },
          { title: 'Virement bancaire', value: 'bank_transfer' },
          { title: 'CCP', value: 'ccp' },
        ],
      },
      initialValue: 'cod',
    }),

    defineField({
      name: 'notes',
      title: 'Notes internes',
      type: 'text',
      rows: 3,
    }),

    defineField({
      name: 'createdAt',
      title: 'Date de commande',
      type: 'datetime',
    }),
  ],

  preview: {
    select: {
      title: 'orderNumber',
      firstName: 'customer.firstName',
      lastName: 'customer.lastName',
      status: 'status',
      total: 'total',
    },
    prepare({ title, firstName, lastName, status, total }) {
      const statusMap: Record<string, string> = {
        pending: '⏳', confirmed: '✅', processing: '📦',
        shipped: '🚚', delivered: '🎉', cancelled: '❌', returned: '↩️',
      }
      return {
        title: `${statusMap[status] || ''} ${title}`,
        subtitle: `${firstName} ${lastName} — ${total?.toLocaleString('fr-DZ')} DA`,
      }
    },
  },

  orderings: [
    {
      title: 'Plus récentes',
      name: 'createdAtDesc',
      by: [{ field: 'createdAt', direction: 'desc' }],
    },
    {
      title: 'Statut',
      name: 'statusAsc',
      by: [{ field: 'status', direction: 'asc' }],
    },
  ],
})
