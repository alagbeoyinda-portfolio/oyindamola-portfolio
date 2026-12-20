import {
  CheckCircle2,
  Clock3,
  Layers3,
  PauseCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { io } from "next/cache";
import { prisma } from "@/lib/prisma";

function formatProjectDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

const statusConfig = {
  IN_PROGRESS: {
    label: "In Progress",
    icon: Clock3,
    className:
      "border border-[#c5a77d]/30 bg-[#c5a77d]/15 text-[#e4cda9] hover:bg-[#c5a77d]/15",
  },
  COMPLETED: {
    label: "Completed",
    icon: CheckCircle2,
    className:
      "border border-teal/30 bg-teal/20 text-teal-foreground hover:bg-teal/20",
  },
  ON_HOLD: {
    label: "On Hold",
    icon: PauseCircle,
    className:
      "border border-white/20 bg-white/10 text-white/80 hover:bg-white/10",
  },
} as const;

export async function TechnologyProjects() {
  await io();

  const technologyProjects = await prisma.technologyProject.findMany({
    where: { isPublished: true },
    orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
  });

  return (
    <section className="section-padding bg-background">
      <div className="container-main">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="mb-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-teal">
              <span className="h-px w-8 bg-teal" />
              Technology & Digital Delivery
            </span>

            <h2 className="font-heading text-4xl leading-tight text-charcoal sm:text-5xl">
              Project experience
            </h2>

            <p className="mt-5 text-base leading-8 text-muted-foreground">
              Applying structured project management, Agile coordination and
              stakeholder communication to technology product development.
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Layers3 size={18} className="text-teal" />
            <span>Selected technology projects</span>
          </div>
        </div>

        {technologyProjects.length > 0 ? (
          <div className="mt-14 space-y-8">
            {technologyProjects.map((project, index) => {
              const status = statusConfig[project.status];
              const StatusIcon = status.icon;
              const period = `${formatProjectDate(project.startDate)} – ${
                project.endDate
                  ? formatProjectDate(project.endDate)
                  : "Present"
              }`;

              return (
                <article
                  key={project.id}
                  className="overflow-hidden rounded-2xl border border-border bg-white"
                >
                  <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
                    <div className="flex flex-col justify-between bg-charcoal p-7 text-white sm:p-10">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                            Project {String(index + 1).padStart(2, "0")}
                          </span>

                          <Badge className={status.className}>
                            <StatusIcon size={12} className="mr-1" />
                            {status.label}
                          </Badge>
                        </div>

                        <h3 className="mt-10 font-heading text-4xl sm:text-5xl">
                          {project.name}
                        </h3>

                        <p className="mt-3 text-sm font-semibold text-[#c5a77d]">
                          {project.role}
                        </p>

                        {project.organisation && (
                          <p className="mt-1 text-sm text-white/65">
                            {project.organisation}
                          </p>
                        )}

                        <p className="mt-7 text-sm leading-7 text-white/75">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-10 border-t border-white/15 pt-6">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
                          Project period
                        </p>
                        <p className="mt-2 text-sm font-medium text-white">
                          {period}
                        </p>
                      </div>
                    </div>

                    <div className="p-7 sm:p-10">
                      <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-charcoal">
                        Project Responsibilities
                      </h4>

                      {project.responsibilities.length > 0 ? (
                        <ul className="mt-6 space-y-4">
                          {project.responsibilities.map(
                            (responsibility, responsibilityIndex) => (
                              <li
                                key={`${project.id}-responsibility-${responsibilityIndex}`}
                                className="flex gap-3 text-sm leading-7 text-muted-foreground"
                              >
                                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                                <span>{responsibility}</span>
                              </li>
                            ),
                          )}
                        </ul>
                      ) : (
                        <p className="mt-4 text-sm text-muted-foreground">
                          Responsibilities will be updated soon.
                        </p>
                      )}

                      <div className="mt-9 border-t border-border pt-7">
                        <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-charcoal">
                          Key Areas of Involvement
                        </h4>

                        {project.deliveryFocus.length > 0 ? (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {project.deliveryFocus.map((focus, focusIndex) => (
                              <span
                                key={`${project.id}-focus-${focusIndex}`}
                                className="rounded-full bg-[#f0f1ee] px-3.5 py-2 text-xs font-medium text-charcoal"
                              >
                                {focus}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="mt-4 text-sm text-muted-foreground">
                            No delivery focus areas have been added.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="mt-14 text-sm text-muted-foreground">
            Technology projects will be updated soon.
          </p>
        )}
      </div>
    </section>
  );
}
