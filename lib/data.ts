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
    name: "Churros Cinnamon",
    slug: "churros-cinnamon",
    price: 15000,
    description: "Freshly fried churros dusted with cinnamon sugar, served with chocolate dip.",
    category: "Sweet",
    image: "/placeholder.svg?height=320&width=480",
    standId: "st-3",
    tags: ["sweet", "fried", "chocolate"],
  },
  {
    id: "pd-2",
    name: "Takoyaki 6 pcs",
    slug: "takoyaki-6-pcs",
    price: 18000,
    description: "Classic Japanese octopus balls topped with takoyaki sauce, mayo, and bonito flakes.",
    category: "Savory",
    image: "/placeholder.svg?height=320&width=480",
    standId: "st-1",
    tags: ["savory", "japanese"],
  },
  {
    id: "pd-3",
    name: "Iced Thai Tea",
    slug: "iced-thai-tea",
    price: 12000,
    description: "Refreshing Thai tea over ice with creamy milk. Lightly sweet.",
    category: "Drink",
    image: "/placeholder.svg?height=320&width=480",
    standId: "st-2",
    tags: ["drink", "cold"],
  },
  {
    id: "pd-4",
    name: "Spicy Ramen Cup",
    slug: "spicy-ramen-cup",
    price: 16000,
    description: "A comforting cup of ramen with our signature spicy broth and toppings.",
    category: "Savory",
    image: "/placeholder.svg?height=320&width=480",
    standId: "st-3",
    tags: ["spicy", "noodles"],
  },
  {
    id: "pd-5",
    name: "Fruit Salad Cup",
    slug: "fruit-salad-cup",
    price: 10000,
    description: "Seasonal fruits with yogurt-honey dressing and granola crunch.",
    category: "Healthy",
    image: "/placeholder.svg?height=320&width=480",
    standId: "st-1",
    tags: ["healthy", "fresh"],
  },
  {
    id: "pd-6",
    name: "Chocolate Brownie",
    slug: "chocolate-brownie",
    price: 12000,
    description: "Chewy, fudgy brownie squares baked by our class pastry team.",
    category: "Sweet",
    image: "/placeholder.svg?height=320&width=480",
    standId: "st-2",
    tags: ["sweet", "baked"],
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
