import prisma from "./prisma";
import { stand, product, user } from "../app/generated/prisma";

// ============ USER OPERATIONS ============

export async function getUserByEmail(email: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        stand: {
          include: {
            Products: true,
          },
        },
      },
    });
    return user;
  } catch (error) {
    console.error("Error fetching user by email:", error);
    throw new Error("Failed to fetch user");
  }
}

export async function getUserWithStand(email: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        stand: {
          include: {
            Products: true,
          },
        },
      },
    });
    return user;
  } catch (error) {
    console.error("Error fetching user with stand:", error);
    throw new Error("Failed to fetch user");
  }
}

// ============ STAND CRUD OPERATIONS ============

export interface CreateStandData {
  name: string;
  slug: string;
  className: string;
  location?: string;
  description: string;
  bannerImage: string;
  students?: string;
  contact?: string;
  ownerId: string;
}

export interface UpdateStandData {
  name?: string;
  slug?: string;
  className?: string;
  location?: string;
  description?: string;
  bannerImage?: string;
  students?: string;
  contact?: string;
}

// Create Stand
export async function createStand(data: CreateStandData): Promise<stand> {
  try {
    const stand = await prisma.stand.create({
      data,
      include: {
        owner: true,
        Products: true,
      },
    });
    return stand;
  } catch (error) {
    console.error("Error creating stand:", error);
    throw new Error("Failed to create stand");
  }
}

// Get Stand by ID
export async function getStandById(id: string): Promise<stand | null> {
  try {
    const stand = await prisma.stand.findUnique({
      where: { id },
      include: {
        owner: true,
        Products: true,
      },
    });
    return stand;
  } catch (error) {
    console.error("Error fetching stand by ID:", error);
    throw new Error("Failed to fetch stand");
  }
}

// Get Stand by Slug
export async function getStandBySlug(slug: string): Promise<stand | null> {
  try {
    const stand = await prisma.stand.findFirst({
      where: { slug },
      include: {
        owner: true,
        Products: true,
      },
    });
    return stand;
  } catch (error) {
    console.error("Error fetching stand by slug:", error);
    throw new Error("Failed to fetch stand");
  }
}

// Get Stand by Owner ID
export async function getStandByOwnerId(
  ownerId: string
): Promise<stand | null> {
  try {
    const stand = await prisma.stand.findUnique({
      where: { ownerId },
      include: {
        owner: true,
        Products: true,
      },
    });
    return stand;
  } catch (error) {
    console.error("Error fetching stand by owner ID:", error);
    throw new Error("Failed to fetch stand");
  }
}

// Get All Stands
export async function getAllStands(
  limit?: number,
  offset?: number
): Promise<stand[]> {
  try {
    const stands = await prisma.stand.findMany({
      include: {
        owner: true,
        Products: true,
      },
      take: limit,
      skip: offset,
      orderBy: {
        name: "asc",
      },
    });
    return stands;
  } catch (error) {
    console.error("Error fetching all stands:", error);
    throw new Error("Failed to fetch stands");
  }
}

// Update Stand
export async function updateStand(
  id: string,
  data: UpdateStandData
): Promise<stand> {
  try {
    const stand = await prisma.stand.update({
      where: { id },
      data,
      include: {
        owner: true,
        Products: true,
      },
    });
    return stand;
  } catch (error) {
    console.error("Error updating stand:", error);
    throw new Error("Failed to update stand");
  }
}

// Delete Stand
export async function deleteStand(id: string): Promise<stand> {
  try {
    const stand = await prisma.stand.delete({
      where: { id },
      include: {
        owner: true,
        Products: true,
      },
    });
    return stand;
  } catch (error) {
    console.error("Error deleting stand:", error);
    throw new Error("Failed to delete stand");
  }
}

// Search Stands
export async function searchStands(query: string): Promise<stand[]> {
  try {
    const stands = await prisma.stand.findMany({
      where: {
        OR: [
          { name: { contains: query } },
          { description: { contains: query } },
          { className: { contains: query } },
          { location: { contains: query } },
        ],
      },
      include: {
        owner: true,
        Products: true,
      },
      orderBy: {
        name: "asc",
      },
    });
    return stands;
  } catch (error) {
    console.error("Error searching stands:", error);
    throw new Error("Failed to search stands");
  }
}

// ============ PRODUCT CRUD OPERATIONS ============

export interface CreateProductData {
  name: string;
  slug: string;
  price: number;
  description: string;
  category: string;
  image: string;
  standId: string;
  tags: string;
}

export interface UpdateProductData {
  name?: string;
  slug?: string;
  price?: number;
  description?: string;
  category?: string;
  image?: string;
  standId?: string;
  tags?: string;
}

// Create Product
export async function createProduct(data: CreateProductData): Promise<product> {
  try {
    const product = await prisma.product.create({
      data,
      include: {
        stand: {
          include: {
            owner: true,
          },
        },
      },
    });
    return product;
  } catch (error) {
    console.error("Error creating product:", error);
    throw new Error("Failed to create product");
  }
}

// Get Product by ID
export async function getProductById(id: string): Promise<product | null> {
  try {
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        stand: {
          include: {
            owner: true,
          },
        },
      },
    });
    return product;
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    throw new Error("Failed to fetch product");
  }
}

