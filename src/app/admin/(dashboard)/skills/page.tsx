import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import {
  Plus,
  Pencil,
  Layers3,
  Eye,
  EyeOff,
  Wrench,
} from "lucide-react";

import { prisma } from "@/lib/prisma";
import { DeleteSkillButton } from "@/components/admin/delete-skill-button";
import { DeleteSkillCategoryButton } from "@/components/admin/delete-skill-category-button";

export const metadata: Metadata = {
  title: "Capabilities & Tools | Admin",
  robots: { index: false, follow: false },
};

const TOOLS_CATEGORY = "Tools & Applications";

export default async function SkillsAdminPage() {
  await connection();

  const categories = await prisma.skillCategory.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    include: {
      skills: {
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      },
    },
  });

  const allSkills = categories.flatMap((category) => category.skills);
  const publishedCount = allSkills.filter((skill) => skill.isPublished).length;
  const toolsCategory = categories.find(
    (category) => category.name.trim().toLowerCase() === TOOLS_CATEGORY.toLowerCase(),
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#0F766E]">
            Portfolio content
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-[#252C30] sm:text-3xl">
            Capabilities & Tools
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#6B7280]">
            Manage the professional capabilities, competencies and applications
            displayed on the public About page.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/skills/categories/new"
            className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#E5E7E5] bg-white px-4 text-sm font-semibold text-[#252C30] transition hover:bg-[#F3F4F2]"
          >
            <Layers3 className="size-4" />
            Add category
          </Link>
          <Link
            href="/admin/skills/new"
            className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white transition hover:bg-[#115E59]"
          >
            <Plus className="size-4" />
            Add skill or tool
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E5E7E5] bg-white p-5">
          <p className="text-sm text-[#6B7280]">Categories</p>
          <p className="mt-2 text-3xl font-semibold tabular-nums text-[#252C30]">
            {categories.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E5E7E5] bg-white p-5">
          <p className="text-sm text-[#6B7280]">Total skills and tools</p>
          <p className="mt-2 text-3xl font-semibold tabular-nums text-[#252C30]">
            {allSkills.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E5E7E5] bg-white p-5">
          <p className="text-sm text-[#6B7280]">Published</p>
          <p className="mt-2 text-3xl font-semibold tabular-nums text-[#0F766E]">
            {publishedCount}
          </p>
          <p className="mt-1 text-xs text-[#9CA3AF]">
            {allSkills.length - publishedCount} unpublished
          </p>
        </div>
      </div>

      {!toolsCategory && (
        <div className="flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-[#252C30]">
              Tools & Applications category not created
            </h2>
            <p className="mt-1 text-sm leading-6 text-[#6B7280]">
              Create this category to manage the applications displayed in the
              dedicated tools section on the public About page.
            </p>
          </div>
          <Link
            href="/admin/skills/categories/new?type=tools"
            className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white hover:bg-[#115E59]"
          >
            Create tools category
          </Link>
        </div>
      )}

      {categories.length === 0 ? (
        <section className="rounded-2xl border border-[#E5E7E5] bg-white px-6 py-16 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#E8F3F1] text-[#0F766E]">
            <Layers3 className="size-5" />
          </div>
          <h2 className="mt-4 font-semibold text-[#252C30]">
            No capability categories yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#6B7280]">
            Create a category first, then add the individual competencies or
            applications that belong to it.
          </p>
          <Link
            href="/admin/skills/categories/new"
            className="mt-5 inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white hover:bg-[#115E59]"
          >
            <Plus className="size-4" />
            Create first category
          </Link>
        </section>
      ) : (
        <div className="space-y-5">
          {categories.map((category) => {
            const isTools =
              category.name.trim().toLowerCase() === TOOLS_CATEGORY.toLowerCase();
            const categoryPublished = category.skills.filter(
              (skill) => skill.isPublished,
            ).length;

            return (
              <section
                key={category.id}
                className="overflow-hidden rounded-2xl border border-[#E5E7E5] bg-white"
              >
                <div className="flex flex-col gap-4 border-b border-[#E5E7E5] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-semibold text-[#252C30]">
                        {category.name}
                      </h2>
                      {isTools && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#252C30] px-2.5 py-1 text-xs font-medium text-white">
                          <Wrench className="size-3" />
                          Public tools section
                        </span>
                      )}
                    </div>
                    {category.description && (
                      <p className="mt-1 text-sm leading-6 text-[#6B7280]">
                        {category.description}
                      </p>
                    )}
                    <p className="mt-2 text-xs text-[#9CA3AF]">
                      {category.skills.length} items · {categoryPublished} published
                      · Display order: {category.sortOrder}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <Link
                      href={`/admin/skills/categories/${category.id}/edit`}
                      className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[#E5E7E5] px-3 text-sm font-medium text-[#4B5563] transition hover:bg-[#F3F4F2]"
                    >
                      <Pencil className="size-4" />
                      Edit category
                    </Link>
                    <DeleteSkillCategoryButton
                      categoryId={category.id}
                      categoryName={category.name}
                      skillCount={category.skills.length}
                      protectedCategory={isTools}
                    />
                  </div>
                </div>

                {category.skills.length === 0 ? (
                  <div className="px-6 py-8 text-center">
                    <p className="text-sm text-[#6B7280]">
                      No items in this category yet.
                    </p>
                    <Link
                      href={`/admin/skills/new?categoryId=${category.id}`}
                      className="mt-3 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#0F766E] hover:text-[#115E59]"
                    >
                      <Plus className="size-4" />
                      Add first item
                    </Link>
                  </div>
                ) : (
                  <div className="divide-y divide-[#E5E7E5]">
                    {category.skills.map((skill) => (
                      <article
                        key={skill.id}
                        className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-semibold text-[#252C30]">
                              {skill.name}
                            </h3>
                            {skill.isPublished ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F3F1] px-2 py-1 text-xs font-medium text-[#0F766E]">
                                <Eye className="size-3" />
                                Published
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#F3F4F2] px-2 py-1 text-xs font-medium text-[#6B7280]">
                                <EyeOff className="size-3" />
                                Draft
                              </span>
                            )}
                          </div>
                          {skill.description && (
                            <p className="mt-1 text-sm leading-6 text-[#6B7280]">
                              {skill.description}
                            </p>
                          )}
                          <p className="mt-1 text-xs text-[#9CA3AF]">
                            {skill.proficiency
                              ? `${skill.proficiency} · `
                              : ""}
                            Display order: {skill.sortOrder}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <Link
                            href={`/admin/skills/${skill.id}/edit`}
                            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[#E5E7E5] px-3 text-sm font-medium text-[#4B5563] transition hover:bg-[#F3F4F2]"
                          >
                            <Pencil className="size-4" />
                            Edit
                          </Link>
                          <DeleteSkillButton
                            skillId={skill.id}
                            skillName={skill.name}
                          />
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
