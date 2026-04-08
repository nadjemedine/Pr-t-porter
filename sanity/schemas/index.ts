import { categorySchema } from './category'
import { productSchema } from './product'
import { orderSchema } from './order'
import { bannerSchema } from './banner'
import { promoSchema } from './promo'
import { reviewSchema } from './review'
import { settingsSchema } from './settings'
import { pageSchema } from './page'
import { navigationSchema } from './navigation'
import { legalSchema } from './legal'

// All schemas registered with Sanity Studio
export const schemaTypes = [
  // Content
  productSchema,
  categorySchema,
  pageSchema,
  navigationSchema,
  legalSchema,

  // Commerce
  orderSchema,
  promoSchema,

  // Marketing
  bannerSchema,

  // Social proof
  reviewSchema,

  // Config (singleton)
  settingsSchema,
]

// Individual exports for use in sanity.config.ts
export {
  categorySchema,
  productSchema,
  orderSchema,
  bannerSchema,
  promoSchema,
  reviewSchema,
  settingsSchema,
  pageSchema,
  navigationSchema,
  legalSchema,
}
