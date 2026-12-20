import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Layers3,
  Target,
  Users,
  Wrench,
} from "lucide-react";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { prisma } from "@/lib/prisma";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

async function getPublishedProject(slug: string) {
  return prisma.project.findFirst({
    where: {
      slug,
      publication: "PUBLISHED",
    },
    select: {
      id: true,
      title: true,
      slug: true,
      summary: true,
      description: true,
      role: true,
      organisation: true,
      category: true,
      context: true,
      objectives: true,
      responsibilities: true,
      team: true,
      methodology: true,
      tools: true,
      challenges: true,
      deliverables: true,
      outcomes: true,
      lessonsLearned: true,
      liveUrl: true,
      repositoryUrl: true,
      caseStudyUrl: true,
      startDate: true,
      endDate: true,
      status: true,
      featured: true,
      coverImage: {
        select: {
          secureUrl: true,
          altText: true,
        },
      },
      images: {
        orderBy: {
          sortOrder: "asc",
        },
        select: {
          id: true,
          altText: true,
          mediaAsset: {
            select: {
              secureUrl: true,
              altText: true,
            },
          },
        },
      },
    },
  });
}

function formatDate(date: Date | null) {
  if (!date) return null;

  return new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatDateRange(start: Date | null, end: Date | null) {
  const formattedStart = formatDate(start);
  const formattedEnd = formatDate(end);

  if (!formattedStart && !formattedEnd) return null;
  if (formattedStart && formattedEnd) {
    return `${formattedStart} – ${formattedEnd}`;
  }

  if (formattedStart) return `${formattedStart} – Present`;
  return formattedEnd;
}

function ContentSection({
  title,
  content,
  icon,
}: {
  title: string;
  content: string | null;
  icon?: React.ReactNode;
}) {
  if (!content?.trim()) return null;

  return (
    <section className="border-t border-[#252C30]/10 py-10">
      <div className="grid gap-5 md:grid-cols-[220px_1fr] md:gap-10">
        <div className="flex items-center gap-3">
          {icon && <span className="text-[#0F766E]">{icon}</span>}
          <h2 className="font-(family-name:--font-heading) text-xl text-[#252C30]">
            {title}
          </h2>
        </div>

        <div className="max-w-3xl whitespace-pre-line text-base leading-8 text-[#252C30]/75">
          {content}
        </div>
      </div>
    </section>
  );
}

function ListSection({
  title,
  items,
  icon,
}: {
  title: string;
  items: string[];
  icon?: React.ReactNode;
}) {
  if (!items.length) return null;

  return (
    <section className="border-t border-[#252C30]/10 py-10">
      <div className="grid gap-5 md:grid-cols-[220px_1fr] md:gap-10">
        <div className="flex items-center gap-3">
          {icon && <span className="text-[#0F766E]">{icon}</span>}
          <h2 className="font-(family-name:--font-heading) text-xl text-[#252C30]">
            {title}
          </h2>
        </div>

        <ul className="max-w-3xl space-y-4">
          {items.map((item, index) => (
            <li
              key={`${title}-${index}`}
              className="flex gap-3 text-base leading-7 text-[#252C30]/75"
            >
              <CheckCircle2
                size={19}
                className="mt-1 shrink-0 text-[#0F766E]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProject(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: project.coverImage?.secureUrl
        ? [project.coverImage.secureUrl]
        : [],
    },
  };
}

async function ProjectCaseStudyContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getPublishedProject(slug);

  if (!project) {
    notFound();
  }

  const projectPeriod = formatDateRange(project.startDate, project.endDate);

  const galleryImages = project.images.filter(
    (image) => image.mediaAsset.secureUrl,
  );

  const coverImage = project.coverImage;

  return (
    <>
      <SiteHeader />

      <main className="min-h-screen bg-[#F7F7F4]">
        {/* Project introduction */}
        <section className="mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 lg:px-12 lg:pb-16 lg:pt-24">
          <Link
            href="/projects"
            className="mb-12 inline-flex items-center gap-2 text-sm font-medium text-[#252C30]/65 transition-colors hover:text-[#0F766E]"
          >
            <ArrowLeft size={17} />
            Back to Projects
          </Link>

          <div className="max-w-4xl">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              {project.category && (
                <span className="rounded-full bg-[#0F766E]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                  {project.category}
                </span>
              )}

              {project.featured && (
                <span className="rounded-full border border-[#C5A77D]/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#806B49]">
                  Featured Project
                </span>
              )}
            </div>

            <h1 className="font-(family-name:--font-heading) text-4xl leading-[1.12] tracking-tight text-[#252C30] sm:text-5xl lg:text-7xl">
              {project.title}
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-8 text-[#252C30]/65 sm:text-xl sm:leading-9">
              {project.summary}
            </p>
          </div>

          {(project.liveUrl || project.repositoryUrl || project.caseStudyUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Open live project in a new tab" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#115E59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2">
                  View Live Project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.repositoryUrl && (
                <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" aria-label="Open source code in a new tab" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#252C30]/20 px-5 py-3 text-sm font-semibold text-[#252C30] transition hover:border-[#0F766E] hover:text-[#0F766E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2">
                  View Source Code <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.caseStudyUrl && (
                <a href={project.caseStudyUrl} target="_blank" rel="noopener noreferrer" aria-label="Open case study in a new tab" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#252C30]/20 px-5 py-3 text-sm font-semibold text-[#252C30] transition hover:border-[#0F766E] hover:text-[#0F766E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2">
                  View Case Study <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          {/* Project information */}
          <div className="mt-12 grid gap-7 border-y border-[#252C30]/10 py-7 sm:grid-cols-2 lg:grid-cols-4">
            {project.role && (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#252C30]/45">
                  Role
                </p>
                <p className="text-sm font-medium text-[#252C30]">
                  {project.role}
                </p>
              </div>
            )}

            {project.organisation && (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#252C30]/45">
                  Organisation
                </p>
                <p className="text-sm font-medium text-[#252C30]">
                  {project.organisation}
                </p>
              </div>
            )}

            {projectPeriod && (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#252C30]/45">
                  Project Period
                </p>
                <p className="flex items-center gap-2 text-sm font-medium text-[#252C30]">
                  <CalendarDays size={16} className="text-[#0F766E]" />
                  {projectPeriod}
                </p>
              </div>
            )}

            {project.status && (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#252C30]/45">
                  Status
                </p>
                <p className="text-sm font-medium capitalize text-[#252C30]">
                  {project.status.replaceAll("_", " ").toLowerCase()}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Cover image */}
        {coverImage?.secureUrl && (
          <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#252C30]/5">
              <Image
                src={coverImage.secureUrl}
                alt={
                  coverImage.altText?.trim() || `${project.title} project cover`
                }
                fill
                priority
                unoptimized
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
            </div>
          </section>
        )}

        {/* Project narrative */}
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_280px] lg:gap-20">
            <div className="min-w-0">
              <div className="mb-12 max-w-3xl">
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
                  Project Overview
                </p>

                <h2 className="mb-6 font-(family-name:--font-heading) text-3xl leading-tight text-[#252C30] sm:text-4xl">
                  The story behind the work
                </h2>

                {project.description ? (
                  <div className="whitespace-pre-line text-base leading-8 text-[#252C30]/75 sm:text-lg sm:leading-9">
                    {project.description}
                  </div>
                ) : (
                  <p className="text-base leading-8 text-[#252C30]/75">
                    {project.summary}
                  </p>
                )}
              </div>

              <ContentSection title="Context" content={project.context} />

              <ContentSection
                title="Objectives"
                content={project.objectives}
                icon={<Target size={19} />}
              />

              <ListSection
                title="Responsibilities"
                items={project.responsibilities}
                icon={<CheckCircle2 size={19} />}
              />

              <ContentSection
                title="Methodology"
                content={project.methodology}
                icon={<Layers3 size={19} />}
              />

              <ContentSection title="Challenges" content={project.challenges} />

              <ContentSection
                title="Deliverables"
                content={project.deliverables}
              />

              <ContentSection
                title="Outcomes"
                content={project.outcomes}
                icon={<CheckCircle2 size={19} />}
              />

              <ContentSection
                title="Lessons Learned"
                content={project.lessonsLearned}
              />
            </div>

            {/* Project sidebar */}
            <aside className="h-fit space-y-8 rounded-2xl border border-[#252C30]/10 bg-white p-7 lg:sticky lg:top-28">
              {project.team && (
                <div>
                  <div className="mb-3 flex items-center gap-2 text-[#0F766E]">
                    <Users size={18} />
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em]">
                      Team
                    </h3>
                  </div>
                  <p className="text-sm leading-7 text-[#252C30]/75">
                    {project.team}
                  </p>
                </div>
              )}

              {project.tools.length > 0 && (
                <div>
                  <div className="mb-4 flex items-center gap-2 text-[#0F766E]">
                    <Wrench size={18} />
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em]">
                      Tools & Technologies
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full bg-[#F7F7F4] px-3 py-2 text-xs font-medium text-[#252C30]/75"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {projectPeriod && (
                <div>
                  <div className="mb-3 flex items-center gap-2 text-[#0F766E]">
                    <Clock3 size={18} />
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em]">
                      Timeline
                    </h3>
                  </div>
                  <p className="text-sm leading-7 text-[#252C30]/75">
                    {projectPeriod}
                  </p>
                </div>
              )}

              {!project.team &&
                project.tools.length === 0 &&
                !projectPeriod && (
                  <p className="text-sm leading-7 text-[#252C30]/60">
                    More project information will be added here.
                  </p>
                )}
            </aside>
          </div>
        </section>

        {/* Project gallery */}
        {galleryImages.length > 0 && (
          <section className="border-t border-[#252C30]/10 bg-white py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
              <div className="mb-10 max-w-2xl">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
                  Visual Documentation
                </p>
                <h2 className="font-(family-name:--font-heading) text-3xl text-[#252C30] sm:text-4xl">
                  Project Gallery
                </h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {galleryImages.map((image, index) => (
                  <div
                    key={image.id}
                    className={`relative overflow-hidden rounded-xl bg-[#F7F7F4] ${
                      index === 0 ? "aspect-16/10 sm:col-span-2" : "aspect-4/3"
                    }`}
                  >
                    <Image
                      src={image.mediaAsset.secureUrl}
                      alt={
                        image.altText?.trim() ||
                        image.mediaAsset.altText?.trim() ||
                        `${project.title} gallery image ${index + 1}`
                      }
                      fill
                      unoptimized
                      sizes={
                        index === 0
                          ? "(max-width: 640px) 100vw, 1280px"
                          : "(max-width: 640px) 100vw, 50vw"
                      }
                      className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Return link */}
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 text-sm font-semibold text-[#0F766E] transition-colors hover:text-[#252C30]"
          >
            <ArrowLeft
              size={18}
              className="transition-transform group-hover:-translate-x-1"
            />
            Explore more projects
          </Link>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

function ProjectCaseStudyLoading() {
  return (
    <main className="min-h-screen bg-[#F7F7F4]">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
        <div className="h-4 w-32 animate-pulse rounded bg-[#252C30]/10" />
        <div className="mt-10 h-12 max-w-2xl animate-pulse rounded bg-[#252C30]/10" />
        <div className="mt-6 h-6 max-w-xl animate-pulse rounded bg-[#252C30]/10" />
        <div className="mt-16 aspect-video animate-pulse rounded-2xl bg-[#252C30]/10" />
      </div>
    </main>
  );
}

export default function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectCaseStudyLoading />}>
      <ProjectCaseStudyContent params={params} />
    </Suspense>
  );
}