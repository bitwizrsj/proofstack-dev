import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { getCourses } from "@/lib/courses";
import AdminClient from "./AdminClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Control Center | code.gessions",
  description: "Manage courses, release states, and platform challenges.",
};

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/");
  }

  const courses = getCourses();

  const [totalUsers, totalChallenges, totalSubmissions, totalPurchases] = await Promise.all([
    prisma.user.count(),
    prisma.challenge.count(),
    prisma.submission.count(),
    (prisma as any).trackPurchase ? prisma.trackPurchase.count({ where: { status: "paid" } }) : Promise.resolve(0),
  ]);

  return (
    <AdminClient
      initialCourses={courses}
      stats={{
        totalUsers,
        totalChallenges,
        totalSubmissions,
        totalPurchases,
      }}
    />
  );
}
