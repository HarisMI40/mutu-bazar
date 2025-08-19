import { Metadata } from "next"
import StandCard from "@/components/stand-card"
import { getAllStands, getProductsByStand } from "@/lib/data"
import Navigation from "../_component/navigation"
import Header from "../_component/header"
import { Input } from "@/components/ui/input"
import MainSection from "../_component/mainSection"
import HeroStand from "../_component/heroStand"

export const metadata: Metadata = {
  title: "All Stands",
  description: "Explore all food stands from 12th-grade classes. Discover what each stand offers and find your favorite snacks.",
  keywords: ["food stands", "12th grade", "classes", "snacks", "school marketplace"],
  openGraph: {
    title: "All Stands | Mutu Bazar",
    description: "Explore all food stands from 12th-grade classes. Discover what each stand offers and find your favorite snacks.",
  },
}

export default async function StandsIndexPage() {
  const stands = await getAllStands()
  
  // Hitung product count untuk setiap stand
  const standsWithProductCount = await Promise.all(
    stands.map(async (stand) => {
      const products = await getProductsByStand(stand.id)
      return {
        stand,
        productCount: products.length
      }
    })
  )
  
  return (
    <div className="min-h-screen relative">
      <Header>
        <div className='px-2 block lg:hidden'>
          <Input className='bg-white' placeholder="Cari Produk" />
        </div>
        <HeroStand />
      </Header>


      <MainSection>
        <div className="flex items-end justify-between gap-2">
          <div>
            <h1 className="text:lg lg:text-2xl font-semibold">All Stands</h1>
            <p className="text-sm text-muted-foreground"></p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {standsWithProductCount.map(({ stand, productCount }) => (
            <StandCard key={stand.id} stand={stand} productCount={productCount} />
          ))}
        </div>
      </MainSection>

      <div className="flex justify-center items-center shadow-2xl fixed z-50 bottom-0 bg-white w-full py-2 lg:hidden" style={{boxShadow:"1px 0px 20px 0px rgba(0,0,0,0.30)", WebkitBoxShadow:"1px 0px 20px 0px rgba(0,0,0,0.30)", MozBoxShadow:"1px 0px 20px 0px rgba(0,0,0,0.30)"}}>
        <Navigation className="text-muted-foreground mx-auto lg:hidden my-0 mb-2" />
      </div>
    </div>
  )
}
