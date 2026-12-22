import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Layers3 } from "lucide-react";

import { prisma } from "@/lib/prisma";
import { SkillForm } from "@/components/admin/skill-form";

export const metadata: Metadata = {
  title: "Edit Capability or Tool | Admin",
  robots: {
    index: false,
    follow: false,
  },
};

type EditSkillPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditSkillPage({
  params,
}: EditSkillPageProps) {
  const { id } = await params;

  const [skill, categories] = await Promise.all([
    prisma.skill.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        description: true,
        proficiency: true,
        categoryId: true,
        sortOrder: true,
        isPublished: true,
      },
    }),
    prisma.skillCategory.findMany({
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      select: {
        id: true,
        name: true,
      },
    }),
  ]);

  if (!skill) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8">
      <div>
        <Link
          href="/admin/skills"
          className="mb-5 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#6B7280] transition hover:text-[#0F766E]"
        >
          <ArrowLeft className="size-4" />
          Back to capabilities and tools
        </Link>

        <div className="flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F3F1] text-[#0F766E]">
            <Layers3 className="size-6" />
          </div>

          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#252C30] sm:text-3xl">
              Edit capability or tool
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#6B7280]">
              Update this item, change its category, or control whether it
              appears on the public About page.
            </p>
          </div>
        </div>
      </div>

      <SkillForm categories={categories} skill={skill} />
    </div>
  );
}
