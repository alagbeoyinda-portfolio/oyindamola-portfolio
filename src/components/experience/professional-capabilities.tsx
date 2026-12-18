import {
  ChartNoAxesCombined,
  ClipboardList,
  Handshake,
  Landmark,
  ListChecks,
  SearchCheck,
} from "lucide-react";

const capabilities = [
  {
    number: "01",
    title: "Project Planning & Delivery",
    description:
      "Structuring project activities, coordinating delivery and maintaining visibility across project milestones.",
    skills: [
      "Agile and Scrum ceremonies",
      "Sprint planning",
      "Backlog management",
      "Milestone tracking",
      "Status reporting",
    ],
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Governance, Risk & Compliance",
    description:
      "Supporting effective project oversight through risk identification, issue management and structured coordination.",
    skills: [
      "Risk and issue management",
      "Stakeholder management",
      "Performance monitoring",
      "Evaluation",
      "Procurement support",
    ],
    icon: Landmark,
  },
  {
    number: "03",
    title: "Budgeting & Financial Planning",
    description:
      "Connecting project priorities with available resources, financial plans and expenditure oversight.",
    skills: [
      "Budget planning and control",
      "Resource allocation",
      "Cost monitoring",
      "Expenditure monitoring",
      "Financial analysis",
      "Strategic planning (MTSS)",
    ],
    icon: ChartNoAxesCombined,
  },
  {
    number: "04",
    title: "Monitoring, Evaluation & Reporting",
    description:
      "Using project and operational information to monitor progress and communicate performance clearly.",
    skills: [
      "Data analysis and interpretation",
      "Performance monitoring",
      "Management reporting",
      "Business reporting",
      "Dashboards",
    ],
    icon: SearchCheck,
  },
  {
    number: "05",
    title: "Stakeholder Collaboration",
    description:
      "Maintaining communication and coordination between teams, management and other project stakeholders.",
    skills: [
      "Stakeholder coordination",
      "Team collaboration",
      "Daily stand-ups",
      "Sprint reviews",
      "Status communication",
    ],
    icon: Handshake,
  },
  {
    number: "06",
    title: "Project Tools & Productivity",
    description:
      "Using familiar project and productivity tools to organise work, analyse information and communicate progress.",
    skills: [
      "Jira",
      "Microsoft Excel",
      "Microsoft Word",
      "Microsoft PowerPoint",
    ],
    icon: ListChecks,
  },
];

export function ProfessionalCapabilities() {
  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-teal">
            <span className="h-px w-8 bg-teal" />
            What I Bring
            <span className="h-px w-8 bg-teal" />
          </span>

          <h2 className="font-heading text-4xl leading-tight text-charcoal sm:text-5xl">
            Capabilities that support effective delivery.
          </h2>

          <p className="mt-5 text-base leading-8 text-muted-foreground">
            A combination of planning, financial oversight, project coordination
            and analytical capabilities developed across public-sector and
            technology project environments.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability) => {
            const Icon = capability.icon;

            return (
              <article
                key={capability.number}
                className="group rounded-2xl border border-border bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-lg hover:shadow-charcoal/5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>

                  <span className="font-heading text-2xl text-charcoal/20">
                    {capability.number}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-bold text-charcoal">
                  {capability.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {capability.description}
                </p>

                <div className="mt-6 border-t border-border pt-5">
                  <ul className="space-y-3">
                    {capability.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-start gap-2.5 text-sm text-charcoal/75"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
