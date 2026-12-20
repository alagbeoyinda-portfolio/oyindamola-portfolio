import Link from "next/link";
import {
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  FileText,
  FolderOpen,
  Pencil,
  Search,
  SlidersHorizontal,
} from "lucide-react";

import { prisma } from "@/lib/prisma";
import { DeleteProjectButton } from "@/components/admin/delete-project-button";

export const metadata = {
  title: "Projects | Portfolio CMS",
  robots: {
    index: false,
    follow: false,
  },
};

const publicationStatuses = ["DRAFT", "PUBLISHED", "ARCHIVED"] as const;
const projectStatuses = [
  "PLANNING",
  "IN_PROGRESS",
  "ON_HOLD",
  "COMPLETED",
  "ARCHIVED",
] as const;

type PublicationStatus = (typeof publicationStatuses)[number];
type ProjectStatus = (typeof projectStatuses)[number];

function isPublicationStatus(
  value: string | undefined,
): value is PublicationStatus {
  return publicationStatuses.some((status) => status === value);
}

function isProjectStatus(value: string | undefined): value is ProjectStatus {
  return projectStatuses.some((status) => status === value);
}

function humanise(value: string) {
  return value
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function formatDate(date: Date | null) {
  if (!date) return "Not specified";

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function publicationStyle(status: PublicationStatus) {
  switch (status) {
    case "PUBLISHED":
      return "bg-emerald-50 text-emerald-700";
    case "ARCHIVED":
      return "bg-gray-100 text-gray-600";
    default:
      return "bg-amber-50 text-amber-700";
  }
}

function projectStatusStyle(status: ProjectStatus) {
  switch (status) {
    case "COMPLETED":
      return "bg-emerald-50 text-emerald-700";
    case "IN_PROGRESS":
      return "bg-blue-50 text-blue-700";
    case "ON_HOLD":
      return "bg-amber-50 text-amber-700";
    case "ARCHIVED":
      return "bg-gray-100 text-gray-600";
    default:
      return "bg-purple-50 text-purple-700";
  }
}

type ProjectsPageProps = {
  searchParams: Promise<{
    q?: string;
    publication?: string;
    status?: string;
  }>;
};

export default async function ProjectsPage({
  searchParams,
}: ProjectsPageProps) {
  const params = await searchParams;

  const query = params.q?.trim().slice(0, 100) ?? "";
  const publication = isPublicationStatus(params.publication)
    ? params.publication
    : undefined;
  const status = isProjectStatus(params.status) ? params.status : undefined;

  const where = {
    ...(query
      ? {
          OR: [
            { title: { contains: query, mode: "insensitive" as const } },
            { summary: { contains: query, mode: "insensitive" as const } },
            { organisation: { contains: query, mode: "insensitive" as const } },
            { category: { contains: query, mode: "insensitive" as const } },
          ],
        }
      : {}),
    ...(publication ? { publication } : {}),
    ...(status ? { status } : {}),
  };

  const [projects, totalProjects, publishedProjects, draftProjects] =
    await Promise.all([
      prisma.project.findMany({
        where,
        select: {
          id: true,
          title: true,
          slug: true,
          summary: true,
          category: true,
          organisation: true,
          status: true,
          publication: true,
          featured: true,
          startDate: true,
          endDate: true,
          updatedAt: true,
          coverImage: {
            select: {
              secureUrl: true,
              altText: true,
            },
          },
        },
        orderBy: [{ sortOrder: "asc" }, { updatedAt: "desc" }],
      }),
      prisma.project.count(),
      prisma.project.count({ where: { publication: "PUBLISHED" } }),
      prisma.project.count({ where: { publication: "DRAFT" } }),
    ]);

  const hasFilters = Boolean(query || publication || status);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-sm font-semibold text-[#0F766E]">
            CONTENT MANAGEMENT
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[#252C30]">
            Projects
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#6B7280]">
            Manage your portfolio projects, update their details and control
            what visitors can see.
          </p>
        </div>

        <Link
          href="/admin/projects/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#115E59]"
        >
          <BriefcaseBusiness className="size-4" />
          Create project
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <SummaryCard
          label="All projects"
          value={totalProjects}
          icon={<FolderOpen className="size-5" />}
          description="Total records in your portfolio"
        />
        <SummaryCard
          label="Published"
          value={publishedProjects}
          icon={<CheckCircle2 className="size-5" />}
          description="Visible on the public website"
        />
        <SummaryCard
          label="Drafts"
          value={draftProjects}
          icon={<FileText className="size-5" />}
          description="Not yet published"
        />
      </div>

      <section className="overflow-hidden rounded-2xl border border-[#E5E7E5] bg-white">
        <div className="border-b border-[#E5E7E5] p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-2">
            <SlidersHorizontal className="size-4 text-[#0F766E]" />
            <h2 className="font-semibold text-[#252C30]">
              Find and filter projects
            </h2>
          </div>

          <form
            action="/admin/projects"
            method="GET"
            className="grid gap-3 md:grid-cols-[minmax(0,1fr)_190px_190px_auto_auto]"
          >
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                type="search"
                name="q"
                defaultValue={query}
                placeholder="Search title, summary or organisation..."
                className="h-11 w-full rounded-lg border border-[#E5E7E5] bg-white pl-10 pr-3 text-sm text-[#252C30] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
              />
            </div>

            <select
              name="publication"
              defaultValue={publication ?? ""}
              aria-label="Filter by publication status"
              className="h-11 rounded-lg border border-[#E5E7E5] bg-white px-3 text-sm text-[#252C30] outline-none focus:border-[#0F766E]"
            >
              <option value="">All publication statuses</option>
              {publicationStatuses.map((item) => (
                <option key={item} value={item}>
                  {humanise(item)}
                </option>
              ))}
            </select>

            <select
              name="status"
              defaultValue={status ?? ""}
              aria-label="Filter by project status"
              className="h-11 rounded-lg border border-[#E5E7E5] bg-white px-3 text-sm text-[#252C30] outline-none focus:border-[#0F766E]"
            >
              <option value="">All project statuses</option>
              {projectStatuses.map((item) => (
                <option key={item} value={item}>
                  {humanise(item)}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="h-11 cursor-pointer rounded-lg bg-[#0F766E] px-5 text-sm font-semibold text-white transition hover:bg-[#115E59]"
            >
              Apply
            </button>

            <Link
              href="/admin/projects"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-[#E5E7E5] px-4 text-sm font-medium text-[#6B7280] transition hover:bg-[#F7F7F4] hover:text-[#252C30]"
            >
              Clear
            </Link>
          </form>
        </div>

        <div className="flex items-center justify-between gap-3 px-5 py-4 sm:px-6">
          <p className="text-sm font-medium text-[#252C30]">
            {projects.length} {projects.length === 1 ? "project" : "projects"}{" "}
            found
          </p>
          {hasFilters && (
            <p className="text-xs text-[#6B7280]">
              Filtered from {totalProjects} total
            </p>
          )}
        </div>

        {projects.length === 0 ? (
          <div className="border-t border-[#E5E7E5] px-5 py-16 text-center sm:px-6">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#F0F5F3] text-[#0F766E]">
              {hasFilters ? (
                <Search className="size-5" />
              ) : (
                <FolderOpen className="size-5" />
              )}
            </div>
            <h3 className="mt-4 font-semibold text-[#252C30]">
              {hasFilters ? "No matching projects" : "No projects yet"}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#6B7280]">
              {hasFilters
                ? "Try changing your search terms or clearing the filters."
                : "Your project records will appear here after you create your first project."}
            </p>
            {hasFilters && (
              <Link
                href="/admin/projects"
                className="mt-5 inline-flex text-sm font-semibold text-[#0F766E] hover:underline"
              >
                Clear all filters
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto border-t border-[#E5E7E5]">
            <table className="w-full min-w-212.5 text-left">
              <thead className="bg-[#FAFAF8]">
                <tr className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
                  <th className="px-6 py-4">Project</th>
                  <th className="px-4 py-4">Project status</th>
                  <th className="px-4 py-4">Publication</th>
                  <th className="px-4 py-4">Period</th>
                  <th className="px-6 py-4 text-right">Last updated</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7E5]">
                {projects.map((project) => (
                  <tr
                    key={project.id}
                    className="transition hover:bg-[#FAFAF8]"
                  >
                    <td className="max-w-md px-6 py-5">
                      <div className="flex items-start gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#F0F5F3] text-[#0F766E]">
                          <BriefcaseBusiness className="size-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-[#252C30]">
                            {project.title}
                          </p>
                          <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#6B7280]">
                            {project.summary}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#6B7280]">
                            {project.category && (
                              <span>{project.category}</span>
                            )}
                            {project.organisation && (
                              <>
                                {project.category && <span>·</span>}
                                <span>{project.organisation}</span>
                              </>
                            )}
                            {project.featured && (
                              <span className="rounded-full bg-[#F5F0E7] px-2 py-0.5 font-medium text-[#8A6B3F]">
                                Featured
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-5">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${projectStatusStyle(project.status)}`}
                      >
                        {humanise(project.status)}
                      </span>
                    </td>
                    <td className="px-4 py-5">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${publicationStyle(project.publication)}`}
                      >
                        {humanise(project.publication)}
                      </span>
                    </td>
                    <td className="px-4 py-5 text-xs leading-5 text-[#6B7280]">
                      <p>{formatDate(project.startDate)}</p>
                      <p>
                        {project.endDate
                          ? `to ${formatDate(project.endDate)}`
                          : project.startDate
                            ? "Ongoing / no end date"
                            : ""}
                      </p>
                    </td>
                    <td className="px-6 py-5 text-right text-xs text-[#6B7280]">
                      <span className="inline-flex items-center justify-end gap-1.5">
                        <Clock3 className="size-3.5" />
                        {formatDate(project.updatedAt)}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/projects/${project.id}/edit`}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7E5] px-3 py-2 text-xs font-semibold text-[#252C30] transition hover:border-[#0F766E] hover:bg-[#F0F5F3] hover:text-[#0F766E]"
                        >
                          <Pencil className="size-3.5" />
                          Edit
                        </Link>
                        <DeleteProjectButton
                          projectId={project.id}
                          projectTitle={project.title}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

function SummaryCard({
  label,
  value,
  icon,
  description,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-[#E5E7E5] bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-[#6B7280]">{label}</p>
        <span className="flex size-9 items-center justify-center rounded-lg bg-[#F0F5F3] text-[#0F766E]">
          {icon}
        </span>
      </div>
      <p className="mt-4 text-3xl font-bold tracking-tight text-[#252C30]">
        {value}
      </p>
      <p className="mt-1 text-xs text-[#9CA3AF]">{description}</p>
    </div>
  );
}
