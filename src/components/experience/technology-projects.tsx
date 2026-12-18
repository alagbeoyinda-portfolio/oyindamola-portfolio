import { CheckCircle2, Clock3, Layers3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const technologyProjects = [
  {
    name: "Eliam One",
    role: "Project Manager",
    organisation: "Global Cultural Discovery Platform",
    period: "December 2026 – Present",
    status: "In Progress",
    statusType: "progress",
    description:
      "A global cultural discovery, community and marketplace platform designed to connect people, places, stories, languages, cultural heritage and local experiences.",
    responsibilities: [
      "Lead project management of the MVP, with Nigeria serving as the first validation market.",
      "Coordinate a cross-functional team comprising a backend developer, frontend developer, UI/UX designer and QA tester.",
      "Review the Project Concept Proposal and MVP Execution Plan, providing feedback on project scope and approach.",
      "Coordinate the Define / Sprint 0 phase, including confirmation of team roles and availability, meeting cadence and work organisation ahead of design and development.",
    ],
    deliveryFocus: [
      "MVP planning",
      "Cross-functional coordination",
      "Scope alignment",
      "Sprint 0 preparation",
    ],
  },
  {
    name: "Nemblo HR",
    role: "Project Manager",
    organisation: "Stanix Consulting",
    period: "November 2026 – December 2026",
    status: "Completed",
    statusType: "completed",
    description:
      "An HR management tool delivered through a structured four-week, four-sprint Agile project cycle.",
    responsibilities: [
      "Led delivery of the HR management tool MVP across a four-week, four-sprint Agile cycle.",
      "Built and prioritised the Jira product backlog and prepared it for sprint planning.",
      "Prepared weekly status reports and conducted sprint reviews to keep the team and stakeholders aligned on progress.",
      "Facilitated daily stand-ups, helping to identify and remove blockers and keep the team on track.",
      "Presented the completed Nemblo HR product to stakeholders at the close of the project cycle.",
    ],
    deliveryFocus: [
      "Agile project delivery",
      "Jira backlog management",
      "Sprint coordination",
      "Stakeholder reporting",
    ],
  },
];

export function TechnologyProjects() {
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

        <div className="mt-14 space-y-8">
          {technologyProjects.map((project, index) => (
            <article
              key={project.name}
              className="overflow-hidden rounded-2xl border border-border bg-white"
            >
              <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
                <div className="flex flex-col justify-between bg-charcoal p-7 text-white sm:p-10">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                        Project 0{index + 1}
                      </span>

                      <Badge
                        className={
                          project.statusType === "progress"
                            ? "border border-[#c5a77d]/30 bg-[#c5a77d]/15 text-[#e4cda9] hover:bg-[#c5a77d]/15"
                            : "border border-teal/30 bg-teal/20 text-teal-foreground hover:bg-teal/20"
                        }
                      >
                        {project.statusType === "progress" ? (
                          <Clock3 size={12} className="mr-1" />
                        ) : (
                          <CheckCircle2 size={12} className="mr-1" />
                        )}
                        {project.status}
                      </Badge>
                    </div>

                    <h3 className="mt-10 font-heading text-4xl sm:text-5xl">
                      {project.name}
                    </h3>

                    <p className="mt-3 text-sm font-semibold text-[#c5a77d]">
                      {project.role}
                    </p>

                    <p className="mt-1 text-sm text-white/65">
                      {project.organisation}
                    </p>

                    <p className="mt-7 text-sm leading-7 text-white/75">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-10 border-t border-white/15 pt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
                      Project period
                    </p>
                    <p className="mt-2 text-sm font-medium text-white">
                      {project.period}
                    </p>
                  </div>
                </div>

                <div className="p-7 sm:p-10">
                  <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-charcoal">
                    Project Responsibilities
                  </h4>

                  <ul className="mt-6 space-y-4">
                    {project.responsibilities.map((responsibility) => (
                      <li
                        key={responsibility}
                        className="flex gap-3 text-sm leading-7 text-muted-foreground"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                        <span>{responsibility}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9 border-t border-border pt-7">
                    <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-charcoal">
                      Key Areas of Involvement
                    </h4>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.deliveryFocus.map((focus) => (
                        <span
                          key={focus}
                          className="rounded-full bg-[#f0f1ee] px-3.5 py-2 text-xs font-medium text-charcoal"
                        >
                          {focus}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
