"use client"

import Image from "next/image"
import Link from "next/link"
import { UtensilsCrossed, Store } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { ProductWithStand } from "@/lib/types"
import { formatCurrency } from "@/lib/format"

type Props = {
  product?: ProductWithStand
}

export default function ProductCard({ product }: Props) {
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
    <Card className="overflow-hidden h-full">
      <CardHeader className="p-0 -mt-7 h-[250px] relative">
        {/* <Link href={`/products/${p.slug}`} className="block bg-amber-300 h-full"> */}
          <Image
            src={p.image ? `/image/products/${p.image}` : "/placeholder.svg"}
            alt={`${p.name} image`}
            // width={880}
            // height={720}
            fill={true}
            className="h-40 w-full object-cover"
          />
       {/* </Link> */}
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-base leading-tight">
              <Link href={`/products/${p.slug}`} className="hover:underline">
                {p.name}
              </Link>
            </CardTitle>
            <div className="mt-1 text-sm text-muted-foreground flex items-center gap-1">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              <span>{p.category}</span>
            </div>
          </div>
          <div className="text-emerald-700 font-semibold">{formatCurrency(p.price, "id-ID", "IDR")}</div>
        </div>
        <div className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.description}</div>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-4 pt-0">
        <Link href={`/stands/${p.stand.slug}`} className="inline-flex items-center gap-1 text-sm hover:underline">
          <Store className="h-3.5 w-3.5" />
          <span>{p.stand.name}</span>
        </Link>
        <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 border-emerald-200">
          {p.stand.className}
        </Badge>
      </CardFooter>
    </Card>
  )
}
