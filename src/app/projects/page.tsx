import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness } from "lucide-react";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { prisma } from "@/lib/prisma";
import { connection } from "next/server";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore selected project management, strategic planning and technology delivery projects by Oyindamola Alagbe.",
};

function ProjectsLoading() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          className="animate-pulse overflow-hidden rounded-[1.75rem] border border-border bg-white"
        >
          <div className="aspect-video bg-charcoal/5" />
          <div className="space-y-4 p-7">
            <div className="h-3 w-24 rounded bg-charcoal/10" />
            <div className="h-7 w-3/4 rounded bg-charcoal/10" />
            <div className="h-3 w-full rounded bg-charcoal/10" />
            <div className="h-3 w-2/3 rounded bg-charcoal/10" />
          </div>
        </div>
      ))}
    </div>
  );
}

async function PublishedProjects() {
    await connection();
  const projects = await prisma.project.findMany({
    where: {
      publication: "PUBLISHED",
    },
    select: {
      id: true,
      title: true,
      slug: true,
      summary: true,
      category: true,
      organisation: true,
      featured: true,
      coverImage: {
        select: {
          secureUrl: true,
          altText: true,
        },
      },
    },
    orderBy: [
      { featured: "desc" },
      { sortOrder: "asc" },
      { publishedAt: "desc" },
    ],
  });

  if (projects.length === 0) {
    return (
      <div className="rounded-[1.75rem] border border-border bg-white px-6 py-20 text-center sm:px-12">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-teal/10 text-teal">
          <BriefcaseBusiness className="size-6" />
        </div>

        <h2 className="mt-6 font-display text-2xl text-charcoal sm:text-3xl">
          Projects are taking shape.
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted-foreground">
          There are no published projects to display just yet. Please check back
          soon to explore the work and experiences featured here.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-7 md:grid-cols-2">
      {projects.map((project, index) => (
        <article
          key={project.id}
          className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-charcoal/6"
        >
          <Link
            href={`/projects/${project.slug}`}
            className="relative block aspect-video overflow-hidden bg-[#F1F2EF]"
            aria-label={`View ${project.title} project`}
          >
            {project.coverImage ? (
              <Image
                src={project.coverImage.secureUrl}
                alt={project.coverImage.altText?.trim() || project.title}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <BriefcaseBusiness className="size-12 text-charcoal/15" />
              </div>
            )}

            {project.featured && (
              <span className="absolute left-5 top-5 rounded-full bg-charcoal px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-champagne">
                Featured project
              </span>
            )}

            <span className="absolute bottom-5 right-5 flex size-10 items-center justify-center rounded-full bg-white text-charcoal opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100">
              <ArrowUpRight className="size-4" />
            </span>
          </Link>

          <div className="flex flex-1 flex-col p-7 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              {project.category && (
                <span className="rounded-full bg-teal/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-teal">
                  {project.category}
                </span>
              )}

              <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                Project {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <h2 className="mt-5 font-display text-2xl leading-tight text-charcoal transition-colors group-hover:text-teal sm:text-3xl">
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </h2>

            {project.organisation && (
              <p className="mt-3 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <BriefcaseBusiness className="size-3.5 text-teal" />
                {project.organisation}
              </p>
            )}

            <p className="mt-5 flex-1 text-sm leading-7 text-muted-foreground">
              {project.summary}
            </p>

            <div className="mt-7 border-t border-border pt-5">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-2 text-xs font-bold text-charcoal transition-colors hover:text-teal"
              >
                Explore project
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader />

      <main className="bg-[#F7F7F4]">
        <section className="relative overflow-hidden border-b border-border bg-white py-24 sm:py-28 lg:py-32">
          <div className="container-main relative">
            <div className="max-w-3xl">
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-8 bg-teal" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">
                  Projects &amp; case studies
                </span>
              </div>

              <h1 className="font-display text-5xl leading-[1.08] tracking-tight text-charcoal sm:text-6xl lg:text-7xl">
                Turning plans into{" "}
                <span className="text-teal">purposeful progress.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-sm leading-8 text-muted-foreground sm:text-base">
                A closer look at projects, initiatives and delivery experiences
                shaped through strategic planning, collaboration, coordination
                and a commitment to meaningful outcomes.
              </p>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full border border-teal/[0.07]" />
          <div className="pointer-events-none absolute -right-12 -top-12 size-56 rounded-full border border-teal/[0.07]" />
        </section>

        <section className="container-main py-20 sm:py-24 lg:py-28">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal">
                The portfolio
              </p>
              <h2 className="mt-3 font-display text-3xl tracking-tight text-charcoal sm:text-4xl">
                Selected projects
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-muted-foreground">
              Explore the context, responsibilities, approach and outcomes
              behind each published project.
            </p>
          </div>

          <Suspense fallback={<ProjectsLoading />}>
            <PublishedProjects />
          </Suspense>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
