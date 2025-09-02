import { Metadata } from "next"
import StandCard from "@/components/stand-card"
import { countProductsByStand, getAllStands} from "@/lib/database"
import Navigation from "../_component/navigation"
import Header from "../_component/header"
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
  const stands = await getAllStands();
  const productCounts = await Promise.all(
    stands.map((s) => countProductsByStand(s.id))
  )
  return (
    <div className="min-h-screen relative">
      <Header>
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
          {stands.map((s, idx) => (
            <StandCard key={s.id} stand={s} productCount={productCounts[idx]} />
          ))}
        </div>
      </MainSection>

      <div className="flex justify-center items-center shadow-2xl fixed z-50 bottom-0 bg-white w-full py-2 lg:hidden" style={{boxShadow:"1px 0px 20px 0px rgba(0,0,0,0.30)", WebkitBoxShadow:"1px 0px 20px 0px rgba(0,0,0,0.30)", MozBoxShadow:"1px 0px 20px 0px rgba(0,0,0,0.30)"}}>
        <Navigation className="text-muted-foreground mx-auto lg:hidden my-0 mb-2" />
      </div>
    </div>
  )
}
