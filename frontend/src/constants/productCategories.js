const productCategories = [
  'Women Wear',
  'Hand Embroidery',
  'Men’s Wear',
  'Western Wear',
  'Bridal and Groom',
]

export function getProductCategorySlug(category) {
  return category
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function getProductCategoryFromSlug(slug) {
  return productCategories.find(
    (category) => getProductCategorySlug(category) === slug,
  )
}

export default productCategories
