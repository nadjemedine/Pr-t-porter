import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'

import { schemaTypes } from './sanity/schemas'

export default defineConfig({
  name: 'pret-a-porter',
  title: 'Prêt à Porter — Studio',
  projectId: '4wxx48ih',
  dataset: 'production',
  basePath: '/studio',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Prêt à Porter')
          .items([
            S.listItem()
              .title('🛍️ Catalogue')
              .child(
                S.list().title('Catalogue').items([
                  S.documentTypeListItem('product').title('Produits'),
                  S.documentTypeListItem('category').title('Catégories'),
                ])
              ),
            S.divider(),
            S.listItem()
              .title('💳 Commerce')
              .child(
                S.list().title('Commerce').items([
                  S.documentTypeListItem('order').title('Commandes'),
                  S.documentTypeListItem('promo').title('Codes Promo'),
                  S.documentTypeListItem('review').title('Avis clients'),
                ])
              ),
            S.divider(),
            S.listItem()
              .title('📣 Marketing')
              .child(
                S.list().title('Marketing').items([
                  S.documentTypeListItem('banner').title('Bannières Hero'),
                ])
              ),
            S.divider(),
            S.listItem()
              .title('⚙️ Paramètres du site')
              .child(
                S.document()
                  .schemaType('settings')
                  .documentId('siteSettings')
                  .title('Paramètres')
              ),
          ]),
    }),
  ],

  schema: {
    types: schemaTypes,
  },
})
