interface contact {
  wa : string
}

export type Stand = {
  id: string
  name: string
  slug: string
  className: string
  location?: string | null
  description: string
  bannerImage: string
  students?: string | null
  contact?: string | null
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
