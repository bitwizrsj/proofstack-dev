import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";
import ChallengeWorkspace from "@/components/ChallengeWorkspace";
import { ALL_JAVA_QUESTIONS } from "@/data/zeroToHeroJava";

export default async function ChallengeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/login");
  }

  const { slug } = await params;

  let challenge = await prisma.challenge.findUnique({
    where: { slug },
  });

  if (!challenge) {
    const javaQ = ALL_JAVA_QUESTIONS.find((q) => q.slug === slug);
    if (javaQ) {
      challenge = await prisma.challenge.create({
        data: {
          slug: javaQ.slug,
          title: javaQ.title,
          difficulty: javaQ.difficulty,
          category: "backend",
          challengeType: "debug_fix",
          language: "java",
          description: javaQ.description,
          expectedBehavior: javaQ.expectedBehavior,
          starterCode: JSON.stringify({ "Main.java": javaQ.starterCode }),
          hints: JSON.stringify(javaQ.hints),
          tags: JSON.stringify(["java", "zero-to-hero", javaQ.category]),
          skillTags: JSON.stringify(["backend", "debugging"]),
          points: 100,
          estimatedMinutes: 15,
        },
      });
    }
  }

  if (!challenge) {
    notFound();
  }

  return <ChallengeWorkspace challenge={challenge} />;
}

