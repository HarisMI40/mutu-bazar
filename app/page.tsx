import ProductCard from "@/components/product-card"
import { getAllProducts, getUniqueCategories } from "@/lib/database"
import { adaptProductWithStand } from "@/lib/adapters"
import { ProductWithStand } from "@/lib/types"
import Hero from "./_component/hero"
import Navigation from "./_component/navigation"
import Header from "./_component/header"
import MainSection from "./_component/mainSection"
import { PromoPopup } from "@/components/promo-popup"
import HomeClient from "./_component/HomeClient"

export default async function HomePage() {
  // Ambil data dari database
  const dbProducts = await getAllProducts()
  const categories = await getUniqueCategories()
  
  // Adaptasi data untuk tampilan - cast the result properly
  const products = dbProducts.map((p: any) => adaptProductWithStand(p)) as ProductWithStand[]

  return (
    <div className="min-h-screen relative">
      <Header>
        <Hero />
      </Header>
      <MainSection>
        <HomeClient products={products} categories={categories} />
      </MainSection>
      <div className="flex justify-center items-center shadow-2xl fixed z-50 bottom-0 bg-white w-full py-2 lg:hidden" style={{ boxShadow: "1px 0px 20px 0px rgba(0,0,0,0.30)", WebkitBoxShadow: "1px 0px 20px 0px rgba(0,0,0,0.30)", MozBoxShadow: "1px 0px 20px 0px rgba(0,0,0,0.30)" }}>
        <Navigation className="text-muted-foreground mx-auto lg:hidden my-0 mb-2" />
      </div>
      <PromoPopup />
    </div>
  )
}
