import { ArrowUpRight, Building2, Layers3, Target } from "lucide-react";
import Link from "next/link";
import { connection } from "next/server";

import { prisma } from "@/lib/prisma";

const focusAreas = [
  {
    number: "01",
    title: "Public-Sector Planning",
    description:
      "Experience supporting strategic planning, annual budget processes, resource allocation and performance reporting within the Office of Public-Private Partnerships, Lagos State Government.",
    highlights: [
      "Budget preparation and analysis",
      "PPP project monitoring and evaluation",
      "MTSS and expenditure reporting",
      "Stakeholder coordination",
    ],
    icon: Building2,
  },
  {
    number: "02",
    title: "Technology Project Delivery",
    description:
      "Extending project management experience into technology through coordination of multidisciplinary teams and Agile software product delivery.",
    highlights: [
      "Agile and Scrum coordination",
      "Sprint planning and backlog prioritisation",
      "Progress tracking and status reporting",
      "Team coordination and blocker resolution",
    ],
    icon: Layers3,
  },
];

function formatEmploymentDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export async function ProfessionalFocus() {
  await connection();

  const careerHighlights = await prisma.experience.findMany({
    where: { isPublished: true },
    orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
    take: 3,
    select: {
      id: true,
      jobTitle: true,
      organisation: true,
      description: true,
      startDate: true,
      endDate: true,
    },
  });

  return (
    <section className="section-padding bg-background">
      <div className="container-main">
        {/* Heading */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-teal">
            <span className="h-px w-8 bg-teal" />
            Professional focus
          </span>

          <h2 className="mt-6 font-display text-4xl leading-tight tracking-tight text-charcoal sm:text-5xl">
            Connecting strategic thinking with practical execution.
          </h2>

          <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
            My experience spans public-sector planning and technology project
            delivery, bringing together resource management, coordination,
            monitoring and structured execution.
          </p>
        </div>

        {/* Focus areas */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {focusAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article
                key={area.number}
                className="rounded-2xl border border-border bg-white p-7 sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <Icon className="size-5" />
                  </span>

                  <span className="text-xs font-semibold tracking-widest text-muted-foreground/60">
                    {area.number}
                  </span>
                </div>

                <h3 className="mt-7 font-display text-2xl text-charcoal sm:text-3xl">
                  {area.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {area.description}
                </p>

                <div className="mt-7 border-t border-border pt-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                    Areas of involvement
                  </p>

                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {area.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-charcoal"
                      >
                        <Target className="mt-0.5 size-4 shrink-0 text-teal" />
                        <span className="leading-6">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Database-driven career highlights */}
        <div className="mt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-champagne">
                Selected career highlights
              </span>

              <h3 className="mt-4 font-display text-3xl text-charcoal sm:text-4xl">
                Experience in practice.
              </h3>
            </div>

            <Link
              href="/experience"
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal transition-colors hover:text-charcoal"
            >
              View full experience
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 border-t border-border">
            {careerHighlights.length > 0 ? (
              careerHighlights.map((item) => {
                const period = `${formatEmploymentDate(item.startDate)} – ${
                  item.endDate
                    ? formatEmploymentDate(item.endDate)
                    : "Present"
                }`;

                return (
                  <article
                    key={item.id}
                    className="grid gap-4 border-b border-border py-7 md:grid-cols-[180px_1fr] md:gap-10"
                  >
                    <div>
                      <span className="text-xs font-semibold text-muted-foreground">
                        {period}
                      </span>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h4 className="font-display text-xl text-charcoal sm:text-2xl">
                          {item.jobTitle}
                        </h4>

                        <span className="rounded-full bg-[#F0F1EE] px-3 py-1 text-[10px] font-semibold text-muted-foreground">
                          {item.endDate ? "Previous role" : "Current role"}
                        </span>
                      </div>

                      <p className="mt-1 text-sm font-semibold text-teal">
                        {item.organisation}
                      </p>

                      {item.description && (
                        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })
            ) : (
              <p className="py-8 text-sm text-muted-foreground">
                Professional experience will be updated soon.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
