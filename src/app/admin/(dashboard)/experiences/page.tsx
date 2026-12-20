import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { BriefcaseBusiness, Plus, Pencil, Eye, EyeOff } from "lucide-react";

import { prisma } from "@/lib/prisma";
import { DeleteExperienceButton } from "@/components/admin/delete-experience-button";

export const metadata: Metadata = {
  title: "Experience | Admin",
  robots: { index: false, follow: false },
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export default async function ExperiencesAdminPage() {
  await connection();
  const experiences = await prisma.experience.findMany({
    orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
  });

  const publishedCount = experiences.filter((item) => item.isPublished).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#0F766E]">Portfolio content</p>
          <h1 className="mt-1 text-2xl font-semibold text-[#252C30] sm:text-3xl">
            Employment experience
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#6B7280]">
            Manage professional roles displayed in the public employment history.
            Project engagements remain in the separate Technology Projects section.
          </p>
        </div>

        <Link
          href="/admin/experiences/new"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 text-sm font-semibold text-white transition hover:bg-[#115E59]"
        >
          <Plus className="size-4" />
          Add experience
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E5E7E5] bg-white p-5">
          <p className="text-sm text-[#6B7280]">Total roles</p>
          <p className="mt-2 text-3xl font-semibold tabular-nums text-[#252C30]">
            {experiences.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E5E7E5] bg-white p-5">
          <p className="text-sm text-[#6B7280]">Published</p>
          <p className="mt-2 text-3xl font-semibold tabular-nums text-[#0F766E]">
            {publishedCount}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E5E7E5] bg-white p-5">
          <p className="text-sm text-[#6B7280]">Drafts</p>
          <p className="mt-2 text-3xl font-semibold tabular-nums text-[#252C30]">
            {experiences.length - publishedCount}
          </p>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-[#E5E7E5] bg-white">
        <div className="border-b border-[#E5E7E5] px-5 py-4 sm:px-6">
          <h2 className="font-semibold text-[#252C30]">All employment records</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Published records appear in the public employment timeline.
          </p>
        </div>

        {experiences.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#E8F3F1] text-[#0F766E]">
              <BriefcaseBusiness className="size-5" />
            </div>
            <h3 className="mt-4 font-semibold text-[#252C30]">
              No employment records yet
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#6B7280]">
              Add the verified employment history to manage what appears on the
              public portfolio.
            </p>
            <Link
              href="/admin/experiences/new"
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white hover:bg-[#115E59]"
            >
              <Plus className="size-4" />
              Add first experience
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-[#E5E7E5]">
            {experiences.map((experience) => (
              <article
                key={experience.id}
                className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-[#252C30]">
                      {experience.jobTitle}
                    </h3>
                    {experience.isPublished ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F3F1] px-2.5 py-1 text-xs font-medium text-[#0F766E]">
                        <Eye className="size-3" />
                        Published
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F3F4F2] px-2.5 py-1 text-xs font-medium text-[#6B7280]">
                        <EyeOff className="size-3" />
                        Draft
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-[#596368]">
                    {experience.organisation}
                  </p>
                  <p className="mt-2 text-xs text-[#9CA3AF]">
                    {formatDate(experience.startDate)} –{" "}
                    {experience.endDate ? formatDate(experience.endDate) : "Present"}
                    {experience.location ? ` · ${experience.location}` : ""}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Link
                    href={`/admin/experiences/${experience.id}/edit`}
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E5E7E5] px-3 text-sm font-medium text-[#4B5563] transition hover:bg-[#F3F4F2]"
                  >
                    <Pencil className="size-4" />
                    Edit
                  </Link>
                  <DeleteExperienceButton
                    experienceId={experience.id}
                    jobTitle={experience.jobTitle}
                  />
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
