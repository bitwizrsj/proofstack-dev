import { PrismaClient } from "@prisma/client";

let prisma: PrismaClient;

if (process.env.DATABASE_URL?.startsWith("postgres")) {
  prisma = new PrismaClient();
} else {
  const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");
  const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
  prisma = new PrismaClient({ adapter });
}

async function main() {
  const email = process.argv[2];

  if (!email) {
    console.error("Error: Please provide a user email.");
    console.log("Usage: npx tsx scripts/make-admin.ts <email>");
    process.exit(1);
  }

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    console.error(`Error: User with email "${email}" not found.`);
    process.exit(1);
  }

  await prisma.user.update({
    where: { email },
    data: { role: "ADMIN" },
  });

  console.log(`Success: Promoted ${user.name} (${email}) to ADMIN role.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
