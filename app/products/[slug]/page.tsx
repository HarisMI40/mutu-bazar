import Image from "next/image"
import Link from "next/link"
import { Metadata } from "next"
import SiteHeader from "@/components/site-header"
import { getProductBySlug, getProductsByStandId } from "@/lib/database"
import { adaptProductWithStand } from "@/lib/adapters"
import { formatCurrency } from "@/lib/format"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import ProductCard from "@/components/product-card"
import { Separator } from "@/components/ui/separator"
import { Store, UtensilsCrossed, ChevronLeft } from "lucide-react"
import { WhatsappMonochromeIcon } from "@/components/icons/WhatsappIcon"

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const dbProduct = await getProductBySlug(slug)

  if (!dbProduct) {
    return {
      title: "Product Not Found",
      description: "The requested product could not be found.",
    }
  }

  const product = adaptProductWithStand(dbProduct as any)

  return {
    title: `${product.name} - ${product.stand.name}`,
    description: `${product.description} Available at ${product.stand.name} (${product.stand.className}) for ${formatCurrency(product.price, "en-US", "IDR")}.`,
    keywords: [product.name, product.category, product.stand.name, product.stand.className, ...(product.tags || [])],
    openGraph: {
      title: `${product.name} | Mutu Bazar`,
      description: `${product.description} Available at ${product.stand.name} for ${formatCurrency(product.price, "en-US", "IDR")}.`,
      images: product.image ? [`/image/products/${product.image}`] : undefined,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | Mutu Bazar`,
      description: `${product.description} Available at ${product.stand.name} for ${formatCurrency(product.price, "en-US", "IDR")}.`,
      images: product.image ? [`/image/products/${product.image}`] : undefined,
    },
  }
}

export default async function ProductDetailPage({ params }: PageProps) {
  const {slug} = await params;
  const dbProduct = await getProductBySlug(slug)

  if (!dbProduct) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <main className="mx-auto max-w-3xl px-4 py-10">
          <p className="text-muted-foreground">Product not found.</p>
          <div className="mt-4">
            <Link href="/">
              <Button variant="outline">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back to products
              </Button>
            </Link>
          </div>
        </main>
      </div>
    )
  }

  const product = adaptProductWithStand(dbProduct as any)
  const dbSiblings = (await getProductsByStandId(product.standId)).filter((p) => p.slug !== product.slug)
  const siblings = dbSiblings.map(p => adaptProductWithStand(p as any))

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="border rounded-lg overflow-hidden">
            <Image
              src={product.image ? `/image/products/${product.image}` : "/image/products/default-food.png"}
              alt={`${product.name} image`}
              width={800}
              height={600}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-4">
            <div>
              <h1 className="text-2xl font-semibold">{product.name}</h1>
              <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <UtensilsCrossed className="h-4 w-4" />
                <span>{product.category}</span>
                {product.tags && product.tags.length > 0 ? (
                  <>
                    <span aria-hidden="true">•</span>
                    <div className="flex flex-wrap gap-1">
                      {product.tags.map((t) => (
                        <Badge key={t} variant="secondary">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </>
                ) : null}
              </div>
            </div>
            <div className="text-3xl font-bold text-emerald-700">{formatCurrency(product.price, "en-US", "IDR")}</div>
            <p className="text-sm leading-6 text-muted-foreground">{product.description}</p>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Store className="h-4 w-4" />
                <div className="text-sm">
                  <div className="font-medium">{product.stand.name}</div>
                  <div className="text-muted-foreground">{product.stand.className}</div>
                </div>
              </div>
              <Link href={`https://wa.me/${product?.stand?.contact}?text=Haloo ka, aku mau ${product.name} nya`} target="_blank">
                <Button className="bg-emerald-600 hover:bg-emerald-600/85 hover:cursor-pointer active:bg-emerald-400"> <WhatsappMonochromeIcon /> Chat Penjual</Button>
              </Link>

            </div>
                <p className="text-xs mt-2 text-emerald-600">
                *Pemesanan COD (Cash on Delivery) dikenakan biaya ongkir sebesar Rp. 1.000.
                </p>
          </div>
        </div>

        {siblings.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-semibold">Produk Lain Dari {product.stand.name}</h2>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {siblings.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
