import { prisma } from './src/lib/prisma';
import { ALL_JAVA_QUESTIONS } from './src/data/zeroToHeroJava';
import { ALL_REACT_QUESTIONS } from './src/data/zeroToHeroReact';

async function main() {
  for (const q of ALL_JAVA_QUESTIONS) {
    if (!q.active) continue;
    const starterJson = JSON.stringify({ "Main.java": q.starterCode });
    await prisma.challenge.updateMany({
      where: { slug: q.slug },
      data: { starterCode: starterJson }
    });
    console.log("Updated Java:", q.slug);
  }

  for (const q of ALL_REACT_QUESTIONS) {
    if (!q.active) continue;
    const starterJson = JSON.stringify({ "App.tsx": q.starterCode });
    await prisma.challenge.updateMany({
      where: { slug: q.slug },
      data: { starterCode: starterJson }
    });
    console.log("Updated React:", q.slug);
  }
}

main().catch(console.error);
