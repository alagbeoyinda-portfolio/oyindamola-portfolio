import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Layers3 } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Eliam One",
    type: "Digital platform · MVP delivery",
    period: "Dec 2026 – Present",
    description:
      "Coordinating the early-stage delivery of a global cultural discovery and community platform, aligning the product team around scope, responsibilities and an organised execution plan.",
    responsibilities: [
      "MVP planning and scope coordination",
      "Cross-functional team coordination",
      "Sprint 0 organisation",
    ],
    category: "Technology Project Management",
    style: "dark",
  },
  {
    number: "02",
    name: "Nemblo HR",
    type: "HR management tool · Agile delivery",
    period: "Nov 2026 – Dec 2026",
    description:
      "Led the coordination of an HR management tool MVP through a four-week, four-sprint Agile delivery cycle, supporting team alignment, progress tracking and stakeholder communication.",
    responsibilities: [
      "Jira backlog organisation and prioritisation",
      "Daily stand-ups and blocker follow-up",
      "Sprint reviews and status reporting",
    ],
    category: "Agile Project Management",
    style: "light",
  },
  {
    number: "03",
    name: "Public-Sector Project Planning",
    type: "Public sector · PPP project oversight",
    period: "Nov 2018 – Present",
    description:
      "Professional experience supporting public-sector project planning and monitoring, including budget coordination, performance evaluation, risk tracking and reporting on public-private partnership initiatives.",
    responsibilities: [
      "Budget and resource planning",
      "Project milestone and risk monitoring",
      "Performance and management reporting",
    ],
    category: "Strategic Planning",
    style: "light",
  },
];

export function ProjectsPreview() {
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

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.number}
              className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-charcoal/6 sm:p-9 ${
                project.style === "dark"
                  ? "border-charcoal bg-charcoal text-white lg:col-span-2 lg:flex-row lg:items-center lg:gap-12"
                  : "border-border bg-white text-charcoal"
              }`}
            >
              <div
                className={`absolute right-7 top-7 font-display text-5xl opacity-10 sm:right-9 sm:top-9 ${
                  project.style === "dark" ? "text-white" : "text-charcoal"
                }`}
              >
                {project.number}
              </div>

              <div className="relative flex flex-1 flex-col">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${
                      project.style === "dark"
                        ? "bg-white/10 text-champagne"
                        : "bg-teal/10 text-teal"
                    }`}
                  >
                    {project.category}
                  </span>
                  <span
                    className={`text-xs ${
                      project.style === "dark"
                        ? "text-white/50"
                        : "text-muted-foreground"
                    }`}
                  >
                    {project.period}
                  </span>
                </div>

                <p
                  className={`mt-8 flex items-center gap-2 text-xs font-medium ${
                    project.style === "dark"
                      ? "text-white/50"
                      : "text-muted-foreground"
                  }`}
                >
                  <BriefcaseBusiness className="size-3.5" />
                  {project.type}
                </p>

                <h3
                  className={`mt-3 max-w-xl font-display text-3xl leading-tight sm:text-4xl ${
                    project.style === "dark" ? "text-white" : "text-charcoal"
                  }`}
                >
                  {project.name}
                </h3>

                <p
                  className={`mt-5 max-w-xl text-sm leading-7 ${
                    project.style === "dark"
                      ? "text-white/65"
                      : "text-muted-foreground"
                  }`}
                >
                  {project.description}
                </p>
              </div>

              <div
                className={`relative mt-8 rounded-2xl p-6 lg:mt-0 lg:w-[40%] lg:shrink-0 ${
                  project.style === "dark" ? "bg-white/6" : "bg-[#F7F7F4]"
                }`}
              >
                <div className="mb-5 flex items-center gap-2">
                  <Layers3
                    className={`size-4 ${
                      project.style === "dark" ? "text-champagne" : "text-teal"
                    }`}
                  />
                  <span
                    className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                      project.style === "dark"
                        ? "text-white/60"
                        : "text-muted-foreground"
                    }`}
                  >
                    Key responsibilities
                  </span>
                </div>

                <ul className="space-y-4">
                  {project.responsibilities.map((responsibility) => (
                    <li
                      key={responsibility}
                      className={`flex items-start gap-3 text-xs leading-6 ${
                        project.style === "dark"
                          ? "text-white/80"
                          : "text-charcoal/80"
                      }`}
                    >
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" />
                      {responsibility}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
