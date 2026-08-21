import { PrismaClient } from "@prisma/client";

let prisma: PrismaClient;

if (process.env.NODE_ENV === "production" || process.env.DATABASE_URL?.startsWith("postgres")) {
  prisma = new PrismaClient();
} else {
  // Dynamically import SQLite adapter so it doesn't try to run in production serverless environments
  const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");
  const Database = require("better-sqlite3");
  const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
  prisma = new PrismaClient({ adapter });
}

export { prisma };
