import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: '4wxx48ih',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
  token: 'sk1fwZoV34AM3lghixsG1OL27p7udqHr4qcwcz1DJDl6UaRIFgtgH71cNL6LljekbUbpM6kASfeqjzW76KYvBv13pnPqWd8IEdcdyFWLPWoErPLNYmGqvkFS4KaJ8BnRUY0SjSAhjrLc1YnOa9w1RPc1PdyMWA93IPs6HWXMoNOCwQby9kBS',
})

const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
  return builder.image(source)
}

// GROQ Queries
export const PRODUCTS_QUERY = `*[_type == "product"] | order(_createdAt desc) {
  _id,
  name,
  slug,
  price,
  comparePrice,
  "images": images[].asset->url,
  mainImage,
  category->{name, slug},
  colors,
  sizes,
  inStock,
  isNew,
  isFeatured,
  description,
  tags
}`

export const PRODUCT_BY_SLUG_QUERY = `*[_type == "product" && slug.current == $slug][0] {
  _id,
  name,
  slug,
  price,
  comparePrice,
  "images": images[].asset->url,
  mainImage,
  category->{name, slug},
  colors,
  sizes,
  inStock,
  isNew,
  isFeatured,
  description,
  tags
}`

export const CATEGORIES_QUERY = `*[_type == "category"] | order(name asc) {
  _id,
  name,
  slug,
  image
}`

export const FEATURED_PRODUCTS_QUERY = `*[_type == "product" && isFeatured == true] | order(_createdAt desc)[0...8] {
  _id,
  name,
  slug,
  price,
  comparePrice,
  mainImage,
  "images": images[].asset->url,
  category->{name, slug},
  colors,
  sizes,
  inStock,
  isNew
}`

export const NEW_PRODUCTS_QUERY = `*[_type == "product" && isNew == true] | order(_createdAt desc)[0...8] {
  _id,
  name,
  slug,
  price,
  comparePrice,
  mainImage,
  "images": images[].asset->url,
  category->{name, slug},
  colors,
  sizes,
  inStock,
  isNew
}`

// ── Additional queries for new schemas ─────────────────────────────────────

export const BANNERS_QUERY = `*[_type == "banner" && isActive == true] | order(order asc) {
  _id,
  title,
  subtitle,
  description,
  image,
  imageMobile,
  ctaLabel,
  ctaLink,
  ctaSecondaryLabel,
  ctaSecondaryLink,
  badge,
  startDate,
  endDate
}`

export const REVIEWS_BY_PRODUCT_QUERY = `*[_type == "review" && product._ref == $productId && isApproved == true] | order(createdAt desc) {
  _id,
  customerName,
  rating,
  comment,
  wilaya,
  verifiedPurchase,
  createdAt
}`

export const SITE_SETTINGS_QUERY = `*[_type == "settings" && _id == "siteSettings"][0] {
  siteName,
  tagline,
  seoDescription,
  logo,
  announcementBar,
  phone,
  email,
  instagram,
  facebook,
  tiktok,
  stores,
  defaultDeliveryFee,
  freeShippingThreshold,
  deliveryTimeMin,
  deliveryTimeMax,
  wilayas
}`

export const PROMO_BY_CODE_QUERY = `*[_type == "promo" && code == $code && isActive == true][0] {
  _id,
  code,
  discountType,
  discountValue,
  minOrderAmount,
  maxUsage,
  currentUsage,
  startDate,
  endDate,
  applicableCategories[]->{ _id, name, slug }
}`

export const PAGE_BY_SLUG_QUERY = `*[_type == "page" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  content
}`

export const NAVIGATION_BY_SLUG_QUERY = `*[_type == "navigation" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  items[]{
    label,
    href,
    children[]{
      label,
      href
    }
  }
}`

export const LEGAL_SETTINGS_QUERY = `*[_type == "legal" && _id == "legalSettings"][0]`
