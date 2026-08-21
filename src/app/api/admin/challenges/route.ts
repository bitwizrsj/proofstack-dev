import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

// Protect all admin endpoints
async function checkAdmin() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user || session.user.role !== "ADMIN") {
    return false;
  }
  return true;
}

export async function GET() {
  try {
    if (!(await checkAdmin())) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const challenges = await prisma.challenge.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(challenges);
  } catch (error) {
    console.error("Error listing admin challenges:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    if (!(await checkAdmin())) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const {
      title,
      difficulty,
      category,
      language,
      estimatedMinutes,
      points,
      tags, // should be array
      description,
      expectedBehavior,
      starterCode,
      hints, // should be array
    } = await req.json();

    if (
      !title ||
      !difficulty ||
      !category ||
      !language ||
      !description ||
      !expectedBehavior ||
      !starterCode
    ) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    // Auto-generate slug from title
    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const existingChallenge = await prisma.challenge.findUnique({
      where: { slug },
    });

    if (existingChallenge) {
      return NextResponse.json(
        { message: "A challenge with this title (or slug) already exists." },
        { status: 409 }
      );
    }

    const newChallenge = await prisma.challenge.create({
      data: {
        title,
        slug,
        difficulty,
        category,
        language,
        estimatedMinutes: parseInt(estimatedMinutes) || 15,
        points: parseInt(points) || 100,
        tags: JSON.stringify(tags || []),
        description,
        expectedBehavior,
        starterCode,
        hints: JSON.stringify(hints || []),
      },
    });

    return NextResponse.json(newChallenge, { status: 201 });
  } catch (error) {
    console.error("Error creating challenge:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
