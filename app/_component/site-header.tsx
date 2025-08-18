"use client"

import Link from "next/link"
import { GraduationCap, Store, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"
import { useWishlist } from "@/lib/wishlist"
import { cn } from "@/lib/utils"
import Navigation from "./navigation"

export default function SiteHeader() {
  const pathname = usePathname()
  const { getWishlistCount, isLoaded } = useWishlist()
  const wishlistCount = getWishlistCount()


  return (
    <header className="relative z-50 bg-emerald-600 lg:bg-transparent">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <GraduationCap className="h-5 w-5 text-white lg:text-emerald-600" />
          <span className="tracking-tight text-white lg:text-emerald-600">Mutu Bazar</span>
        </Link>
        <Navigation className="hidden" />
        <div className="ml-auto flex items-center gap-2">
          {/* Wishlist Button */}
          <Link href="/wishlist">
            <Button variant="ghost" className="relative h-8 w-8 p-0">
              <Heart className={cn(
                "h-4 w-4",
                pathname === "/wishlist" ? "fill-red-500 text-red-500" : "text-white lg:text-muted-foreground"
              )} />
              {isLoaded && wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-[10px] font-bold text-white flex items-center justify-center">
                  {wishlistCount > 9 ? "9+" : wishlistCount}
                </span>
              )}
            </Button>
          </Link>

          <Store className="h-4 w-4 text-white lg:text-muted-foreground" />
          <span className="text-xs text-muted-foreground hidden sm:inline">Support By <Link href="https://github.com/RPL-DEV-GEN-9" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-500">RPL Gen Dev 9</Link></span>
        </div>
      </div>
    </header>
  )
}
