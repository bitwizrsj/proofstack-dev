import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

let prisma: PrismaClient;

if (process.env.DATABASE_URL?.startsWith("postgres")) {
  prisma = new PrismaClient();
} else {
  const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");
  const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
  prisma = new PrismaClient({ adapter });
}

async function main() {
  const email = process.env.ADMIN_EMAIL || "admin@codegessions.dev";
  const username = process.env.ADMIN_USERNAME || "admin";
  const name = process.env.ADMIN_NAME || "Platform Admin";
  const password = process.env.ADMIN_PASSWORD || "Admin@123456";

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      role: "ADMIN",
      hashedPassword,
    },
    create: {
      email,
      username,
      name,
      hashedPassword,
      role: "ADMIN",
    },
  });

  console.log("Admin user ready:");
  console.log(`  Email:    ${user.email}`);
  console.log(`  Username: ${user.username}`);
  console.log(`  Role:     ${user.role}`);
  console.log(`  Password: ${password}`);
}

main()
  .catch((err) => {
    console.error("Failed to create admin user:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
