import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Layers3 } from "lucide-react";

import { prisma } from "@/lib/prisma";
import { SkillForm } from "@/components/admin/skill-form";

export const metadata: Metadata = {
  title: "Add Capability or Tool | Admin",
  robots: {
    index: false,
    follow: false,
  },
};

type NewSkillPageProps = {
  searchParams: Promise<{
    categoryId?: string;
  }>;
};

export default async function NewSkillPage({
  searchParams,
}: NewSkillPageProps) {
  const params = await searchParams;

  const categories = await prisma.skillCategory.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    select: {
      id: true,
      name: true,
    },
  });

  const initialCategoryId = categories.some(
    (category) => category.id === params.categoryId,
  )
    ? params.categoryId
    : undefined;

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
              Add capability or tool
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#6B7280]">
              Add a capability or application to an existing category.
              Published items will appear on the public About page.
            </p>
          </div>
        </div>
      </div>

      {categories.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D1D5DB] bg-white p-8 text-center">
          <h2 className="text-base font-semibold text-[#252C30]">
            Create a category first
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#6B7280]">
            Capabilities and tools must belong to a category. Create a
            category before adding an item.
          </p>
          <Link
            href="/admin/skills/categories/new"
            className="mt-5 inline-flex h-10 cursor-pointer items-center justify-center rounded-lg bg-[#0F766E] px-5 text-sm font-semibold text-white transition hover:bg-[#115E59]"
          >
            Create category
          </Link>
        </div>
      ) : (
        <SkillForm
          categories={categories}
          initialCategoryId={initialCategoryId}
        />
      )}
    </div>
  );
}
