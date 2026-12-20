import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import {
  GraduationCap,
  Plus,
  Pencil,
  Eye,
  EyeOff,
} from "lucide-react";

import { prisma } from "@/lib/prisma";
import { DeleteEducationButton } from "@/components/admin/delete-education-button";

export const metadata: Metadata = {
  title: "Education | Admin",
  robots: { index: false, follow: false },
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function formatPeriod(startDate: Date | null, endDate: Date | null) {
  if (!startDate && !endDate) return "Study period not specified";
  if (!startDate) return `Until ${formatDate(endDate!)}`;
  if (!endDate) return `From ${formatDate(startDate)}`;
  return `${formatDate(startDate)} – ${formatDate(endDate)}`;
}

export default async function EducationAdminPage() {
  await connection();

  const records = await prisma.education.findMany({
    orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
  });

  const publishedCount = records.filter((record) => record.isPublished).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#0F766E]">
            Portfolio content
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-[#252C30] sm:text-3xl">
            Education
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#6B7280]">
            Manage verified academic qualifications displayed in the About
            section of the public portfolio.
          </p>
        </div>

        <Link
          href="/admin/education/new"
          className="inline-flex h-11 cursor-pointer shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 text-sm font-semibold text-white transition hover:bg-[#115E59]"
        >
          <Plus className="size-4" />
          Add education
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E5E7E5] bg-white p-5">
          <p className="text-sm text-[#6B7280]">Total records</p>
          <p className="mt-2 text-3xl font-semibold tabular-nums text-[#252C30]">
            {records.length}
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
            {records.length - publishedCount}
          </p>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-[#E5E7E5] bg-white">
        <div className="border-b border-[#E5E7E5] px-5 py-4 sm:px-6">
          <h2 className="font-semibold text-[#252C30]">
            Academic records
          </h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Only published records appear in the public About section.
          </p>
        </div>

        {records.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#E8F3F1] text-[#0F766E]">
              <GraduationCap className="size-5" />
            </div>
            <h3 className="mt-4 font-semibold text-[#252C30]">
              No education records yet
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#6B7280]">
              Add verified academic qualifications to manage what appears in
              the public portfolio.
            </p>
            <Link
              href="/admin/education/new"
              className="mt-5 inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white transition hover:bg-[#115E59]"
            >
              <Plus className="size-4" />
              Add first education record
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-[#E5E7E5]">
            {records.map((record) => (
              <article
                key={record.id}
                className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-[#252C30]">
                      {record.qualification}
                    </h3>

                    {record.isPublished ? (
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
                    {record.institution}
                    {record.course ? ` · ${record.course}` : ""}
                  </p>

                  <p className="mt-2 text-xs text-[#9CA3AF]">
                    {formatPeriod(record.startDate, record.endDate)}
                    <span className="ml-2">· Display order: {record.sortOrder}</span>
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Link
                    href={`/admin/education/${record.id}/edit`}
                    className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[#E5E7E5] px-3 text-sm font-medium text-[#4B5563] transition hover:bg-[#F3F4F2]"
                  >
                    <Pencil className="size-4" />
                    Edit
                  </Link>

                  <DeleteEducationButton
                    educationId={record.id}
                    qualification={record.qualification}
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
