import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import {
  updateProduct,
  deleteProduct,
  getProductById,
  UpdateProductData,
} from "@/lib/database";
import { generateSlug, generateUniqueSlug } from "@/lib/slug";
import { getUserWithStand } from "@/lib/user";
import prisma from "@/lib/prisma";
import { uploadToCloudinary } from "@/lib/cloudinary";

interface RouteParams {
  params: {
    id: string;
  };
}

export async function GET(request: NextRequest, { params }: RouteParams) {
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

    const product = await getProductById(params.id);

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    if (product.standId !== user.stand.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error("Error fetching product:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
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

    const existingProduct = await getProductById(params.id);
    if (!existingProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    if (existingProduct.standId !== user.stand.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const formData = await request.formData();
    const name = formData.get("name") as string;
    const price = formData.get("price") as string;
    const description = formData.get("description") as string;
    const category = formData.get("category") as string;
    const tags = formData.get("tags") as string;
    const imageFile = formData.get("image") as File;

    const updateData: UpdateProductData = {};

    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (category !== undefined) updateData.category = category;
    if (tags !== undefined) updateData.tags = tags;

    if (imageFile && imageFile.size > 0) {
      try {
        const uploadResult = await uploadToCloudinary(imageFile, "products");
        updateData.image = uploadResult.secure_url;
      } catch (error) {
        console.error("Error uploading image:", error);
        return NextResponse.json(
          { error: "Failed to upload image" },
          { status: 500 }
        );
      }
    }

    if (price !== undefined) {
      const numPrice = parseInt(price);
      if (isNaN(numPrice) || numPrice <= 0) {
        return NextResponse.json(
          { error: "Price must be a positive number" },
          { status: 400 }
        );
      }
      updateData.price = numPrice;
    }

    if (name && name !== existingProduct.name) {
      const baseSlug = generateSlug(name);

      const existingProducts = await prisma.product.findMany({
        where: {
          slug: {
            startsWith: baseSlug,
          },
          NOT: {
            id: params.id,
          },
        },
        select: { slug: true },
      });

      const existingSlugs = existingProducts.map((p) => p.slug);
      updateData.slug = generateUniqueSlug(baseSlug, existingSlugs);
    }

    const updatedProduct = await updateProduct(params.id, updateData);

    return NextResponse.json(updatedProduct);
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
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

    const existingProduct = await getProductById(params.id);
    if (!existingProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    if (existingProduct.standId !== user.stand.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const product = await deleteProduct(params.id);

    return NextResponse.json({
      message: "Product deleted successfully",
      product,
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
