"use client"

import Image from "next/image"
import Link from "next/link"
import { UtensilsCrossed, Store } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import WishlistButton from "@/components/wishlist-button"
import type { ProductWithStand } from "@/lib/types"
import { formatCurrency } from "@/lib/format"

type Props = {
  product?: ProductWithStand
  wishlistVariant?: "default" | "floating" | "sparkle" | "glow" | "minimal"
}

export default function ProductCard({ product, wishlistVariant = "floating" }: Props) {
  const p: ProductWithStand = product ?? {
    id: "sample",
    name: "Sample Snack",
    slug: "sample-snack",
    price: 10000,
    description: "Tasty sample snack description.",
    category: "Sweet",
    image: "/placeholder.svg?height=320&width=480",
    standId: "st-sample",
    tags: ["sample"],
    stand: {
      id: "st-sample",
      name: "Sample Stand",
      slug: "sample-stand",
      className: "12X Demo",
      description: "Sample stand description.",
      bannerImage: "/placeholder.svg?height=360&width=1200",
    },
  }

  return (
    <Card className="group overflow-hidden h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 gap-3 lg:gap-6 rounded-none lg:rounded">
      <CardHeader className="p-0 -mt-7 h-[140px] lg:h-[250px] relative">
        {/* <Link href={`/products/${p.slug}`} className="block bg-amber-300 h-full"> */}
        <Image
          src={p.image ? `/image/products/${p.image}` : "/image/products/default-food.png"}
          alt={`${p.name} image`}
          fill={true}
          className="h-20 lg:h-40 w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
          {/* </Link> */}
        <div className="absolute top-2 right-2 transform transition-transform duration-300 group-hover:scale-110">
          <WishlistButton
            productName={p.name}
            productId={p.id}
            variant={wishlistVariant}
            className="bg-white/90 backdrop-blur-sm shadow-md border border-white/20"
            size="sm"
            showToast={true}
          />
        </div>
      
      </CardHeader>
      <CardContent className="p-0 px-2 lg:p-4">
        <div className="flex flex-col lg:flex-row items-start lg:justify-between gap-3">
          <div>
            <CardTitle className="text-muted-foreground lg:text-black leading-tight">
              <Link href={`/products/${p.slug}`} className="hover:underline transition-colors duration-200 hover:text-emerald-600 text-sm lg:text-base">
                {p.name}
              </Link>
            </CardTitle>
            <div className="hidden mt-1 text-sm text-muted-foreground lg:flex items-center gap-1">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              <span>{p.category}</span>
            </div>
          </div>
          <div className="text-emerald-700 font-semibold text-xs lg:text-base">{formatCurrency(p.price, "id-ID", "IDR")}</div>
        </div>
        <div className="mt-2 hidden lg:block line-clamp-2 text-sm text-muted-foreground">{p.description}</div>
      </CardContent>
      
      <CardFooter className="flex flex-col lg:flex-row gap-2 lg:gap-0 items-start lg:items-center justify-between pl-2 lg:p-4 pt-0">
        <Link href={`/stands/${p.stand.slug}`} className="inline-flex items-center gap-1 text-sm hover:underline transition-colors duration-200 hover:text-emerald-600">
          <Store className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs lg:text-base text-muted-foreground">{p.stand.name}</span>
        </Link>
        <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 border-emerald-200 transition-colors duration-200 hover:bg-emerald-100 text-xs lg:text-base">
          {p.stand.className}
        </Badge>
      </CardFooter>
    </Card>
  )
}
