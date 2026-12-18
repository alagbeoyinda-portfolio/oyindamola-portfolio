import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, CalendarDays } from "lucide-react";

const experiences = [
  {
    type: "Professional Experience",
    role: "Senior Planning Officer",
    organisation:
      "Office of Public-Private Partnerships, Lagos State Government",
    period: "Nov 2018 – Present",
    description:
      "Supports public-sector project planning, budget coordination, project monitoring and evaluation, stakeholder coordination, risk tracking and management reporting.",
    highlights: [
      "Annual budget planning and resource allocation",
      "Monitoring PPP project milestones and performance",
      "Monthly, quarterly and annual reporting",
    ],
    current: true,
  },
  {
    type: "Project Experience",
    role: "Project Manager",
    organisation: "Eliam One",
    period: "Dec 2026 – Present",
    description:
      "Coordinates the MVP delivery of a global cultural discovery and community platform, supporting scope definition, team coordination and early-stage execution planning.",
    highlights: [
      "MVP planning and scope coordination",
      "Cross-functional team organisation",
      "Sprint 0 preparation",
    ],
    current: true,
  },
  {
    type: "Project Experience",
    role: "Project Manager",
    organisation: "Nemblo HR · Stanix Consulting",
    period: "Nov 2026 – Dec 2026",
    description:
      "Led coordination of an HR management tool MVP through a four-week, four-sprint Agile delivery cycle.",
    highlights: [
      "Jira backlog organisation and prioritisation",
      "Daily stand-ups and blocker follow-up",
      "Sprint reviews and stakeholder reporting",
    ],
    current: false,
  },
  {
    type: "Professional Experience",
    role: "Customer Service Representative",
    organisation: "Access Bank Plc",
    period: "Mar 2017 – Oct 2018",
    description:
      "Handled customer enquiries, resolved service issues, recommended relevant banking products and maintained accurate customer information in line with regulatory requirements.",
    highlights: [
      "Customer relationship management",
      "Issue resolution and service support",
      "Regulatory compliance and data accuracy",
    ],
    current: false,
  },
];

export function ExperiencePreview() {
  return (
    <section className="bg-white py-24 sm:py-28 lg:py-32">
      <div className="container-main">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:h-fit">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-teal" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">
                Professional journey
              </span>
            </div>

            <h2 className="max-w-md font-display text-4xl leading-[1.15] tracking-tight text-charcoal sm:text-5xl">
              Experience built across{" "}
              <span className="text-teal">people, projects and planning.</span>
            </h2>

            <p className="mt-7 max-w-md text-sm leading-8 text-muted-foreground sm:text-base">
              A professional journey spanning public-sector planning, financial
              services and technology project delivery — with a consistent focus
              on coordination, accountability and purposeful execution.
            </p>

            <Link
              href="/experience"
              className="mt-9 inline-flex items-center gap-3 text-sm font-bold text-charcoal transition-colors hover:text-teal"
            >
              Explore my experience
              <span className="flex size-9 items-center justify-center rounded-full border border-border transition-all hover:border-teal hover:bg-teal hover:text-white">
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          </div>

          <div className="relative">
            <div className="absolute bottom-8 left-[15px] top-8 w-px bg-border sm:left-[19px]" />

            <div className="space-y-10">
              {experiences.map((item) => (
                <article
                  key={`${item.organisation}-${item.role}`}
                  className="relative pl-12 sm:pl-14"
                >
                  <span
                    className={`absolute left-[9px] top-2 flex size-[13px] items-center justify-center rounded-full border-[3px] border-white ring-1 ring-teal sm:left-[13px] ${
                      item.current ? "bg-teal" : "bg-champagne"
                    }`}
                  />

                  <div className="rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:border-teal/30 hover:shadow-lg hover:shadow-charcoal/[0.04] sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full bg-teal/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-teal">
                        {item.type}
                      </span>

                      {item.current && (
                        <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-teal">
                          <span className="size-1.5 rounded-full bg-teal" />
                          Current
                        </span>
                      )}
                    </div>

                    <h3 className="mt-6 font-display text-2xl text-charcoal sm:text-3xl">
                      {item.role}
                    </h3>

                    <p className="mt-2 flex items-start gap-2 text-sm font-semibold leading-6 text-charcoal/75">
                      <BriefcaseBusiness className="mt-0.5 size-4 shrink-0 text-teal" />
                      {item.organisation}
                    </p>

                    <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                      <CalendarDays className="size-3.5" />
                      {item.period}
                    </p>

                    <p className="mt-5 text-sm leading-7 text-muted-foreground">
                      {item.description}
                    </p>

                    <div className="mt-6 border-t border-border pt-5">
                      <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                        Responsibilities and contributions
                      </p>

                      <ul className="grid gap-3 sm:grid-cols-2">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-xs leading-6 text-charcoal/75"
                          >
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
