import type { Product, Stand, ProductWithStand } from "./types"

// Import database hanya di server-side
let connectToDatabase: any
let StandModel: any
let ProductModel: any

if (typeof window === 'undefined') {
  // Server-side only imports
  const dbModule = require("./database")
  const modelsModule = require("./models")
  connectToDatabase = dbModule.default
  StandModel = modelsModule.StandModel
  ProductModel = modelsModule.ProductModel
}

// Cache untuk menyimpan data dalam memory
let cachedStands: Stand[] | null = null
let cachedProducts: Product[] | null = null

// Helper function untuk mengambil stands dari database
async function fetchStands(): Promise<Stand[]> {
  if (cachedStands) {
    return cachedStands
  }
  
  try {
    await connectToDatabase()
    const standsFromDB = await StandModel.find({}).lean()
    cachedStands = standsFromDB.map((stand: any) => ({
      id: stand._id.toString(),
      name: stand.name,
      slug: stand.slug,
      className: stand.className,
      location: stand.location,
      description: stand.description,
      bannerImage: stand.bannerImage,
      students: stand.students,
    }))
    return cachedStands || []
  } catch (error) {
    console.error('Error fetching stands:', error)
    return []
  }
}

// Helper function untuk mengambil products dari database
async function fetchProducts(): Promise<Product[]> {
  if (cachedProducts) {
    return cachedProducts
  }
  
  try {
    await connectToDatabase()
    const productsFromDB = await ProductModel.find({}).lean()
    cachedProducts = productsFromDB.map((product: any) => ({
      id: product._id.toString(),
      name: product.name,
      slug: product.slug,
      price: product.price,
      description: product.description,
      category: product.category,
      image: product.image,
      standId: product.standId,
      tags: product.tags,
    }))
    return cachedProducts || []
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

export async function getAllStands(): Promise<Stand[]> {
  return await fetchStands()
}

export async function getStandBySlug(slug: string): Promise<Stand | undefined> {
  try {
    await connectToDatabase()
    const stand = await StandModel.findOne({ slug }).lean()
    if (!stand) return undefined
    
    return {
      id: stand._id.toString(),
      name: stand.name,
      slug: stand.slug,
      className: stand.className,
      location: stand.location,
      description: stand.description,
      bannerImage: stand.bannerImage,
      students: stand.students,
    }
  } catch (error) {
    console.error('Error fetching stand by slug:', error)
    return undefined
  }
}

export async function getAllProducts(): Promise<ProductWithStand[]> {
  const [products, stands] = await Promise.all([
    fetchProducts(),
    fetchStands()
  ])
  
  return products.map((p) => {
    const stand = stands.find((s) => s.id === p.standId)
    return { ...p, stand: stand! }
  }).filter(p => p.stand) // Filter out products without valid stands
}

export async function getProductBySlug(slug: string): Promise<ProductWithStand | undefined> {
  try {
    await connectToDatabase()
    const product = await ProductModel.findOne({ slug }).lean()
    if (!product) return undefined
    
    const stand = await StandModel.findById(product.standId).lean()
    if (!stand) return undefined
    
    return {
      id: product._id.toString(),
      name: product.name,
      slug: product.slug,
      price: product.price,
      description: product.description,
      category: product.category,
      image: product.image,
      standId: product.standId,
      tags: product.tags,
      stand: {
        id: stand._id.toString(),
        name: stand.name,
        slug: stand.slug,
        className: stand.className,
        location: stand.location,
        description: stand.description,
        bannerImage: stand.bannerImage,
        students: stand.students,
      }
    }
  } catch (error) {
    console.error('Error fetching product by slug:', error)
    return undefined
  }
}

export async function getProductsByStand(standId: string): Promise<Product[]> {
  try {
    await connectToDatabase()
    const products = await ProductModel.find({ standId }).lean()
    
    return products.map((product: any) => ({
      id: product._id.toString(),
      name: product.name,
      slug: product.slug,
      price: product.price,
      description: product.description,
      category: product.category,
      image: product.image,
      standId: product.standId,
      tags: product.tags,
    }))
  } catch (error) {
    console.error('Error fetching products by stand:', error)
    return []
  }
}

export async function searchProducts(q: string): Promise<ProductWithStand[]> {
  const term = q.trim().toLowerCase()
  if (!term) return await getAllProducts()
  
  try {
    await connectToDatabase()
    
    // Pencarian menggunakan text index dan regex
    const products = await ProductModel.find({
      $or: [
        { $text: { $search: term } },
        { name: { $regex: term, $options: 'i' } },
        { description: { $regex: term, $options: 'i' } },
        { category: { $regex: term, $options: 'i' } },
        { tags: { $in: [new RegExp(term, 'i')] } }
      ]
    }).lean()
    
    // Ambil stands yang relevan
    const standIds = [...new Set(products.map((p: any) => p.standId))]
    const stands = await StandModel.find({ _id: { $in: standIds } }).lean()
    
    // Juga cari berdasarkan nama stand
    const standsByName = await StandModel.find({
      name: { $regex: term, $options: 'i' }
    }).lean()
    
    // Tambahkan products dari stands yang ditemukan berdasarkan nama
    const additionalProducts = await ProductModel.find({
      standId: { $in: standsByName.map((s: any) => s._id.toString()) }
    }).lean()
    
    // Gabungkan dan hapus duplikat
    const allProducts = [...products, ...additionalProducts]
    const uniqueProducts = allProducts.filter((product: any, index: number, self: any[]) => 
      index === self.findIndex((p: any) => p._id.toString() === product._id.toString())
    )
    
    // Gabungkan semua stands
    const allStands = [...stands, ...standsByName]
    const uniqueStands = allStands.filter((stand: any, index: number, self: any[]) => 
      index === self.findIndex((s: any) => s._id.toString() === stand._id.toString())
    )
    
    return uniqueProducts.map((product: any) => {
      const stand = uniqueStands.find((s: any) => s._id.toString() === product.standId)
      if (!stand) return null
      
      return {
        id: product._id.toString(),
        name: product.name,
        slug: product.slug,
        price: product.price,
        description: product.description,
        category: product.category,
        image: product.image,
        standId: product.standId,
        tags: product.tags,
        stand: {
          id: stand._id.toString(),
          name: stand.name,
          slug: stand.slug,
          className: stand.className,
          location: stand.location,
          description: stand.description,
          bannerImage: stand.bannerImage,
          students: stand.students,
        }
      }
    }).filter(Boolean) as ProductWithStand[]
    
  } catch (error) {
    console.error('Error searching products:', error)
    return await getAllProducts()
  }
}

export async function getProductsByIds(productIds: string[]): Promise<ProductWithStand[]> {
  try {
    await connectToDatabase()
    const products = await ProductModel.find({ _id: { $in: productIds } }).lean()
    
    const standIds = [...new Set(products.map((p: any) => p.standId))]
    const stands = await StandModel.find({ _id: { $in: standIds } }).lean()
    
    return products.map((product: any) => {
      const stand = stands.find((s: any) => s._id.toString() === product.standId)
      if (!stand) return null
      
      return {
        id: product._id.toString(),
        name: product.name,
        slug: product.slug,
        price: product.price,
        description: product.description,
        category: product.category,
        image: product.image,
        standId: product.standId,
        tags: product.tags,
        stand: {
          id: stand._id.toString(),
          name: stand.name,
          slug: stand.slug,
          className: stand.className,
          location: stand.location,
          description: stand.description,
          bannerImage: stand.bannerImage,
          students: stand.students,
        }
      }
    }).filter(Boolean) as ProductWithStand[]
    
  } catch (error) {
    console.error('Error fetching products by ids:', error)
    return []
  }
}

// Function untuk clear cache (berguna untuk development)
export function clearCache() {
  cachedStands = null
  cachedProducts = null
}
