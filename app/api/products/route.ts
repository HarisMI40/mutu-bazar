import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createProduct, CreateProductData } from "@/lib/database";
import { generateSlug, generateUniqueSlug } from "@/lib/slug";
import { getUserWithStand } from "@/lib/user";
import prisma from "@/lib/prisma";
import { uploadToCloudinary } from "@/lib/cloudinary";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await getUserWithStand(session.user.email);
    if (!user?.stand) {
      return NextResponse.json(
        { error: "User does not have a stand" },
        { status: 400 }
      );
    }

    const formData = await request.formData();
    const name = formData.get("name") as string;
    const price = formData.get("price") as string;
    const description = formData.get("description") as string;
    const category = formData.get("category") as string;
    const tags = formData.get("tags") as string;
    const imageFile = formData.get("image") as File;

    if (!name || !price || !description || !category) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const numPrice = parseInt(price);
    if (isNaN(numPrice) || numPrice <= 0) {
      return NextResponse.json(
        { error: "Price must be a positive number" },
        { status: 400 }
      );
    }

    let imageUrl = "";
    if (imageFile && imageFile.size > 0) {
      try {
        const uploadResult = await uploadToCloudinary(imageFile, "products");
        imageUrl = uploadResult.secure_url;
      } catch (error) {
        console.error("Error uploading image:", error);
        return NextResponse.json(
          { error: "Failed to upload image" },
          { status: 500 }
        );
      }
    }

    const baseSlug = generateSlug(name);

    const existingProducts = await prisma.product.findMany({
      where: {
        slug: {
          startsWith: baseSlug,
        },
      },
      select: { slug: true },
    });

    const existingSlugs = existingProducts.map((p) => p.slug);
    const slug = generateUniqueSlug(baseSlug, existingSlugs);

    const productData: CreateProductData = {
      name,
      slug,
      price: numPrice,
      description,
      category,
      image: imageUrl,
      standId: user.stand.id,
      tags: tags || "",
    };

    const product = await createProduct(productData);

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await getUserWithStand(session.user.email);
    if (!user?.stand) {
      return NextResponse.json(
        { error: "User does not have a stand" },
        { status: 400 }
      );
    }

    const products = await prisma.product.findMany({
      where: {
        standId: user.stand.id,
      },
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
