"use client"

import { useMemo, useState } from "react"
import SiteHeader from "@/components/site-header"
import ProductCard from "@/components/product-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { searchProducts, getAllProducts } from "@/lib/data"

export default function HomePage() {
  const [q, setQ] = useState("")
  const all = useMemo(() => getAllProducts(), [])
  const items = useMemo(() => (q.trim() ? searchProducts(q) : all), [q, all])

  const categories = useMemo(() => {
    const set = new Set(all.map((i) => i.category))
    return Array.from(set)
  }, [all])

  const quickFilter = (cat) => {
    setQ(cat)
  }

  return (
    <p>UPPDATTEEEE</p>
  )
}
