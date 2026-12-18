import { BriefcaseBusiness, Building2 } from "lucide-react";

const professionalRoles = [
  {
    role: "Senior Planning Officer",
    organisation:
      "Office of Public-Private Partnerships, Lagos State Government",
    period: "November 2018 – Present",
    location: "Lagos State, Nigeria",
    icon: Building2,
    introduction:
      "Responsible for planning, budgeting, monitoring and reporting on public-sector projects and strategic initiatives.",
    responsibilities: [
      "Manage the annual budget cycle, including budget preparation and analysis, resource allocation and monitoring spending against approved financial plans.",
      "Monitor and evaluate Public-Private Partnership (PPP) projects against milestones, value for money and project objectives.",
      "Track project milestones and risks, and recommend corrective actions to keep projects on schedule.",
      "Coordinate internal and external stakeholders to support the delivery of projects and strategic initiatives.",
      "Produce monthly, quarterly and annual reports on budget implementation and project performance for management.",
      "Support the preparation of the Medium-Term Sector Strategy (MTSS), expenditure returns and performance management reports.",
      "Analyse operational and financial data to inform policy development and process improvement.",
    ],
  },
  {
    role: "Customer Service Representative",
    organisation: "Access Bank Plc",
    period: "March 2017 – October 2018",
    location: "Nigeria",
    icon: BriefcaseBusiness,
    introduction:
      "Supported customers through multiple service channels, addressing enquiries, resolving issues and maintaining accurate customer information.",
    responsibilities: [
      "Managed customer enquiries and service requests across multiple channels, resolving issues promptly in line with service standards.",
      "Recommended banking products suited to customer needs.",
      "Maintained compliance with banking regulations and used banking systems to manage customer information accurately.",
    ],
  },
];

export function ProfessionalExperience() {
  return (
    <section id="professional-experience" className="bg-white section-padding">
      <div className="container-main">
        <div className="max-w-2xl">
          <span className="mb-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-teal">
            <span className="h-px w-8 bg-teal" />
            Employment History
          </span>

          <h2 className="font-heading text-4xl leading-tight text-charcoal sm:text-5xl">
            Professional experience
          </h2>

          <p className="mt-5 text-base leading-8 text-muted-foreground">
            A professional foundation in public-sector planning, financial
            oversight, stakeholder coordination and customer service.
          </p>
        </div>

        <div className="relative mt-14 space-y-12 before:absolute before:bottom-3 before:left-[19px] before:top-3 before:w-px before:bg-border md:mt-20 md:space-y-16 md:before:left-[215px]">
          {professionalRoles.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.role}
                className="relative grid gap-6 pl-14 md:grid-cols-[220px_1fr] md:gap-12 md:pl-0"
              >
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-teal/20 bg-background text-teal md:left-[195px]">
                  <Icon size={17} />
                </div>

                <div className="md:pt-1">
                  <p className="text-sm font-semibold text-teal">
                    {item.period}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {item.location}
                  </p>
                </div>

                <div className="border-b border-border pb-12 last:border-b-0">
                  <h3 className="font-heading text-2xl text-charcoal sm:text-3xl">
                    {item.role}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-charcoal/75">
                    {item.organisation}
                  </p>

                  <p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                    {item.introduction}
                  </p>

                  <div className="mt-7">
                    <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-charcoal">
                      Key Responsibilities
                    </h4>

                    <ul className="space-y-3">
                      {item.responsibilities.map((responsibility) => (
                        <li
                          key={responsibility}
                          className="flex gap-3 text-sm leading-7 text-muted-foreground"
                        >
                          <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
