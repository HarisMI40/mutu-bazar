import WishlistClient from "./wishlist-client"
import { getAllProducts } from "@/lib/data"

export default async function WishlistPage() {
  const allProducts = await getAllProducts()
  
  return <WishlistClient initialProducts={allProducts} />
}
