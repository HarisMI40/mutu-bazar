"use client"

import Image from "next/image"
import Link from "next/link"
import { Users, MapPin } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Stand } from "@/lib/types"

type Props = {
  stand?: Stand
  productCount?: number
}

export default function StandCard({ stand, productCount = 0 }: Props) {
  const s: Stand = stand ?? {
    id: "st-sample",
    name: "Sample Stand",
    slug: "sample-stand",
    className: "12X Demo",
    description: "Sample stand showcasing snacks.",
    bannerImage: "/placeholder.svg?height=240&width=800",
    location: "Main Hall",
  }

  const getValidImageUrl = (imageUrl: string) => {
    if (!imageUrl) return "/bazar-logo.png"
    
    try {
      if (imageUrl.startsWith('/') || imageUrl.startsWith('http') || imageUrl.startsWith('https')) {
        return imageUrl
      }
      return "/bazar-logo.png"
    } catch {
      return "/bazar-logo.png"
    }
  }

  return (
    <Card className="overflow-hidden h-full group transition-shadow hover:shadow-lg">
      <CardHeader className="p-0 -mt-7 h-[140px] lg:h-[250px] relative">
        <Link href={`/stands/${s.slug}`} className="block">
          <Image
            src={getValidImageUrl(s.bannerImage)}
            alt={`${s.name} banner`}
            fill={true}
            className="h-20 lg:h-40 w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle className="text-base leading-tight">
          <Link href={`/stands/${s.slug}`} className="hover:underline">
            {s.name}
          </Link>
        </CardTitle>
        <div className="mt-2 text-sm text-muted-foreground line-clamp-2">{s.description}</div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {s.location ? (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {s.location}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {s.className}
          </span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Badge variant="secondary">{productCount} products</Badge>
      </CardFooter>
    </Card>
  )
}
