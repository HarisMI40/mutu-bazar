import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createStand, getUserByEmail } from "@/lib/database";
import { generateSlug, generateUniqueSlug } from "@/lib/slug";
import prisma from "@/lib/prisma";
import { CreateStandData } from "@/lib/database";
import { uploadToCloudinary } from "@/lib/cloudinary";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await getUserByEmail(session.user.email);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (user.stand) {
      return NextResponse.json(
        { error: "User already has a stand" },
        { status: 400 }
      );
    }

    const formData = await request.formData();
    const name = formData.get("name") as string;
    const className = formData.get("className") as string;
    const location = formData.get("location") as string;
    const description = formData.get("description") as string;
    const students = formData.get("students") as string;
    const contact = formData.get("contact") as string;
    const bannerImageFile = formData.get("bannerImage") as File;

    if (!name || !className || !description) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    let bannerImageUrl = "";
    if (bannerImageFile && bannerImageFile.size > 0) {
      try {
        const uploadResult = await uploadToCloudinary(
          bannerImageFile,
          "stands"
        );
        bannerImageUrl = uploadResult.secure_url;
      } catch (error) {
        console.error("Error uploading banner image:", error);
        return NextResponse.json(
          { error: "Failed to upload banner image" },
          { status: 500 }
        );
      }
    }

    const baseSlug = generateSlug(name);

    const existingStands = await prisma.stand.findMany({
      where: {
        slug: {
          startsWith: baseSlug,
        },
      },
      select: { slug: true },
    });

    const existingSlugs = existingStands.map((s) => s.slug);
    const slug = generateUniqueSlug(baseSlug, existingSlugs);

    const standData: CreateStandData = {
      name,
      slug,
      className,
      location: location || undefined,
      description,
      bannerImage: bannerImageUrl,
      students: students || undefined,
      contact: contact || undefined,
      ownerId: user.id,
    };

    const stand = await createStand(standData);

    return NextResponse.json(stand, { status: 201 });
  } catch (error) {
    console.error("Error creating stand:", error);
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

    const user = await getUserByEmail(session.user.email);

    return NextResponse.json({
      hasStand: !!user?.stand,
      stand: user?.stand || null,
      productsCount: user?.stand?.Products?.length || 0,
    });
  } catch (error) {
    console.error("Error fetching stand:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
