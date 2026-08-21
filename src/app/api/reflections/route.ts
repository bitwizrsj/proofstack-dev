import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { submissionId, rootCause, keyClue, doNextTime } = await req.json();

    if (!submissionId || !rootCause || !keyClue || !doNextTime) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
    });
    if (!dbUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    // Verify the submission belongs to this user
    const submission = await prisma.submission.findUnique({
      where: { id: submissionId },
    });
    if (!submission || submission.userId !== dbUser.id) {
      return NextResponse.json({ message: "Submission not found" }, { status: 404 });
    }

    // Upsert — allow re-submitting a reflection
    const reflection = await prisma.reflection.upsert({
      where: { submissionId },
      create: { submissionId, userId: dbUser.id, rootCause, keyClue, doNextTime },
      update: { rootCause, keyClue, doNextTime },
    });

    return NextResponse.json({ ok: true, reflectionId: reflection.id });
  } catch (error) {
    console.error("Reflection error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
