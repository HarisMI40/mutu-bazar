import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { createProduct, CreateProductData } from "@/lib/database"
import { generateSlug, generateUniqueSlug } from "@/lib/slug"
import { getUserWithStand } from "@/lib/user"
import prisma from "@/lib/prisma"

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get user with stand to verify ownership
    const user = await getUserWithStand(session.user.email)
    if (!user?.stand) {
      return NextResponse.json({ error: "User does not have a stand" }, { status: 400 })
    }

    const body = await request.json()
    const { name, price, description, category, image, tags } = body

    // Validate required fields
    if (!name || !price || !description || !category || !image) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate price is a positive number
    const numPrice = parseInt(price)
    if (isNaN(numPrice) || numPrice <= 0) {
      return NextResponse.json({ error: "Price must be a positive number" }, { status: 400 })
    }

    // Generate slug from name
    const baseSlug = generateSlug(name)
    
    // Get existing product slugs to ensure uniqueness
    const existingProducts = await prisma.product.findMany({
      where: {
        slug: {
          startsWith: baseSlug
        }
      },
      select: { slug: true }
    })
    
    const existingSlugs = existingProducts.map(p => p.slug)
    const slug = generateUniqueSlug(baseSlug, existingSlugs)

    const productData: CreateProductData = {
      name,
      slug,
      price: numPrice,
      description,
      category,
      image,
      standId: user.stand.id,
      tags: tags || ""
    }

    const product = await createProduct(productData)

    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    console.error("Error creating product:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get user with stand
    const user = await getUserWithStand(session.user.email)
    if (!user?.stand) {
      return NextResponse.json({ error: "User does not have a stand" }, { status: 400 })
    }

    // Get all products for this stand
    const products = await prisma.product.findMany({
      where: {
        standId: user.stand.id
      }
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error("Error fetching products:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
