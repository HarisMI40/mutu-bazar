"use client"

import Link from "next/link"
import { Store, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"
import { useWishlist } from "@/lib/wishlist"
import { cn } from "@/lib/utils"
import Image from "next/image"

export default function SiteHeader() {
  const pathname = usePathname()
  const { getWishlistCount, isLoaded } = useWishlist()
  const wishlistCount = getWishlistCount()
  
  const nav = [
    { href: "/", label: "Products" },
    { href: "/stands", label: "Stands" },
  ]

  return (
    // <header className="border-b bg-background/95 supports-[backdrop-filter]:bg-background/60 backdrop-blur">
     <header className="relative z-50 bg-emerald-600 lg:bg-transparent">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Image src="/bazar-logo.png" width={30} height={30} alt="logo" className="hidden lg:block" />
          <Image src="/bazar-logo-mobile.png" width={30} height={30} alt="logo" className="block lg:hidden" />
          <span className="tracking-tight text-white lg:text-emerald-600">Mutu Bazar</span>
        </Link>
        <nav className="ml-2 hidden sm:flex items-center gap-1">
          {nav.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href))
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={active ? "default" : "ghost"}
                  className={cn("h-8", active ? "bg-emerald-600 hover:bg-emerald-600 text-white" : "")}
                >
                  {item.label}
                </Button>
              </Link>
            )
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2">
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
