import prisma from "@/lib/prisma"

export async function getUserWithStand(email: string) {
  if (!email) return null
  
  try {
    const user = await prisma.user.findUnique({
      where: {
        email: email
      },
      include: {
        stand: {
          include: {
            Products: true
          }
        }
      }
    })
    
    return user
  } catch (error) {
    console.error("Error fetching user with stand:", error)
    return null
  }
}

export async function createStand(data: {
  name: string
  slug: string
  className: string
  location?: string
  description: string
  bannerImage: string
  students?: string
  contact?: string
  ownerId: string
}) {
  try {
    const stand = await prisma.stand.create({
      data
    })
    return stand
  } catch (error) {
    console.error("Error creating stand:", error)
    throw error
  }
}
