import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { challengeId, code, explanation } = await req.json();

    if (!challengeId) {
      return NextResponse.json({ message: "Missing challengeId" }, { status: 400 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
    });

    if (!dbUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const draft = await prisma.draft.upsert({
      where: {
        userId_challengeId: {
          userId: dbUser.id,
          challengeId,
        },
      },
      update: {
        code: code || "",
        explanation: explanation || "",
      },
      create: {
        userId: dbUser.id,
        challengeId,
        code: code || "",
        explanation: explanation || "",
      },
    });

    return NextResponse.json({ success: true, draftId: draft.id });
  } catch (error) {
    console.error("Draft POST error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const challengeId = searchParams.get("challengeId");

    if (!challengeId) {
      return NextResponse.json({ message: "Missing challengeId" }, { status: 400 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
    });

    if (!dbUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const draft = await prisma.draft.findUnique({
      where: {
        userId_challengeId: {
          userId: dbUser.id,
          challengeId,
        },
      },
    });

    return NextResponse.json({ draft: draft || null });
  } catch (error) {
    console.error("Draft GET error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
