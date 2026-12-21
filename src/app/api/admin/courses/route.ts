import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { revalidatePath } from "next/cache";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import {
  CourseId,
  CourseStatus,
  getCourses,
  updateCourseConfig,
} from "@/lib/courses";

const VALID_IDS: CourseId[] = ["java", "javascript", "react"];
const VALID_STATUSES: CourseStatus[] = ["published", "preparing"];

async function isAdmin() {
  const session = await getServerSession(authOptions);
  return Boolean(session?.user && session.user.role === "ADMIN");
}

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }
  return NextResponse.json({ courses: getCourses() });
}

export async function PATCH(req: Request) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const id = body?.id as CourseId;
    const status = body?.status as CourseStatus | undefined;
    const priceInr = body?.priceInr;
    const priceUsd = body?.priceUsd;
    const freeCategoryCount = body?.freeCategoryCount;

    if (!VALID_IDS.includes(id)) {
      return NextResponse.json({ message: "Invalid course id." }, { status: 400 });
    }

    if (status !== undefined && !VALID_STATUSES.includes(status)) {
      return NextResponse.json({ message: "Invalid course status." }, { status: 400 });
    }

    const courses = updateCourseConfig(id, {
      ...(status ? { status } : {}),
      ...(typeof priceInr === "number" && priceInr >= 0 ? { priceInr } : {}),
      ...(typeof priceUsd === "number" && priceUsd >= 0 ? { priceUsd } : {}),
      ...(typeof freeCategoryCount === "number" && freeCategoryCount >= 0
        ? { freeCategoryCount }
        : {}),
    });

    revalidatePath("/admin");
    revalidatePath("/zero-to-hero");
    revalidatePath("/dashboard");
    revalidatePath(`/zero-to-hero/${id}`);

    return NextResponse.json({ courses });
  } catch (error) {
    console.error("Failed to update course config:", error);
    return NextResponse.json(
      { message: "Unable to persist course configuration on this environment." },
      { status: 500 }
    );
  }
}
