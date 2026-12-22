import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Layers3 } from "lucide-react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

function formatProjectDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function formatPeriod(startDate: Date, endDate: Date | null) {
  return `${formatProjectDate(startDate)} – ${
    endDate ? formatProjectDate(endDate) : "Present"
  }`;
}

export async function ProjectsPreview() {
  await connection();

  const [technologyProjects, experiences] = await Promise.all([
    prisma.technologyProject.findMany({
      where: { isPublished: true },
      orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
    }),
    prisma.experience.findMany({
      where: { isPublished: true },
      orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
    }),
  ]);

  const projects = [
    ...technologyProjects.map((project) => ({
      id: `technology-${project.id}`,
      name: project.name,
      type:
        project.deliveryFocus.length > 0
          ? project.deliveryFocus.join(" · ")
          : project.organisation || "Technology project",
      period: formatPeriod(project.startDate, project.endDate),
      description: project.description,
      responsibilities: project.responsibilities,
      category: project.role,
      startDate: project.startDate,
    })),
    ...experiences.map((experience) => ({
      id: `experience-${experience.id}`,
      name: experience.jobTitle,
      type:
        experience.employmentType ||
        experience.organisation ||
        "Professional experience",
      period: formatPeriod(experience.startDate, experience.endDate),
      description: experience.description || "",
      responsibilities:
        experience.responsibilities.length > 0
          ? experience.responsibilities
          : experience.achievements,
      category: "Professional Experience",
      startDate: experience.startDate,
    })),
  ].sort((a, b) => b.startDate.getTime() - a.startDate.getTime());

  return (
    <section className="bg-[#F7F7F4] py-24 sm:py-28 lg:py-32">
      <div className="container-main">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-teal" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">
                Selected work
              </span>
            </div>

            <h2 className="font-display text-4xl leading-[1.15] tracking-tight text-charcoal sm:text-5xl">
              Projects shaped by{" "}
              <span className="text-teal">
                planning and purposeful delivery.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-8 text-muted-foreground sm:text-base">
              A selection of technology project coordination and public-sector
              planning experience, reflecting different environments,
              responsibilities and approaches to delivery.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex w-fit shrink-0 items-center gap-3 text-sm font-bold text-charcoal transition-colors hover:text-teal"
          >
            View all projects
            <span className="flex size-9 items-center justify-center rounded-full border border-border bg-white transition-all hover:border-teal hover:bg-teal hover:text-white">
              <ArrowUpRight className="size-4" />
            </span>
          </Link>
        </div>

        {projects.length > 0 ? (
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => {
              const isFeatured = index === 0;

              return (
                <article
                  key={project.id}
                  className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-charcoal/6 sm:p-9 ${
                    isFeatured
                      ? "border-charcoal bg-charcoal text-white lg:col-span-2 lg:flex-row lg:items-center lg:gap-12"
                      : "self-start border-border bg-white text-charcoal"
                  }`}
                >
                  <div
                    className={`absolute right-7 top-7 font-display text-5xl opacity-10 sm:right-9 sm:top-9 ${
                      isFeatured ? "text-white" : "text-charcoal"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="relative flex flex-1 flex-col">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${
                          isFeatured
                            ? "bg-white/10 text-champagne"
                            : "bg-teal/10 text-teal"
                        }`}
                      >
                        {project.category}
                      </span>
                      <span
                        className={`text-xs ${
                          isFeatured
                            ? "text-white/50"
                            : "text-muted-foreground"
                        }`}
                      >
                        {project.period}
                      </span>
                    </div>

                    <p
                      className={`mt-8 flex items-center gap-2 text-xs font-medium ${
                        isFeatured
                          ? "text-white/50"
                          : "text-muted-foreground"
                      }`}
                    >
                      <BriefcaseBusiness className="size-3.5" />
                      {project.type}
                    </p>

                    <h3
                      className={`mt-3 max-w-xl font-display text-3xl leading-tight sm:text-4xl ${
                        isFeatured ? "text-white" : "text-charcoal"
                      }`}
                    >
                      {project.name}
                    </h3>

                    {project.description && (
                      <p
                        className={`mt-5 max-w-xl text-sm leading-7 ${
                          isFeatured
                            ? "text-white/65"
                            : "text-muted-foreground"
                        }`}
                      >
                        {project.description}
                      </p>
                    )}
                  </div>

                  <div
                    className={`relative rounded-2xl p-6 ${
                      isFeatured
                        ? "mt-8 lg:mt-0 lg:w-[44%] lg:shrink-0"
                        : "mt-8 w-full"
                    } ${isFeatured ? "bg-white/6" : "bg-[#F7F7F4]"}`}
                  >
                    <div className="mb-5 flex items-center gap-2">
                      <Layers3
                        className={`size-4 ${
                          isFeatured ? "text-champagne" : "text-teal"
                        }`}
                      />
                      <span
                        className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                          isFeatured
                            ? "text-white/60"
                            : "text-muted-foreground"
                        }`}
                      >
                        Key responsibilities
                      </span>
                    </div>

                    {project.responsibilities.length > 0 ? (
                      <ul className="space-y-4">
                        {project.responsibilities.map(
                          (responsibility, responsibilityIndex) => (
                            <li
                              key={`${project.id}-responsibility-${responsibilityIndex}`}
                              className={`flex items-start gap-3 text-xs leading-6 ${
                                isFeatured ? "text-white/80" : "text-charcoal/80"
                              }`}
                            >
                              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" />
                              {responsibility}
                            </li>
                          ),
                        )}
                      </ul>
                    ) : (
                      <p
                        className={`text-xs leading-6 ${
                          isFeatured
                            ? "text-white/60"
                            : "text-muted-foreground"
                        }`}
                      >
                        Responsibilities will be updated soon.
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="mt-14 text-sm text-muted-foreground">
            Selected work will be updated soon.
          </p>
        )}
      </div>
    </section>
  );
}
