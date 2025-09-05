import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { updateProduct, deleteProduct, getProductById, UpdateProductData } from "@/lib/database"
import { generateSlug, generateUniqueSlug } from "@/lib/slug"
import { getUserWithStand } from "@/lib/user"
import prisma from "@/lib/prisma"

interface RouteParams {
  params: {
    id: string
  }
}

// Get single product
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await getUserWithStand(session.user.email)
    if (!user?.stand) {
      return NextResponse.json({ error: "User does not have a stand" }, { status: 400 })
    }

    const product = await getProductById(params.id)
    
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    // Check if product belongs to user's stand
    if (product.standId !== user.stand.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    return NextResponse.json(product)
  } catch (error) {
    console.error("Error fetching product:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// Update product
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await getUserWithStand(session.user.email)
    if (!user?.stand) {
      return NextResponse.json({ error: "User does not have a stand" }, { status: 400 })
    }

    // Check if product exists and belongs to user's stand
    const existingProduct = await getProductById(params.id)
    if (!existingProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    if (existingProduct.standId !== user.stand.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const body = await request.json()
    const { name, price, description, category, image, tags } = body

    const updateData: UpdateProductData = {}

    if (name !== undefined) updateData.name = name
    if (description !== undefined) updateData.description = description
    if (category !== undefined) updateData.category = category
    if (image !== undefined) updateData.image = image
    if (tags !== undefined) updateData.tags = tags

    // Handle price update
    if (price !== undefined) {
      const numPrice = parseInt(price)
      if (isNaN(numPrice) || numPrice <= 0) {
        return NextResponse.json({ error: "Price must be a positive number" }, { status: 400 })
      }
      updateData.price = numPrice
    }

    // Handle slug update if name changed
    if (name && name !== existingProduct.name) {
      const baseSlug = generateSlug(name)
      
      // Get existing product slugs to ensure uniqueness (excluding current product)
      const existingProducts = await prisma.product.findMany({
        where: {
          slug: {
            startsWith: baseSlug
          },
          id: {
            not: params.id
          }
        },
        select: { slug: true }
      })
      
      const existingSlugs = existingProducts.map(p => p.slug)
      updateData.slug = generateUniqueSlug(baseSlug, existingSlugs)
    }

    const product = await updateProduct(params.id, updateData)

    return NextResponse.json(product)
  } catch (error) {
    console.error("Error updating product:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// Delete product
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await getUserWithStand(session.user.email)
    if (!user?.stand) {
      return NextResponse.json({ error: "User does not have a stand" }, { status: 400 })
    }

    // Check if product exists and belongs to user's stand
    const existingProduct = await getProductById(params.id)
    if (!existingProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    if (existingProduct.standId !== user.stand.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const product = await deleteProduct(params.id)

    return NextResponse.json({ message: "Product deleted successfully", product })
  } catch (error) {
    console.error("Error deleting product:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
