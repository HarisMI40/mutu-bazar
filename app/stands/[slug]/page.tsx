import Image from "next/image"
import Link from "next/link"
import { Metadata } from "next"
import SiteHeader from "@/components/site-header"
import { getStandBySlug, getProductsByStandId, countProductsByStand } from "@/lib/database"
import { Badge } from "@/components/ui/badge"
import ProductCard from "@/components/product-card"
import { ChevronLeft, Users, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

type PageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const stand = await getStandBySlug(slug)

  if (!stand) {
    return {
      title: "Stand Not Found",
      description: "The requested stand could not be found.",
    }
  }

  const productCount = await countProductsByStand(stand.id)

  return {
    title: `${stand.name} - ${stand.className}`,
    description: `${stand.description} Browse ${productCount} products from ${stand.className} food stand.${stand.location ? ` Located at ${stand.location}.` : ''}`,
    keywords: [stand.name, stand.className, "food stand", "school", ...(stand.students || [])],
    openGraph: {
      title: `${stand.name} | Mutu Bazar`,
      description: `${stand.description} Browse ${productCount} products from ${stand.className} food stand.`,
      images: stand.bannerImage ? [stand.bannerImage] : undefined,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${stand.name} | Mutu Bazar`,
      description: `${stand.description} Browse ${productCount} products from ${stand.className} food stand.`,
      images: stand.bannerImage ? [stand.bannerImage] : undefined,
    },
  }
}

export default async function StandDetailPage({ params }: PageProps) {
  const { slug } = await params
  const stand = await getStandBySlug(slug)

  if (!stand) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <main className="mx-auto max-w-3xl px-4 py-10">
          <p className="text-muted-foreground">Stand not found.</p>
          <div className="mt-4">
            <Link href="/stands">
              <Button variant="outline">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back to stands
              </Button>
            </Link>
          </div>
        </main>
      </div>
    )
  }

  const products = await getProductsByStandId(stand.id)

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="overflow-hidden rounded-lg border">
          <Image
            src={stand.bannerImage || "/placeholder.svg"}
            alt={`${stand.name} banner`}
            width={1200}
            height={360}
            className="h-72 w-full object-cover"
          />
          <div className="p-4 md:p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div>
                <h1 className="text-2xl font-semibold">{stand.name}</h1>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {stand.className}
                  </span>
                  {stand.location ? (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {stand.location}
                    </span>
                  ) : null}
                </div>
              </div>
              <Badge variant="secondary">{products.length} products</Badge>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{stand.description}</p>
            {stand.students && stand.students.length > 0 && (
              <div className="mt-3">
                <span className="text-xs text-muted-foreground">Students:</span>
                <div className="mt-1 flex flex-wrap gap-1">
                 {stand.students
                  .split(",")
                  .map((student) => (
                    <Badge key={student.trim()} variant="outline">
                      {student.trim()}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Promo</h2>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Image src={`/image/promo/bundle1.jpg`} width={600} height={600} alt="hero" className='rounded mx-auto' />
            <Image src={`/image/promo/bundle2.jpg`} width={600} height={600} alt="hero" className='rounded mx-auto' />
          </div>
          {products.length === 0 && (
            <p className="text-sm text-muted-foreground mt-2">No products listed for this stand yet.</p>
          )}
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Products</h2>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard
                key={p.id}
                product={{
                  ...p,
                  stand,
                  tags: Array.isArray(p.tags) ? p.tags : (typeof p.tags === "string" ? p.tags.split(",").map(tag => tag.trim()).filter(Boolean) : []),
                }}
              />
            ))}
          </div>
          {products.length === 0 && (
            <p className="text-sm text-muted-foreground mt-2">No products listed for this stand yet.</p>
          )}
        </section>
      </main>
    </div>
  )
}
