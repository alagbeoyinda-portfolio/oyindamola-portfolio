import { connection } from "next/server";

import { prisma } from "@/lib/prisma";
import { CoreCompetencies } from "@/components/about/core-competencies";

export async function CoreCompetenciesData() {
  await connection();

  const categories = await prisma.skillCategory.findMany({
    where: {
      skills: {
        some: { isPublished: true },
      },
    },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    select: {
      id: true,
      name: true,
      description: true,
      skills: {
        where: { isPublished: true },
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
        select: {
          id: true,
          name: true,
        },
      },
    },
  });

  return <CoreCompetencies categories={categories} />;
}
