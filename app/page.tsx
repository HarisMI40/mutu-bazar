import { getAllProducts } from "@/lib/data"
import ClientHomePage from "./_component/ClientHomePage"

export default async function HomePage() {
  const allProducts = await getAllProducts()
  
  return <ClientHomePage initialProducts={allProducts} />
}
