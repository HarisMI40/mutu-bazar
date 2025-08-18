"use client"

import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency } from "@/lib/format"
import type { BundleProductWithProducts } from "@/lib/types"
import { ShoppingCart, Package, Sparkles, ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"

interface BundleCardProps {
  bundle: BundleProductWithProducts
}

export default function BundleCard({ bundle }: BundleCardProps) {
  const [showDetails, setShowDetails] = useState(false)
  const savings = bundle.originalPrice - bundle.discountedPrice
  const discountPercentage = Math.round((savings / bundle.originalPrice) * 100)

  return (
    <Card 
      className="group relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-2 hover:border-primary/20"
    >
      
      {/* Badge */}
      {bundle.badge && (
        <div className="absolute top-3 right-3 z-10">
          <Badge variant="outline" className="bg-gradient-to-r from-emerald-700 to-emerald-400 text-white shadow-sm">
            <Sparkles className="h-3 w-3 mr-1" />
            {bundle.badge}
          </Badge>
        </div>
      )}

      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 group-hover:from-primary/20 group-hover:to-secondary/20 transition-colors duration-300">
            <Package className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors duration-300">
              {bundle.name}
            </CardTitle>
            <CardDescription className="mt-1 text-sm leading-relaxed">
              {bundle.description}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Minimalist Preview - Always Visible */}
        <div className="space-y-3">
          {/* Bundle Image or Product Preview */}
          <div className="relative">
            {bundle.image ? (
              <div className="relative w-full h-32 rounded-lg overflow-hidden bg-gray-100">
                <Image
                  src={`/image/products/${bundle.image}`}
                  alt={bundle.name}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex gap-1 h-20">
                {bundle.products.slice(0, 3).map((product, index) => (
                  <div
                    key={product.id}
                    className="relative flex-1 rounded-lg overflow-hidden bg-gray-100"
                  >
                    {product.image ? (
                      <Image
                        src={`/image/products/${product.image}`}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                        <Package className="h-6 w-6 text-gray-500" />
                      </div>
                    )}
                    {index === 2 && bundle.products.length > 3 && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">
                          +{bundle.products.length - 3}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Basic Info */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Package className="h-4 w-4" />
              <span>{bundle.products.length} produk</span>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-200">
              Hemat {discountPercentage}%
            </Badge>
          </div>

          {/* Pricing - Simplified */}
          <div className="text-center space-y-1">
            <div className="text-sm text-muted-foreground line-through">
              {formatCurrency(bundle.originalPrice)}
            </div>
            <div className="text-xl font-bold text-primary">
              {formatCurrency(bundle.discountedPrice)}
            </div>
          </div>
        </div>

        {/* Detailed View - Collapsible */}
        {showDetails && (
          <div className="space-y-4 border-t pt-4 animate-in slide-in-from-top-2 duration-300">
            {/* Product List */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Package className="h-4 w-4" />
                Detail paket:
              </div>
              
              <div className="space-y-2">
                {bundle.products.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors duration-200"
                  >
                    {product.image ? (
                      <div className="relative w-10 h-10 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
                        <Image
                          src={`/image/products/${product.image}`}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-md bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center flex-shrink-0">
                        <Package className="h-5 w-5 text-gray-500" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{product.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{product.description}</div>
                    </div>
                    <div className="text-sm font-medium text-muted-foreground">
                      {formatCurrency(product.price)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Pricing */}
            <div className="space-y-2 bg-muted/30 p-3 rounded-lg">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Total harga normal:</span>
                <span className="line-through text-muted-foreground">
                  {formatCurrency(bundle.originalPrice)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-primary">Harga paket:</span>
                <span className="font-bold text-primary">
                  {formatCurrency(bundle.discountedPrice)}
                </span>
              </div>
              <div className="border-t pt-2">
                <div className="text-center">
                  <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-200">
                    Anda hemat {formatCurrency(savings)} ({discountPercentage}%)
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Toggle Details Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowDetails(!showDetails)}
          className="w-full text-muted-foreground hover:text-primary"
        >
          {showDetails ? (
            <>
              <ChevronUp className="h-4 w-4 mr-2" />
              Sembunyikan detail
            </>
          ) : (
            <>
              <ChevronDown className="h-4 w-4 mr-2" />
              Lihat detail paket
            </>
          )}
        </Button>
      </CardContent>

      <CardFooter className="pt-4">
        <Button 
          className="w-full group-hover:shadow-lg transition-all duration-300" 
          size="lg"
        >
          <ShoppingCart className={`h-4 w-4 mr-2 transition-transform duration-300`} />
          Tambah ke Keranjang
        </Button>
      </CardFooter>
    </Card>
  )
}
