import type { product, stand } from '../app/generated/prisma'
import type { Product, Stand, ProductWithStand } from './types'

type ProductWithStandDB = product & { stand: stand }

// Convert database stand to application Stand type
export function adaptStand(dbStand: stand): Stand {
  return {
    id: dbStand.id,
    name: dbStand.name,
    slug: dbStand.slug,
    className: dbStand.className,
    location: dbStand.location,
    description: dbStand.description,
    bannerImage: dbStand.bannerImage,
    students: dbStand.students,
    contact: dbStand.contact,
  }
}

// Convert database product to application Product type
export function adaptProduct(dbProduct: product): Product {
  return {
    id: dbProduct.id,
    name: dbProduct.name,
    slug: dbProduct.slug,
    price: dbProduct.price,
    description: dbProduct.description,
    category: dbProduct.category,
    image: dbProduct.image,
    standId: dbProduct.standId,
    tags: dbProduct.tags ? dbProduct.tags.split(',').map(tag => tag.trim()) : [],
  }
}

// Convert database product with stand to application ProductWithStand type
export function adaptProductWithStand(dbProduct: ProductWithStandDB): ProductWithStand {
  return {
    ...adaptProduct(dbProduct),
    stand: adaptStand(dbProduct.stand),
  }
}