// Get Product by Slug
export async function getProductBySlug(slug: string): Promise<product | null> {
  try {
    const product = await prisma.product.findFirst({
      where: { slug },
      include: {
        stand: {
          include: {
            owner: true,
          },
        },
      },
    });
    return product;
  } catch (error) {
    console.error("Error fetching product by slug:", error);
    throw new Error("Failed to fetch product");
  }
}

// Get Products by Stand ID
export async function getProductsByStandId(
  standId: string,
  limit?: number,
  offset?: number
): Promise<product[]> {
  try {
    const products = await prisma.product.findMany({
      where: { standId },
      include: {
        stand: {
          include: {
            owner: true,
          },
        },
      },
      take: limit,
      skip: offset,
      orderBy: {
        name: "asc",
      },
    });
    return products;
  } catch (error) {
    console.error("Error fetching products by stand ID:", error);
    throw new Error("Failed to fetch products");
  }
}

// Get All Products
export async function getAllProducts(
  limit?: number,
  offset?: number
): Promise<product[]> {
  try {
    const products = await prisma.product.findMany({
      include: {
        stand: {
          include: {
            owner: true,
          },
        },
      },
      take: limit,
      skip: offset,
      orderBy: {
        name: "asc",
      },
    });
    return products;
  } catch (error) {
    console.error("Error fetching all products:", error);
    throw new Error("Failed to fetch products");
  }
}

// Get Products by Category
export async function getProductsByCategory(
  category: string,
  limit?: number,
  offset?: number
): Promise<product[]> {
  try {
    const products = await prisma.product.findMany({
      where: { category },
      include: {
        stand: {
          include: {
            owner: true,
          },
        },
      },
      take: limit,
      skip: offset,
      orderBy: {
        name: "asc",
      },
    });
    return products;
  } catch (error) {
    console.error("Error fetching products by category:", error);
    throw new Error("Failed to fetch products");
  }
}

// Update Product
export async function updateProduct(
  id: string,
  data: UpdateProductData
): Promise<product> {
  try {
    const product = await prisma.product.update({
      where: { id },
      data,
      include: {
        stand: {
          include: {
            owner: true,
          },
        },
      },
    });
    return product;
  } catch (error) {
    console.error("Error updating product:", error);
    throw new Error("Failed to update product");
  }
}

// Delete Product
export async function deleteProduct(id: string): Promise<product> {
  try {
    const product = await prisma.product.delete({
      where: { id },
      include: {
        stand: {
          include: {
            owner: true,
          },
        },
      },
    });
    return product;
  } catch (error) {
    console.error("Error deleting product:", error);
    throw new Error("Failed to delete product");
  }
}

// Search Products
export async function searchProducts(query: string): Promise<product[]> {
  try {
    const products = await prisma.product.findMany({
      where: {
        OR: [
          { name: { contains: query } },
          { description: { contains: query } },
          { category: { contains: query } },
          { tags: { contains: query } },
        ],
      },
      include: {
        stand: {
          include: {
            owner: true,
          },
        },
      },
      orderBy: {
        name: "asc",
      },
    });
    return products;
  } catch (error) {
    console.error("Error searching products:", error);
    throw new Error("Failed to search products");
  }
}

// Get Products by Price Range
export async function getProductsByPriceRange(
  minPrice: number,
  maxPrice: number,
  limit?: number,
  offset?: number
): Promise<product[]> {
  try {
    const products = await prisma.product.findMany({
      where: {
        price: {
          gte: minPrice,
          lte: maxPrice,
        },
      },
      include: {
        stand: {
          include: {
            owner: true,
          },
        },
      },
      take: limit,
      skip: offset,
      orderBy: {
        price: "asc",
      },
    });
    return products;
  } catch (error) {
    console.error("Error fetching products by price range:", error);
    throw new Error("Failed to fetch products by price range");
  }
}

// Get Popular Products
export async function getPopularProducts(
  limit: number = 10
): Promise<product[]> {
  try {
    const products = await prisma.product.findMany({
      include: {
        stand: {
          include: {
            owner: true,
          },
        },
      },
      take: limit,
      orderBy: {
        name: "asc",
      },
    });
    return products;
  } catch (error) {
    console.error("Error fetching popular products:", error);
    throw new Error("Failed to fetch popular products");
  }
}

// ============ UTILITY FUNCTIONS ============

// Count total stands
export async function countStands(): Promise<number> {
  try {
    const count = await prisma.stand.count();
    return count;
  } catch (error) {
    console.error("Error counting stands:", error);
    throw new Error("Failed to count stands");
  }
}

// Count total products
export async function countProducts(): Promise<number> {
  try {
    const count = await prisma.product.count();
    return count;
  } catch (error) {
    console.error("Error counting products:", error);
    throw new Error("Failed to count products");
  }
}

// Count products by stand
export async function countProductsByStand(standId: string): Promise<number> {
  try {
    const count = await prisma.product.count({
      where: { standId },
    });
    return count;
  } catch (error) {
    console.error("Error counting products by stand:", error);
    throw new Error("Failed to count products by stand");
  }
}

// Get unique categories
export async function getUniqueCategories(): Promise<string[]> {
  try {
    const categories = await prisma.product.findMany({
      select: {
        category: true,
      },
      distinct: ["category"],
      orderBy: {
        category: "asc",
      },
    });
    return categories.map((item: any) => item.category);
  } catch (error) {
    console.error("Error fetching unique categories:", error);
    throw new Error("Failed to fetch unique categories");
  }
}
