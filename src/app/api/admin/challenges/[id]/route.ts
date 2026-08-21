import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

async function checkAdmin() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user || session.user.role !== "ADMIN") {
    return false;
  }
  return true;
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await checkAdmin())) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const { id } = await params;
    const body = await req.json();

    const existingChallenge = await prisma.challenge.findUnique({
      where: { id },
    });

    if (!existingChallenge) {
      return NextResponse.json({ message: "Challenge not found" }, { status: 404 });
    }

    const {
      title,
      difficulty,
      category,
      language,
      estimatedMinutes,
      points,
      tags,
      description,
      expectedBehavior,
      starterCode,
      hints,
    } = body;

    // Generate new slug if title changed
    let slug = existingChallenge.slug;
    if (title && title.trim() !== existingChallenge.title) {
      slug = title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

      // Verify that this new slug is not already taken by another challenge
      const conflictingSlug = await prisma.challenge.findFirst({
        where: {
          slug,
          id: { not: id },
        },
      });

      if (conflictingSlug) {
        return NextResponse.json(
          { message: "A challenge with this title already exists." },
          { status: 409 }
        );
      }
    }

    const updated = await prisma.challenge.update({
      where: { id },
      data: {
        title: title ?? existingChallenge.title,
        slug,
        difficulty: difficulty ?? existingChallenge.difficulty,
        category: category ?? existingChallenge.category,
        language: language ?? existingChallenge.language,
        estimatedMinutes: estimatedMinutes !== undefined ? parseInt(estimatedMinutes) : existingChallenge.estimatedMinutes,
        points: points !== undefined ? parseInt(points) : existingChallenge.points,
        tags: tags ? JSON.stringify(tags) : existingChallenge.tags,
        description: description ?? existingChallenge.description,
        expectedBehavior: expectedBehavior ?? existingChallenge.expectedBehavior,
        starterCode: starterCode ?? existingChallenge.starterCode,
        hints: hints ? JSON.stringify(hints) : existingChallenge.hints,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Error updating challenge:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await checkAdmin())) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const { id } = await params;

    const existingChallenge = await prisma.challenge.findUnique({
      where: { id },
    });

    if (!existingChallenge) {
      return NextResponse.json({ message: "Challenge not found" }, { status: 404 });
    }

    // Delete related submissions and evaluations first (cascading or standard deletion in Prisma)
    // To prevent integrity failures:
    await prisma.evaluation.deleteMany({
      where: { challengeId: id },
    });
    
    await prisma.submission.deleteMany({
      where: { challengeId: id },
    });

    await prisma.challenge.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Challenge deleted successfully" });
  } catch (error) {
    console.error("Error deleting challenge:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
