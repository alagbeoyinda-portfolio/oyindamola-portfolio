import { connection } from "next/server";

import { prisma } from "@/lib/prisma";
import { EducationSection } from "@/components/about/education-section";

export async function EducationSectionData() {
  await connection();

  const educationRecords = await prisma.education.findMany({
    where: { isPublished: true },
    orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
    select: {
      id: true,
      qualification: true,
      institution: true,
      course: true,
      description: true,
      startDate: true,
      endDate: true,
    },
  });

  return <EducationSection educationRecords={educationRecords} />;
}
