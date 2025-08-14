import type { Product, Stand, ProductWithStand } from "./types"

const stands: Stand[] = [
  {
    id: "st-1",
    name: "Snack Station A",
    slug: "snack-station-a",
    className: "12A Science",
    location: "Courtyard, near Library",
    description:
      "A curated selection of sweet and savory snacks handmade by 12A Science. All proceeds support graduation activities.",
    bannerImage: "/placeholder.svg?height=360&width=1200",
    students: ["Alya", "Fikri", "Nadia", "Rama"],
  },
  {
    id: "st-2",
    name: "Taste Buds Corner",
    slug: "taste-buds-corner",
    className: "12B Social",
    location: "Hallway, Block B",
    description: "Savory favorites and refreshing drinks from 12B Social. Come support our class projects!",
    bannerImage: "/placeholder.svg?height=360&width=1200",
    students: ["Dian", "Satria", "Bella"],
  },
  {
    id: "st-3",
    name: "Sweet & Spicy Hub",
    slug: "sweet-and-spicy-hub",
    className: "12C Language",
    location: "Basketball Court entrance",
    description: "From sweet churros to spicy noodles, find your flavor at the 12C Language stand!",
    bannerImage: "/placeholder.svg?height=360&width=1200",
    students: ["Yuna", "Kevin", "Laras"],
  },
]

const products: Product[] = [
  {
    id: "pd-1",
    name: "Vla Pudding",
    slug: "vla-pudding",
    price: 15000,
    description: "Freshly fried churros dusted with cinnamon sugar, served with chocolate dip.",
    category: "Sweet",
    image: "vla-sekar.jpg",
    standId: "st-3",
    tags: ["sweet", "fried", "chocolate"],
  },
  {
    id: "pd-2",
    name: "Sandwich",
    slug: "takoyaki-6-pcs",
    price: 18000,
    description: "Classic Japanese octopus balls topped with takoyaki sauce, mayo, and bonito flakes.",
    category: "Gurih",
    image: "sandwich.jpg",
    standId: "st-1",
    tags: ["gurih"],
  },
  {
    id: "pd-3",
    name: "Iced Thai Tea",
    slug: "iced-thai-tea",
    price: 12000,
    description: "Refreshing Thai tea over ice with creamy milk. Lightly sweet.",
    category: "Drink",
    image: "thai-tea.jpeg",
    standId: "st-2",
    tags: ["drink", "cold", "sweet"],
  },
  {
    id: "pd-4",
    name: "Banana Roll",
    slug: "banana-roll",
    price: 16000,
    description: "A comforting cup of ramen with our signature spicy broth and toppings.",
    category: "Sweet",
    image: "banana-roll.jpg",
    standId: "st-3",
    tags: ["desert", "sweet"],
  },
  {
    id: "pd-5",
    name: "Es Cendol",
    slug: "es-cendol",
    price: 10000,
    description: "Seasonal fruits with yogurt-honey dressing and granola crunch.",
    category: "Drink",
    image: "es-cendol.jpg",
    standId: "st-1",
    tags: ["healthy", "cold", "sweet"],
  },
  {
    id: "pd-6",
    name: "Frappucino",
    slug: "frappucino",
    price: 12000,
    description: "Chewy, fudgy brownie squares baked by our class pastry team.",
    category: "Drink",
    image: "frappucino.jpg",
    standId: "st-2",
    tags: ["sweet"],
  },
]

export function getAllStands(): Stand[] {
  return stands
}

export function getStandBySlug(slug: string): Stand | undefined {
  return stands.find((s) => s.slug === slug)
}

export function getAllProducts(): ProductWithStand[] {
  return products.map((p) => ({ ...p, stand: stands.find((s) => s.id === p.standId)! }))
}

export function getProductBySlug(slug: string): ProductWithStand | undefined {
  const p = products.find((x) => x.slug === slug)
  if (!p) return undefined
  const stand = stands.find((s) => s.id === p.standId)
  if (!stand) return undefined
  return { ...p, stand }
}

export function getProductsByStand(standId: string): Product[] {
  return products.filter((p) => p.standId === standId)
}

export function searchProducts(q: string): ProductWithStand[] {
  const term = q.trim().toLowerCase()
  if (!term) return getAllProducts()
  return getAllProducts().filter((p) => {
    return (
      p.name.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term) ||
      (p.tags ?? []).some((t) => t.toLowerCase().includes(term)) ||
      p.stand.name.toLowerCase().includes(term)
    )
  })
}

export function getProductsByIds(productIds: string[]): ProductWithStand[] {
  return getAllProducts().filter(product => productIds.includes(product.id))
}
