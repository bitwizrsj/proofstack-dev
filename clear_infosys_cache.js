const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const result = await prisma.challenge.deleteMany({
    where: {
      slug: {
        startsWith: 'infosys-q'
      }
    }
  });
  console.log(`Deleted ${result.count} infosys challenges.`);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
