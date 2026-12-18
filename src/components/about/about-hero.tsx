import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Target,
} from "lucide-react";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="container-main section-padding">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          {/* Introduction */}
          <div className="max-w-2xl">
            <span className="mb-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-teal">
              <span className="h-px w-8 bg-teal" />
              About me
            </span>

            <h1 className="font-display text-5xl leading-[1.12] tracking-tight text-charcoal sm:text-6xl lg:text-7xl">
              Bringing clarity
              <br />
              to complexity.
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              I am Omoiyokhan Oyindamola Alagbe, a Project Management
              professional with experience in strategic planning, public-sector
              project monitoring, budgeting and reporting, alongside growing
              experience in technology project delivery.
            </p>

            <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              My work centres on turning objectives into structured plans,
              bringing people together around shared priorities, and keeping
              projects moving through thoughtful coordination and execution.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-champagne hover:text-charcoal hover:shadow-md"
              >
                Explore my work
                <ArrowUpRight className="size-4" />
              </Link>

              <a
                href="#professional-story"
                className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal transition-colors hover:text-teal"
              >
                My professional story
                <ArrowDown className="size-4" />
              </a>
            </div>
          </div>

          {/* Professional snapshot */}
          <div className="relative">
            <div className="absolute -right-5 -top-5 size-28 rounded-full border border-champagne/50" />

            <div className="relative overflow-hidden rounded-3xl bg-charcoal p-8 text-white sm:p-10 lg:p-12">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-champagne">
                Professional snapshot
              </span>

              <div className="mt-12">
                <p className="font-display text-6xl leading-none text-white sm:text-7xl">
                  8+
                </p>
                <p className="mt-4 text-sm font-medium text-white/70">
                  Years of experience in planning and project-related work
                </p>
              </div>

              <div className="my-9 h-px bg-white/15" />

              <div className="space-y-7">
                <div className="flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-champagne">
                    <BriefcaseBusiness className="size-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-white">
                      Strategic planning
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-white/60">
                      Public-sector planning, budgeting, monitoring and
                      performance reporting.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-champagne">
                    <Target className="size-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-white">
                      Project delivery
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-white/60">
                      Agile coordination, stakeholder engagement and technology
                      project delivery.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 border-t border-white/15 pt-6">
                <p className="text-xs leading-6 text-white/50">
                  Focused on purposeful planning, effective collaboration and
                  meaningful project outcomes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
