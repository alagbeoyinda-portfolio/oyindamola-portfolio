import type { Metadata } from "next";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { prisma } from "@/lib/prisma";
import { SkillCategoryForm } from "@/components/admin/skill-category-form";

export const metadata: Metadata = {
  title: "Add Category | Admin",
  robots: { index: false, follow: false },
};

const TOOLS_CATEGORY = "Tools & Applications";

function normaliseName(name: string) {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

export default async function NewSkillCategoryPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  await connection();

  const params = await searchParams;
  const isToolsCategory = params.type === "tools";

  if (isToolsCategory) {
    const existingCategories = await prisma.skillCategory.findMany({
      select: { id: true, name: true },
    });

    const existingToolsCategory = existingCategories.find(
      (category) =>
        normaliseName(category.name) === normaliseName(TOOLS_CATEGORY),
    );

    if (existingToolsCategory) {
      redirect("/admin/skills/categories/" + existingToolsCategory.id + "/edit");
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href="/admin/skills"
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#6B7280] transition hover:text-[#0F766E]"
        >
          <ArrowLeft className="size-4" />
          Back to Capabilities & Tools
        </Link>

        <p className="mt-6 text-sm font-medium text-[#0F766E]">
          Portfolio content
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-[#252C30] sm:text-3xl">
          Add capability category
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#6B7280]">
          Create a category to organise the professional capabilities and
          applications displayed on the About page.
        </p>
      </div>

      <SkillCategoryForm
        initialName={isToolsCategory ? TOOLS_CATEGORY : undefined}
        lockName={isToolsCategory}
      />
    </div>
  );
}
