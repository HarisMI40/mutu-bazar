"use client"

import { useMemo, useState } from "react"
import ProductCard from "@/components/product-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useDocumentTitle } from "@/lib/use-document-title"
import { ProductWithStand } from "@/lib/types"

interface HomeClientProps {
  products: ProductWithStand[]
  categories: string[]
}

export default function HomeClient({ products, categories }: HomeClientProps) {
  const [q, setQ] = useState("")

  const filteredProducts = useMemo(() => {
    if (!q.trim()) return products
    
    const query = q.toLowerCase().trim()
    return products.filter((product) => 
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.stand.name.toLowerCase().includes(query) ||
      product.stand.className.toLowerCase().includes(query) ||
      (product.tags && product.tags.some(tag => tag.toLowerCase().includes(query)))
    )
  }, [products, q])

  useDocumentTitle(q.trim() ? `Search: ${q}` : "Peta Kuliner Bazarmu")

  const quickFilter = (cat: string) => {
    setQ(cat)
  }

  return (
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
          <Button variant="outline" onClick={() => setQ("")} disabled={!q} aria-label="Clear search">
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

      <div className="mt-2 grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            wishlistVariant={"default"}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="text-sm text-muted-foreground mt-4">No products found. Try another search.</p>
      )}
    </section>
  )
}
