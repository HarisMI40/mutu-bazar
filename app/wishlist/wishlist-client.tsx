"use client"

import { useWishlist } from "@/lib/wishlist"
import ProductCard from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Trash2, Heart } from "lucide-react"
import Link from "next/link"
import SiteHeader from "@/components/site-header"
import { useDocumentTitle } from "@/lib/use-document-title"
import type { ProductWithStand } from "@/lib/types"

interface WishlistClientProps {
  initialProducts: ProductWithStand[]
}

export default function WishlistClient({ initialProducts }: WishlistClientProps) {
  const { wishlistItems, clearWishlist, isLoaded } = useWishlist()

  useDocumentTitle(`My Wishlist${isLoaded ? ` (${wishlistItems.length})` : ''}`)

  if (!isLoaded) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-96 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const wishlistProducts = initialProducts.filter(product =>
    wishlistItems.some(item => item.productId === product.id)
  )

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Heart className="h-8 w-8 text-red-500" />
              <div>
                <h1 className="text-3xl font-bold">My Wishlist</h1>
                <p className="text-muted-foreground">
                  {wishlistProducts.length} produk yang Anda sukai
                </p>
              </div>
            </div>

            {wishlistProducts.length > 0 && (
              <Button
                variant="outline"
                onClick={clearWishlist}
                className="text-red-600 border-red-200 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear All
              </Button>
            )}
          </div>

          {wishlistProducts.length === 0 ? (
            <div className="text-center py-16">
              <Heart className="h-16 w-16 mx-auto text-gray-300 mb-4" />
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                Wishlist Anda kosong
              </h2>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Mulai menambahkan produk favorit Anda dengan mengklik ikon hati pada produk yang Anda sukai.
              </p>
              <Link href="/">
                <Button>
                  Jelajahi Produk
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {wishlistProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  )
}
