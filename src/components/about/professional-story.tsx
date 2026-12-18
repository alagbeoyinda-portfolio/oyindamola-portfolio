import { CheckCircle2 } from "lucide-react";

const experienceAreas = [
  "Strategic planning and budget coordination",
  "Project monitoring, evaluation and reporting",
  "Stakeholder engagement and risk management",
  "Agile project coordination and sprint activities",
];

export function ProfessionalStory() {
  return (
    <section id="professional-story" className="section-padding bg-white">
      <div className="container-main">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          {/* Section introduction */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-teal">
              <span className="h-px w-8 bg-teal" />
              My journey
            </span>

            <h2 className="mt-6 font-display text-4xl leading-tight tracking-tight text-charcoal sm:text-5xl">
              A foundation in planning. A focus on delivery.
            </h2>

            <p className="mt-6 text-sm leading-7 text-muted-foreground">
              My professional journey has been shaped by the importance of
              structure, accountability, collaboration and purposeful execution.
            </p>
          </div>

          {/* Professional story */}
          <div className="space-y-10">
            <article>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-champagne">
                01 / Building a foundation
              </span>

              <h3 className="mt-4 font-display text-2xl text-charcoal sm:text-3xl">
                Understanding how projects work at a strategic level.
              </h3>

              <p className="mt-5 text-sm leading-8 text-muted-foreground sm:text-base">
                My professional experience includes working as a Senior Planning
                Officer at the Office of Public-Private Partnerships, Lagos
                State Government. This role has involved contributing to annual
                budget processes, coordinating resource allocation, monitoring
                project performance and preparing reports that support
                decision-making.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted-foreground sm:text-base">
                Through this work, I have developed experience in connecting
                plans, budgets, performance indicators and project objectives.
                It has also strengthened my understanding of stakeholder
                coordination, risk monitoring and the importance of
                accountability throughout project implementation.
              </p>
            </article>

            <div className="h-px bg-border" />

            <article>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-champagne">
                02 / Extending into technology
              </span>

              <h3 className="mt-4 font-display text-2xl text-charcoal sm:text-3xl">
                Applying project management to technology delivery.
              </h3>

              <p className="mt-5 text-sm leading-8 text-muted-foreground sm:text-base">
                I have been extending my project management experience into
                technology through my involvement in projects including Nemblo
                HR and Eliam One. These experiences have introduced me to the
                practical coordination of multidisciplinary teams working
                towards software product delivery.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted-foreground sm:text-base">
                My responsibilities have included organising project activities,
                coordinating Agile ceremonies, supporting sprint planning,
                maintaining prioritised work backlogs, tracking progress,
                addressing blockers and communicating updates to stakeholders.
              </p>
            </article>

            <div className="h-px bg-border" />

            <article>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-champagne">
                03 / How I approach the work
              </span>

              <h3 className="mt-4 font-display text-2xl text-charcoal sm:text-3xl">
                Bringing structure, people and priorities together.
              </h3>

              <p className="mt-5 text-sm leading-8 text-muted-foreground sm:text-base">
                I approach project work with an appreciation for both the bigger
                picture and the details required to move work forward. I value
                clear objectives, realistic planning, open communication and
                consistent progress monitoring.
              </p>

              <p className="mt-4 text-sm leading-8 text-muted-foreground sm:text-base">
                Whether working within a public-sector planning environment or
                coordinating a technology project, my focus is on helping people
                understand priorities, responsibilities and the progress being
                made.
              </p>
            </article>

            {/* Areas of experience */}
            <div className="rounded-2xl bg-[#F7F7F4] p-7 sm:p-9">
              <h3 className="font-display text-2xl text-charcoal">
                Experience across key areas
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Areas that have shaped my professional capabilities.
              </p>

              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {experienceAreas.map((area) => (
                  <li key={area} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-teal" />
                    <span className="text-sm leading-6 text-charcoal">
                      {area}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
