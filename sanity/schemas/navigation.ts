import { defineField, defineType } from 'sanity'
import { MenuIcon } from '@sanity/icons'

export const navigationSchema = defineType({
  name: 'navigation',
  title: 'Menus & Navigation',
  type: 'document',
  icon: MenuIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titre du Menu',
      type: 'string',
      description: 'Ex: Menu Principal, Menu Footer Information',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Identifiant (Slug)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      description: 'Utilisé pour récupérer le menu dans le code (ex: menu-principal, menu-footer-info)',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'items',
      title: 'Liens de Navigation',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'navItem',
          title: 'Lien',
          fields: [
            {
              name: 'label',
              title: 'Texte du lien',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'href',
              title: 'URL',
              type: 'string',
              description: 'Ex: /nouveautes, /categorie/robes, /livraison',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'children',
              title: 'Sous-menus (Optionnel)',
              type: 'array',
              description: 'Sous-liens qui s\'afficheront sous forme de menu déroulant.',
              of: [
                {
                  type: 'object',
                  name: 'childItem',
                  title: 'Sous-lien',
                  fields: [
                    { name: 'label', title: 'Texte du lien', type: 'string', validation: (Rule) => Rule.required() },
                    { name: 'href', title: 'URL', type: 'string', validation: (Rule) => Rule.required() },
                  ]
                }
              ]
            }
          ]
        }
      ]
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
        subtitle: `ID: ${subtitle}`,
        icon: MenuIcon,
      }
    },
  },
})
