import {
  Activity,
  BarChart3,
  BriefcaseBusiness,
  ClipboardList,
  Handshake,
  ShieldCheck,
} from "lucide-react";

const competencies = [
  {
    number: "01",
    title: "Project Delivery",
    description:
      "Organising project activities, coordinating delivery teams and tracking progress against agreed objectives.",
    skills: [
      "Agile and Scrum ceremonies",
      "Sprint planning",
      "Backlog management",
      "Milestone tracking",
      "Status reporting",
    ],
    icon: BriefcaseBusiness,
  },
  {
    number: "02",
    title: "Governance & Risk",
    description:
      "Supporting accountability, identifying project risks and maintaining visibility across project activities.",
    skills: [
      "Risk and issue management",
      "Stakeholder management",
      "Performance monitoring",
      "Project evaluation",
      "Procurement support",
    ],
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Planning & Finance",
    description:
      "Connecting project priorities with budgets, resources and financial considerations.",
    skills: [
      "Budget planning and control",
      "Cost and expenditure monitoring",
      "Financial analysis",
      "Strategic planning",
      "MTSS support",
    ],
    icon: ClipboardList,
  },
  {
    number: "04",
    title: "Analysis & Reporting",
    description:
      "Interpreting performance information and communicating useful insights to support decisions.",
    skills: [
      "Data analysis and interpretation",
      "Dashboard preparation",
      "Management reporting",
      "Business reporting",
    ],
    icon: BarChart3,
  },
  {
    number: "05",
    title: "Stakeholder Collaboration",
    description:
      "Coordinating communication and working with different stakeholders towards shared project priorities.",
    skills: [
      "Stakeholder coordination",
      "Cross-functional collaboration",
      "Progress communication",
      "Meeting facilitation",
    ],
    icon: Handshake,
  },
  {
    number: "06",
    title: "Monitoring & Evaluation",
    description:
      "Following project implementation, reviewing progress and identifying areas requiring attention.",
    skills: [
      "Project milestone monitoring",
      "Performance evaluation",
      "Corrective action tracking",
      "Value-for-money monitoring",
    ],
    icon: Activity,
  },
];

const tools = [
  "Jira",
  "Microsoft Excel",
  "Microsoft Word",
  "Microsoft PowerPoint",
];

export function CoreCompetencies() {
  return (
    <section className="section-padding bg-background">
      <div className="container-main">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-teal">
            <span className="h-px w-8 bg-teal" />
            What I bring
            <span className="h-px w-8 bg-teal" />
          </span>

          <h2 className="mt-6 font-display text-4xl leading-tight tracking-tight text-charcoal sm:text-5xl">
            Capabilities built around purposeful delivery.
          </h2>

          <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
            A combination of planning, coordination, analysis and project
            management capabilities developed across professional environments.
          </p>
        </div>

        {/* Competency cards */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {competencies.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group rounded-2xl border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-lg hover:shadow-charcoal/5 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-teal/10 text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                    <Icon className="size-5" />
                  </span>

                  <span className="text-xs font-semibold tracking-widest text-muted-foreground/60">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-7 font-display text-2xl text-charcoal">
                  {item.title}
                </h3>

                <p className="mt-3 min-h-20 text-sm leading-7 text-muted-foreground">
                  {item.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-[#F7F7F4] px-3 py-1.5 text-[11px] font-medium text-charcoal"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Tools */}
        <div className="mt-14 rounded-2xl bg-charcoal px-7 py-9 sm:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-champagne">
                Tools & applications
              </span>
              <h3 className="mt-3 font-display text-2xl text-white sm:text-3xl">
                Tools that support the work.
              </h3>
            </div>

            <div className="flex flex-wrap gap-3">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-white/20 px-4 py-2.5 text-xs font-medium text-white/80"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
