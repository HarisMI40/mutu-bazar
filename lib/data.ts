import type { Product, Stand, ProductWithStand, BundleProduct, BundleProductWithProducts } from "./types"

const stands: Stand[] = [
  {
    id: "st-1",
    name: "Picnic & Co.",
    slug: "picnic-and-co",
    className: "12 RPL 1",
    location: "Lapangan Volly",
    description:
      "Menu menu terbaik didalam bazar kami!",
    bannerImage: "/image/products/stand-verly.jpg",
    students: ["Verlyza", "Aditya", "Divana", "Jesika","Razy","Vhika"],
  },
  {
    id: "st-2",
    name: "Whimsy Store",
    slug: "whimsy-store",
    className: "12 RPL 2",
    location: "Lapangan Volly",
    description: "Savory favorites and refreshing drinks from 12B Social. Come support our class projects!",
    bannerImage: "/image/products/stand-kiya.jpg",
    students: ["Azkiya", "Anisa", "Chika","Fachri","Najla","Halimah"],
  },
]

const bundleProducts: BundleProduct[] = [
  {
    id: "bundle-1",
    name: "(DEMO) Paket Hemat Whimsy",
    description: "Kombinasi sempurna cemilan dan minuman untuk menemani hari-harimu!",
    originalPrice: 18000,
    discountedPrice: 15000,
    productIds: ["pd-1", "pd-2", "pd-3"],
    standId: "st-2",
    badge: "HEMAT 17%"
  },
  {
    id: "bundle-2", 
    name: "(DEMO) Paket Pedas Mantap",
    description: "Untuk kamu yang suka sensasi pedas dan gurih yang nagih!",
    originalPrice: 10000,
    discountedPrice: 8000,
    productIds: ["pd-4", "pd-5"],
    standId: "st-2",
    badge: "HEMAT 20%"
  },
  {
    id: "bundle-3",
    name: "(DEMO) Paket Picnic Lengkap",
    description: "Paket makanan lengkap untuk pengalaman piknik yang tak terlupakan!",
    originalPrice: 26000,
    discountedPrice: 22000,
    productIds: ["pd-6", "pd-7", "pd-8", "pd-10"],
    standId: "st-1",
    badge: "HEMAT 15%"
  },
  {
    id: "bundle-4",
    name: "(DEMO) Paket Gurih Spesial",
    description: "Kombinasi cemilan gurih yang bikin kamu ketagihan!",
    originalPrice: 15000,
    discountedPrice: 13000,
    productIds: ["pd-7", "pd-9"],
    standId: "st-1",
    badge: "HEMAT 13%"
  }
]

const products: Product[] = [
  {
    id: "pd-1",
    name: "Potato balls",
    slug: "potato-balls",
    price: 7000,
    description: "Renyah di luar, lembut di dalam, disajikan dengan saus keju creamy yang gurih.",
    category: "Cemilan",
    image: "Produk1.jpeg",
    standId: "st-2",
    tags: ["Gurih"],
  },
  {
    id: "pd-2",
    name: "Bunny pudding",
    slug: "bunny-pudding",
    price: 4000,
    description: "pudding lembut dengan topping pudding berbentuk kelinci lucu, disiram fla manis yang creamy.",
    category: "Cemilan manis",
    image: "produk2.jpeg",
    standId: "st-2",
    tags: ["Manis","Kenyal"],
  },
  {
    id: "pd-3",
    name: "Es lumut",
    slug: "es-lumut",
    price: 6000,
    description: "es lumut segar dengan tekstur jelly yang ykenyal dan rasa manis menyegarkan.",
    category: "Minuman",
    image: "produk3.jpg",
    standId: "st-2",
    tags: ["Manis","Kenyal"],
  },
  {
    id: "pd-4",
    name: "Keripik kaca",
    slug: "keripik-kaca",
    price: 2000,
    description: "kripik kaca tipis, renyah, dengan bumbu pedas gurih yang nagih.",
    category: "Cemilan",
    image: "produk4.jpeg",
    standId: "st-2",
    tags: ["Pedes","Gurih"],
  },

  {
    id: "pd-5",
    name: "Basreng",
    slug: "basreng",
    price: 2000,
    description: "kripik kaca tipis, renyah, dengan bumbu pedas gurih yang nagih.",
    category: "Cemilan",
    image: "produk5.jpeg",
    standId: "st-2",
    tags: ["Pedas","Gurih"]
  },
  {
    id: "pd-6",
    name: "Salad Jelly",
    slug: "salad-jelly",
    price: 5000,
    description: "Jelly dengan variasi warna indah ditambah campuran vla dan yogurt bisa bikin mood kamu naik!",
    category: "Cemilan",
    image: "saladjelly.jpg",
    standId: "st-1",
    tags: ["Manis","Lembut"]
  },
  {
    id: "pd-7",
    name: "Picnic Sandwitch",
    slug: "picnic-sandwitch",
    price: 8000,
    description: "Sandwich isian telur, selada, timun, dan saus mentai ala piknik bikin nagih!",
    category: "Cemilan",
    image: "picnicsandwitch.jpg",
    standId: "st-1",
    tags: ["Gurih"]
  },
  {
    id: "pd-8",
    name: "Mochi Bites",
    slug: "mochi-bites",
    price: 8000,
    description: "Mochi mini dilengkapi dengan saus cokelat serta crumble bisa dinikmati sendiri atau bersama teman!",
    category: "Cemilan Manis",
    image: "mochibites.jpg",
    standId: "st-1",
    tags: ["Manis","Kenyal"]
  },
  {
    id: "pd-9",
    name: "Makaroni Telur",
    slug: "makaroni-telur",
    price: 7000,
    description: "Makaroni telur jajanan yang wajib dibeli kalau lagi pengen yang gurih-gurih!",
    category: "Cemilan",
    image: "makaronitelur.jpg",
    standId: "st-1",
    tags: ["Gurih"]
  },
  {
    id: "pd-10",
    name: "Magic Water",
    slug: "magic-water",
    price: 5000,
    description: "Warna dan bentuknya boleh terlihat seperti air putih biasa, tapi, jangan salah! Karena ini minuman ajaib yang berubah rasa kalau diminum :)",
    category: "Minuman",
    image: "magicwater.jpg",
    standId: "st-1",
    tags: ["Manis"]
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

export function getBundlesByStand(standId: string): BundleProductWithProducts[] {
  return bundleProducts
    .filter(bundle => bundle.standId === standId)
    .map(bundle => ({
      ...bundle,
      products: products.filter(p => bundle.productIds.includes(p.id)),
      stand: stands.find(s => s.id === standId)!
    }))
}

export function getAllBundles(): BundleProductWithProducts[] {
  return bundleProducts.map(bundle => ({
    ...bundle,
    products: products.filter(p => bundle.productIds.includes(p.id)),
    stand: stands.find(s => s.id === bundle.standId)!
  }))
}
