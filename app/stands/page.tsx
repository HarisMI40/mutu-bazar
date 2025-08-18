import { Metadata } from "next"
import SiteHeader from "@/components/site-header"
import StandCard from "@/components/stand-card"
import { getAllStands, getProductsByStand } from "@/lib/data"
import Navigation from "../_component/navigation"
import Header from "../_component/header"
import { Input } from "@/components/ui/input"
import MainSection from "../_component/mainSection"

export const metadata: Metadata = {
  title: "All Stands",
  description: "Explore all food stands from 12th-grade classes. Discover what each stand offers and find your favorite snacks.",
  keywords: ["food stands", "12th grade", "classes", "snacks", "school marketplace"],
  openGraph: {
    title: "All Stands | Mutu Bazar",
    description: "Explore all food stands from 12th-grade classes. Discover what each stand offers and find your favorite snacks.",
  },
}

export default function StandsIndexPage() {
  const stands = getAllStands()
  return (
    <div className="min-h-screen relative">
      <Header>
        <div className='px-2 block lg:hidden mb-52'>
          <Input className='bg-white' placeholder="Cari Produk" />
        </div>
      </Header>


      <MainSection>
        <div className="flex items-end justify-between gap-2">
          <div>
            <h1 className="text-2xl font-semibold">All Stands</h1>
            <p className="text-sm text-muted-foreground">Find stands by 12th-grade classes and see what they sell.</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stands.map((s) => (
            <StandCard key={s.id} stand={s} productCount={getProductsByStand(s.id).length} />
          ))}
        </div>
      </MainSection>

      <div className="flex justify-center items-center shadow-2xl fixed z-50 bottom-0 bg-white w-full py-2 lg:hidden" style={{boxShadow:"1px 0px 20px 0px rgba(0,0,0,0.30)", WebkitBoxShadow:"1px 0px 20px 0px rgba(0,0,0,0.30)", MozBoxShadow:"1px 0px 20px 0px rgba(0,0,0,0.30)"}}>
        <Navigation className="text-muted-foreground mx-auto lg:hidden my-0 mb-2" />
      </div>
    </div>
  )
}
