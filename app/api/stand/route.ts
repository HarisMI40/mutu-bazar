import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { createStand, getUserWithStand } from "@/lib/user"
import { generateSlug, generateUniqueSlug } from "@/lib/slug"
import prisma from "@/lib/prisma"

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Check if user already has a stand
    const existingUser = await getUserWithStand(session.user.email)
    if (existingUser?.stand) {
      return NextResponse.json({ error: "User already has a stand" }, { status: 400 })
    }

    const body = await request.json()
    const { name, className, location, description, bannerImage, students, contact } = body

    // Validate required fields
    if (!name || !className || !description || !bannerImage) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Generate slug from name
    const baseSlug = generateSlug(name)
    
    // Get existing slugs to ensure uniqueness
    const existingStands = await prisma.stand.findMany({
      where: {
        slug: {
          startsWith: baseSlug
        }
      },
      select: { slug: true }
    })
    
    const existingSlugs = existingStands.map(s => s.slug)
    const slug = generateUniqueSlug(baseSlug, existingSlugs)

    // Get user ID
    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    })

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const stand = await createStand({
      name,
      slug,
      className,
      location,
      description,
      bannerImage,
      students,
      contact,
      ownerId: user.id
    })

    return NextResponse.json(stand, { status: 201 })
  } catch (error) {
    console.error("Error creating stand:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await getUserWithStand(session.user.email)
    
    return NextResponse.json({ 
      hasStand: !!user?.stand,
      stand: user?.stand || null,
      productsCount: user?.stand?.Products?.length || 0
    })
  } catch (error) {
    console.error("Error fetching stand:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}