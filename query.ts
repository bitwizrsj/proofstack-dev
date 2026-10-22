import { prisma } from './src/lib/prisma';
async function main() {
  const users = await prisma.user.findMany({ include: { evaluations: { include: { challenge: true } } } });
  for (const user of users) {
    console.log(user.email);
    console.log(user.evaluations.map(e => e.challenge?.slug));
  }
}
main();
