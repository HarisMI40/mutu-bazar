import { Metadata } from "next"
import SiteHeader from "@/components/site-header"
import StandCard from "@/components/stand-card"
import { getAllStands, getProductsByStand } from "@/lib/data"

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
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-6">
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
      </main>
    </div>
  )
}
