import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ReportClient from "./ReportClient";

export default async function ReportPage({ params }: { params: Promise<{ id: string }> | { id: string } }) {
  // Support both Next.js 14 (object) and Next.js 15+ (Promise) params
  const resolvedParams = await params;
  
  const submission = await prisma.submission.findUnique({
    where: { id: resolvedParams.id },
    include: {
      challenge: true,
      evaluation: true,
      user: true,
    }
  });

  if (!submission) {
    return notFound();
  }

  let parsedExplanation = submission.explanation;
  try {
    const json = JSON.parse(submission.explanation);
    if (typeof json === 'object') {
       parsedExplanation = Object.entries(json)
         .map(([k, v]) => `Q: ${k}\nA: ${v}`)
         .join("\n\n");
    }
  } catch(e) {}

  return <ReportClient submission={submission} parsedExplanation={parsedExplanation} />;
}
