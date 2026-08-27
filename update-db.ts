import { prisma } from './src/lib/prisma';
import { ALL_JAVA_QUESTIONS } from './src/data/zeroToHeroJava';

async function updateMissingExplanations() {
  const dbChallenges = await prisma.challenge.findMany({ where: { category: { not: 'frontend' } } });
  
  for (const dbC of dbChallenges) {
    if (!dbC.explanationQuestions || dbC.explanationQuestions.length === 0 || dbC.explanationQuestions === '[]') {
      const sourceQ = ALL_JAVA_QUESTIONS.find(q => q.slug === dbC.slug);
      if (sourceQ && sourceQ.explanationQuestions && sourceQ.explanationQuestions.length > 0) {
        await prisma.challenge.update({
          where: { id: dbC.id },
          data: { explanationQuestions: JSON.stringify(sourceQ.explanationQuestions) }
        });
        console.log(`Updated missing questions for ${dbC.slug}`);
      }
    }
  }
}

updateMissingExplanations().catch(console.error).finally(() => prisma.$disconnect());
