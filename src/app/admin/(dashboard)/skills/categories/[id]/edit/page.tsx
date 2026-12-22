import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Layers3 } from "lucide-react";

import { prisma } from "@/lib/prisma";
import { SkillCategoryForm } from "@/components/admin/skill-category-form";

export const metadata: Metadata = {
  title: "Edit Category | Admin",
  robots: {
    index: false,
    follow: false,
  },
};

const TOOLS_CATEGORY = "Tools & Applications";

function normaliseName(name: string) {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

type EditSkillCategoryPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditSkillCategoryPage({
  params,
}: EditSkillCategoryPageProps) {
  const { id } = await params;

  const category = await prisma.skillCategory.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      description: true,
      sortOrder: true,
    },
  });

  if (!category) {
    notFound();
  }

  const isToolsCategory =
    normaliseName(category.name) === normaliseName(TOOLS_CATEGORY);

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <div>
        <Link
          href="/admin/skills"
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#6B7280] transition hover:text-[#0F766E]"
        >
          <ArrowLeft className="size-4" />
          Back to Capabilities & Tools
        </Link>

        <div className="mt-6 flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F3F1] text-[#0F766E]">
            <Layers3 className="size-6" />
          </div>

          <div>
            <p className="text-sm font-medium text-[#0F766E]">
              Portfolio content
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-[#252C30] sm:text-3xl">
              Edit capability category
            </h1>
            <p className="mt-2 text-sm leading-6 text-[#6B7280]">
              Update the category name, description and display order.
            </p>
          </div>
        </div>
      </div>

      <SkillCategoryForm
        category={category}
        lockName={isToolsCategory}
      />
    </div>
  );
}
