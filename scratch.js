const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function run() {
  await prisma.challenge.deleteMany({ where: { category: 'frontend' }});
  console.log('Deleted react challenges');
}
run().catch(console.error).finally(() => prisma.$disconnect());
