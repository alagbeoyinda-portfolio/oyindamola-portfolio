import "dotenv/config";
import { prisma } from "../src/lib/prisma";

async function main() {
  const result = await prisma.$queryRaw<
    Array<{ connected: number; database: string }>
  >`
    SELECT
      1::int AS connected,
      current_database()::text AS database
  `;

  console.log("Neon database connection successful!");
  console.log("Database:", result[0].database);
  console.log("Connection test:", result[0].connected);
}

main()
  .catch((error) => {
    console.error("Neon database connection failed:");
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
