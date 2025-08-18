export type Stand = {
  id: string
  name: string
  slug: string
  className: string
  location?: string
  description: string
  bannerImage: string
  students?: string[]
}

export type Product = {
  id: string
  name: string
  slug: string
  price: number // in minor units (e.g. cents)
  description: string
  category: string
  image: string
  standId: string
  tags?: string[]
}

export type ProductWithStand = Product & { stand: Stand }

export type WishlistItem = {
  id: string
  productId: string
  addedAt: Date
}

export type BundleProduct = {
  id: string
  name: string
  description: string
  originalPrice: number
  discountedPrice: number
  productIds: string[]
  standId: string
  image?: string
  badge?: string
}

export type BundleProductWithProducts = BundleProduct & {
  products: Product[]
  stand: Stand
}
