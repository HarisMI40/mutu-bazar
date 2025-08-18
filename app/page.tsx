"use client"

import { useMemo, useState } from "react"
import SiteHeader from "@/components/site-header"
import ProductCard from "@/components/product-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { searchProducts, getAllProducts } from "@/lib/data"
import { useDocumentTitle } from "@/lib/use-document-title"
import Image from "next/image"
import Hero from "./_component/hero"
import Navigation from "./_component/navigation"
import Header from "./_component/header"
import MainSection from "./_component/mainSection"

export default function HomePage() {
  const [q, setQ] = useState("")
  const all = useMemo(() => getAllProducts(), [])
  const items = useMemo(() => (q.trim() ? searchProducts(q) : all), [q, all])

  useDocumentTitle(q.trim() ? `Search: ${q}` : "Discover Snacks")

  const categories = useMemo(() => {
    const set = new Set(all.map((i) => i.category))
    return Array.from(set)
  }, [all])

  const quickFilter = (cat: string) => {
    setQ(cat)
  }

  return (
    <div className="min-h-screen relative">
      <Header>
        <div className='px-2 block lg:hidden'>
          <Input className='bg-white' placeholder="Cari Produk" />
        </div>
        <Hero />
      </Header>
      <MainSection>
        <section className="flex flex-col gap-4">

          <div className="flex flex-wrap items-center gap-2">
            {/* <span className="text-xs text-muted-foreground">Quick filters:</span> */}
            {categories.map((c) => (
              <Badge
                key={c}
                onClick={() => quickFilter(c)}
                className="cursor-pointer transition-all duration-200 hover:scale-102"
                variant={q === c ? "default" : "secondary"}
              >
                {c}
              </Badge>
            ))}
          </div>

          <div className="mt-2 grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                wishlistVariant={"default"}
              />
            ))}
          </div>

          {items.length === 0 && (
            <p className="text-sm text-muted-foreground mt-4">No products found. Try another search.</p>
          )}

        </section>
      </MainSection>
      <div className="flex justify-center items-center shadow-2xl fixed z-50 bottom-0 bg-white w-full py-2 lg:hidden" style={{ boxShadow: "1px 0px 20px 0px rgba(0,0,0,0.30)", WebkitBoxShadow: "1px 0px 20px 0px rgba(0,0,0,0.30)", MozBoxShadow: "1px 0px 20px 0px rgba(0,0,0,0.30)" }}>
        <Navigation className="text-muted-foreground mx-auto lg:hidden my-0 mb-2" />
      </div>
    </div>
  )
}
