import connectToDatabase from '../lib/database'
import { StandModel, ProductModel } from '../lib/models'

// Data yang sudah ada
const stands = [
  {
    name: "Picnic & Co.",
    slug: "picnic-and-co",
    className: "12 RPL 1",
    location: "Lapangan Volly",
    description: "Menu menu terbaik didalam bazar kami!",
    bannerImage: "/image/products/stand-verly.jpg",
    students: ["Verlyza", "Aditya", "Divana", "Jesika","Razy","Vhika"],
  },
  {
    name: "Whimsy Store",
    slug: "whimsy-store",
    className: "12 RPL 2",
    location: "Lapangan Volly",
    description: "Savory favorites and refreshing drinks from 12B Social. Come support our class projects!",
    bannerImage: "/image/products/stand-kiya.jpg",
    students: ["Azkiya", "Anisa", "Chika","Fachri","Najla","Halimah"],
  },
]

const products = [
  {
    name: "Potato balls",
    slug: "potato-balls",
    price: 7000,
    description: "Renyah di luar, lembut di dalam, disajikan dengan saus keju creamy yang gurih.",
    category: "Cemilan",
    image: "Produk1.jpeg",
    standSlug: "whimsy-store",
    tags: ["Gurih"],
  },
  {
    name: "Bunny pudding",
    slug: "bunny-pudding",
    price: 4000,
    description: "pudding lembut dengan topping pudding berbentuk kelinci lucu, disiram fla manis yang creamy.",
    category: "Cemilan manis",
    image: "produk2.jpeg",
    standSlug: "whimsy-store",
    tags: ["Manis","Kenyal"],
  },
  {
    name: "Es lumut",
    slug: "es-lumut",
    price: 6000,
    description: "es lumut segar dengan tekstur jelly yang ykenyal dan rasa manis menyegarkan.",
    category: "Minuman",
    image: "produk3.jpg",
    standSlug: "whimsy-store",
    tags: ["Manis","Kenyal"],
  },
  {
    name: "Keripik kaca",
    slug: "keripik-kaca",
    price: 2000,
    description: "kripik kaca tipis, renyah, dengan bumbu pedas gurih yang nagih.",
    category: "Cemilan",
    image: "produk4.jpeg",
    standSlug: "whimsy-store",
    tags: ["Pedes","Gurih"],
  },
  {
    name: "Basreng",
    slug: "basreng",
    price: 2000,
    description: "kripik kaca tipis, renyah, dengan bumbu pedas gurih yang nagih.",
    category: "Cemilan",
    image: "produk5.jpeg",
    standSlug: "whimsy-store",
    tags: ["Pedas","Gurih"]
  },
  {
    name: "Salad Jelly",
    slug: "salad-jelly",
    price: 5000,
    description: "Jelly dengan variasi warna indah ditambah campuran vla dan yogurt bisa bikin mood kamu naik!",
    category: "Cemilan",
    image: "saladjelly.jpg",
    standSlug: "picnic-and-co",
    tags: ["Manis","Lembut"]
  },
  {
    name: "Picnic Sandwitch",
    slug: "picnic-sandwitch",
    price: 8000,
    description: "Sandwich isian telur, selada, timun, dan saus mentai ala piknik bikin nagih!",
    category: "Cemilan",
    image: "picnicsandwitch.jpg",
    standSlug: "picnic-and-co",
    tags: ["Gurih"]
  },
  {
    name: "Mochi Bites",
    slug: "mochi-bites",
    price: 8000,
    description: "Mochi mini dilengkapi dengan saus cokelat serta crumble bisa dinikmati sendiri atau bersama teman!",
    category: "Cemilan Manis",
    image: "mochibites.jpg",
    standSlug: "picnic-and-co",
    tags: ["Manis","Kenyal"]
  },
  {
    name: "Makaroni Telur",
    slug: "makaroni-telur",
    price: 7000,
    description: "Makaroni telur jajanan yang wajib dibeli kalau lagi pengen yang gurih-gurih!",
    category: "Cemilan",
    image: "makaronitelur.jpg",
    standSlug: "picnic-and-co",
    tags: ["Gurih"]
  },
  {
    name: "Magic Water",
    slug: "magic-water",
    price: 5000,
    description: "Warna dan bentuknya boleh terlihat seperti air putih biasa, tapi, jangan salah! Karena ini minuman ajaib yang berubah rasa kalau diminum :)",
    category: "Minuman",
    image: "magicwater.jpg",
    standSlug: "picnic-and-co",
    tags: ["Manis"]
  },
]

export async function migrateData() {
  try {
    await connectToDatabase()
    
    console.log('Menghapus data lama...')
    await StandModel.deleteMany({})
    await ProductModel.deleteMany({})
    
    console.log('Memasukkan data stands...')
    const createdStands = await StandModel.insertMany(stands)
    
    // Mapping slug ke ID untuk products
    const standSlugToId: Record<string, string> = {}
    createdStands.forEach((stand: any) => {
      standSlugToId[stand.slug] = stand._id.toString()
    })
    
    console.log('Memasukkan data products...')
    const productsWithStandId = products.map((product: any) => ({
      ...product,
      standId: standSlugToId[product.standSlug],
    })).filter((product: any) => product.standId) // Filter out products without valid standId
    
    await ProductModel.insertMany(productsWithStandId)
    
    console.log('Migrasi data selesai!')
    console.log(`${createdStands.length} stands dan ${productsWithStandId.length} products telah dimasukkan ke database.`)
    
  } catch (error) {
    console.error('Error saat migrasi data:', error)
    throw error
  }
}

// Jika file ini dijalankan langsung
if (require.main === module) {
  migrateData()
    .then(() => {
      console.log('Migrasi berhasil!')
      process.exit(0)
    })
    .catch((error) => {
      console.error('Migrasi gagal:', error)
      process.exit(1)
    })
}
