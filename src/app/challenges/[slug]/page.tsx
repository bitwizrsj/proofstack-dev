import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";
import ChallengeWorkspace from "@/components/ChallengeWorkspace";
import ReactWorkspace from "@/components/ReactWorkspace";
import InfosysWorkspace from "@/components/InfosysWorkspace";
import { ALL_JAVA_QUESTIONS } from "@/data/zeroToHeroJava";
import { ALL_REACT_QUESTIONS } from "@/data/zeroToHeroReact";
import { ALL_INFOSYS_QUESTIONS } from "@/data/zeroToHeroInfosys";
import { ALL_JAVA_EXAM_PREP_QUESTIONS } from "@/data/javaExamPrep";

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

  const javaQ = ALL_JAVA_QUESTIONS.find((q) => q.slug === slug);
  const reactQ = ALL_REACT_QUESTIONS.find((q) => q.slug === slug);
  const javaExamQ = ALL_JAVA_EXAM_PREP_QUESTIONS.find((q) => q.slug === slug);

  if (challenge && javaExamQ) {
    if (challenge.starterCode !== javaExamQ.starterCode || challenge.description !== javaExamQ.description || challenge.title !== javaExamQ.title) {
      challenge = await prisma.challenge.update({
        where: { id: challenge.id },
        data: {
          title: javaExamQ.title,
          starterCode: javaExamQ.starterCode,
          description: javaExamQ.description,
          expectedBehavior: javaExamQ.expectedBehavior,
        },
      });
    }
  } else if (challenge && javaQ) {
    const freshStarter = JSON.stringify({ "Main.java": javaQ.starterCode });
    if (challenge.starterCode !== freshStarter) {
      challenge = await prisma.challenge.update({
        where: { id: challenge.id },
        data: {
          starterCode: freshStarter,
          description: javaQ.description,
          expectedBehavior: javaQ.expectedBehavior,
        },
      });
    }
  } else if (challenge && reactQ) {
    if (challenge.starterCode !== reactQ.starterCode || challenge.description !== reactQ.description || challenge.title !== reactQ.title) {
      challenge = await prisma.challenge.update({
        where: { id: challenge.id },
        data: {
          title: reactQ.title,
          starterCode: reactQ.starterCode,
          description: reactQ.description,
          expectedBehavior: reactQ.expectedBehavior,
        },
      });
    }
  }

  if (!challenge) {
    if (javaExamQ) {
      challenge = await prisma.challenge.create({
        data: {
          slug: javaExamQ.slug,
          title: javaExamQ.title,
          difficulty: javaExamQ.difficulty,
          category: "backend",
          challengeType: "debug_fix",
          language: "java",
          description: javaExamQ.description,
          expectedBehavior: javaExamQ.expectedBehavior,
          starterCode: javaExamQ.starterCode,
          hints: JSON.stringify(javaExamQ.hints),
          tags: JSON.stringify(["java", "exam-prep", "zero-to-hero", javaExamQ.category]),
          skillTags: JSON.stringify(["backend", "architecture", "debugging"]),
          points: 150,
          estimatedMinutes: 45,
        },
      });
    } else if (javaQ) {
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
    } else {
      const reactQ = ALL_REACT_QUESTIONS.find((q) => q.slug === slug);
      if (reactQ) {
        challenge = await prisma.challenge.create({
          data: {
            slug: reactQ.slug,
            title: reactQ.title,
            difficulty: reactQ.difficulty,
            category: "frontend",
            challengeType: "debug_fix",
            language: "javascript",
            description: reactQ.description,
            expectedBehavior: reactQ.expectedBehavior,
            starterCode: reactQ.starterCode, // Already JSON stringified in zeroToHeroReact
            hints: JSON.stringify(reactQ.hints),
            tags: JSON.stringify(["react", "zero-to-hero", reactQ.category]),
            skillTags: JSON.stringify(["frontend", "debugging"]),
            points: 100,
            estimatedMinutes: 15,
          },
        });
      } else {
        const infosysQ = ALL_INFOSYS_QUESTIONS.find((q) => q.slug === slug);
        if (infosysQ) {
          challenge = await prisma.challenge.create({
            data: {
              slug: infosysQ.slug,
              title: infosysQ.title,
              difficulty: infosysQ.difficulty,
              category: infosysQ.category,
              challengeType: "debug_fix",
              language: "python", // Defaulting to Python for Infosys questions based on starterCode provided
              description: infosysQ.description,
              expectedBehavior: infosysQ.expectedBehavior,
              starterCode: infosysQ.starterCode,
              hints: JSON.stringify(infosysQ.hints),
              tags: JSON.stringify(["infosys", "zero-to-hero", infosysQ.category]),
              skillTags: JSON.stringify(["backend", "debugging", "algorithm"]),
              points: 100,
              estimatedMinutes: 30,
            },
          });
        }
      }
    }
  }

  if (!challenge) {
    notFound();
  }

  const isReact = challenge.tags?.includes("react") || challenge.language === "javascript" || challenge.language === "typescript";
  const isInfosys = challenge.tags?.includes("infosys");

  if (isInfosys) {
    return <InfosysWorkspace challenge={challenge} />;
  }

  let completedSlugs: string[] = [];
  if (session?.user?.email) {
    const userWithEvals = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        evaluations: {
          where: { passed: true },
          include: { challenge: true },
        },
      },
    });
    if (userWithEvals?.evaluations) {
      completedSlugs = userWithEvals.evaluations
        .map((e) => e.challenge?.slug)
        .filter((s): s is string => Boolean(s));
    }
  }

  return isReact ? (
    <ReactWorkspace challenge={challenge} />
  ) : (
    <ChallengeWorkspace challenge={challenge} completedSlugs={completedSlugs} />
  );
}

