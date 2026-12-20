import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import {
  Plus,
  Layers3,
  Pencil,
  Clock3,
  CheckCircle2,
  PauseCircle,
} from "lucide-react";

import { prisma } from "@/lib/prisma";
import { DeleteTechnologyProjectButton } from "@/components/admin/delete-technology-project-button";

export const metadata: Metadata = {
  title: "Technology Projects | Admin",
  robots: { index: false, follow: false },
};

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function formatPeriod(startDate: Date, endDate: Date | null): string {
  return `${formatDate(startDate)} – ${endDate ? formatDate(endDate) : "Present"}`;
}

const statusDetails = {
  IN_PROGRESS: {
    label: "In Progress",
    icon: Clock3,
    className: "bg-amber-50 text-amber-700",
  },
  COMPLETED: {
    label: "Completed",
    icon: CheckCircle2,
    className: "bg-teal-50 text-teal-700",
  },
  ON_HOLD: {
    label: "On Hold",
    icon: PauseCircle,
    className: "bg-[#F3F4F2] text-[#6B7280]",
  },
};

export default async function TechnologyProjectsAdminPage() {
  await connection();

  const projects = await prisma.technologyProject.findMany({
    orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
  });

  const publishedCount = projects.filter((project) => project.isPublished).length;
  const draftCount = projects.length - publishedCount;

  return (
    <div className="space-y-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#0F766E]">Portfolio content</p>
          <h1 className="mt-1 text-2xl font-semibold text-[#252C30] sm:text-3xl">
            Technology projects
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#6B7280]">
            Manage product, technology and digital delivery projects.
          </p>
        </div>

        <Link
          href="/admin/technology-projects/new"
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 self-start rounded-lg bg-[#0F766E] px-5 text-sm font-semibold text-white transition hover:bg-[#115E59]"
        >
          <Plus className="size-4" />
          Add project
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total projects", value: projects.length },
          { label: "Published", value: publishedCount },
          { label: "Drafts", value: draftCount },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-[#E5E7E5] bg-white p-5">
            <p className="text-sm text-[#6B7280]">{item.label}</p>
            <p className="mt-2 text-3xl font-semibold text-[#252C30]">{item.value}</p>
          </div>
        ))}
      </div>

      {projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D1D5D1] bg-white px-6 py-16 text-center">
          <Layers3 className="mx-auto size-10 text-[#9CA3AF]" />
          <h2 className="mt-4 text-lg font-semibold text-[#252C30]">
            No technology projects yet
          </h2>
          <p className="mt-2 text-sm text-[#6B7280]">
            Add a project to start building this section of the portfolio.
          </p>
          <Link
            href="/admin/technology-projects/new"
            className="mt-5 inline-flex h-10 cursor-pointer items-center rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white hover:bg-[#115E59]"
          >
            Add your first project
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((project) => {
            const status = statusDetails[project.status];
            const StatusIcon = status.icon;

            return (
              <article
                key={project.id}
                className="rounded-2xl border border-[#E5E7E5] bg-white p-5 sm:p-6"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${status.className}`}>
                        <StatusIcon className="size-3.5" />
                        {status.label}
                      </span>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        project.isPublished
                          ? "bg-teal-50 text-teal-700"
                          : "bg-[#F3F4F2] text-[#6B7280]"
                      }`}>
                        {project.isPublished ? "Published" : "Draft"}
                      </span>
                    </div>

                    <h2 className="mt-4 text-xl font-semibold text-[#252C30]">
                      {project.name}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-[#0F766E]">
                      {project.role}
                    </p>
                    {project.organisation && (
                      <p className="mt-1 text-sm text-[#6B7280]">
                        {project.organisation}
                      </p>
                    )}
                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#6B7280]">
                      {project.description}
                    </p>
                    <p className="mt-3 text-xs font-medium text-[#6B7280]">
                      {formatPeriod(project.startDate, project.endDate)}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <Link
                      href={`/admin/technology-projects/${project.id}/edit`}
                      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#E5E7E5] px-3 text-sm font-medium text-[#4B5563] transition hover:bg-[#F3F4F2]"
                    >
                      <Pencil className="size-4" />
                      Edit
                    </Link>
                    <DeleteTechnologyProjectButton
                      projectId={project.id}
                      projectName={project.name}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
