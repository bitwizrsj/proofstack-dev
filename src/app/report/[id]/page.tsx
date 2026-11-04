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
  let evidenceData: any = null;
  try {
    const json = JSON.parse(submission.explanation);
    if (json && typeof json === "object") {
      evidenceData = json;
      if (json.type === "evidence_based_submission") {
        if (Array.isArray(json.conceptAnswers)) {
          parsedExplanation = json.conceptAnswers
            .map((ca: any) => `Q: ${ca.question}\nA: ${ca.answer || "No answer provided"}`)
            .join("\n\n");
        } else if (json.rawText) {
          parsedExplanation = json.rawText;
        }
      } else {
        parsedExplanation = Object.entries(json)
          .map(([k, v]) => `Q: ${k}\nA: ${v}`)
          .join("\n\n");
      }
    }
  } catch(e) {}

  return <ReportClient submission={submission} parsedExplanation={parsedExplanation} evidenceData={evidenceData} />;
}
