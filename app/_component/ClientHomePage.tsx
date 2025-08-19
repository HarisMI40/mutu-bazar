"use client"

import { useMemo, useState } from "react"
import ProductCard from "@/components/product-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useDocumentTitle } from "@/lib/use-document-title"
import Hero from "./hero"
import Navigation from "./navigation"
import Header from "./header"
import MainSection from "./mainSection"
import type { ProductWithStand } from "@/lib/types"

interface ClientHomePageProps {
  initialProducts: ProductWithStand[]
}

export default function ClientHomePage({ initialProducts }: ClientHomePageProps) {
  const [q, setQ] = useState("")
  const [searchResults, setSearchResults] = useState<ProductWithStand[]>([])
  const [isSearching, setIsSearching] = useState(false)

  useDocumentTitle(q.trim() ? `Search: ${q}` : "Peta Kuliner Bazarmu")

  const categories = useMemo(() => {
    const set = new Set(initialProducts.map((i) => i.category))
    return Array.from(set)
  }, [initialProducts])

  // Function untuk melakukan pencarian menggunakan API
  const performSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([])
      setIsSearching(false)
      return
    }

    setIsSearching(true)
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setSearchResults(data.data)
        } else {
          console.error('Search failed:', data.error)
          setSearchResults([])
        }
      } else {
        console.error('Search failed')
        setSearchResults([])
      }
    } catch (error) {
      console.error('Search error:', error)
      setSearchResults([])
    }
    setIsSearching(false)
  }

  // Debounced search
  useMemo(() => {
    const timeoutId = setTimeout(() => {
      performSearch(q)
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [q])

  const items = q.trim() ? searchResults : initialProducts

  const quickFilter = (cat: string) => {
    setQ(cat)
  }

  const clearSearch = () => {
    setQ("")
    setSearchResults([])
    setIsSearching(false)
  }

  return (
    <div className="min-h-screen relative">
      <Header>
        <Hero />
      </Header>
      <MainSection>
        <section className="flex flex-col gap-4">

          <div className="flex flex-col items-start gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-lg lg:text-2xl font-semibold">Peta Kuliner BazarMu</h1>
              <p className="text-xs lg:text-sm text-muted-foreground">
                Temukan Jajanan Incaranmu Sebelum Kehabisan.
              </p>
            </div>
            <div className="flex w-full gap-2 md:w-80">
              <Input
                placeholder="Cari Berdasarkan Nama, kategori atau Stand"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                aria-label="Search products"
              />
              <Button 
                variant="outline" 
                onClick={clearSearch} 
                disabled={!q} 
                aria-label="Clear search"
              >
                Clear
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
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

          {isSearching && (
            <div className="text-sm text-muted-foreground">Searching...</div>
          )}

          <div className="mt-2 grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                wishlistVariant={"default"}
              />
            ))}
          </div>

          {items.length === 0 && !isSearching && (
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
