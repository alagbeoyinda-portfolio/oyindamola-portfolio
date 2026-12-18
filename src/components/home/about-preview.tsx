import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

const strengths = [
  "Strategic and operational planning",
  "Budgeting and resource coordination",
  "Project monitoring and performance reporting",
  "Stakeholder engagement and collaboration",
  "Agile project coordination and delivery",
];

export function AboutPreview() {
  return (
    <section className="bg-white py-24 sm:py-28 lg:py-32">
      <div className="container-main">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-teal" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">
                A little about me
              </span>
            </div>

            <h2 className="max-w-md font-display text-4xl leading-[1.15] tracking-tight text-charcoal sm:text-5xl">
              Thoughtful planning. Structured execution.{" "}
              <span className="text-teal">Meaningful progress.</span>
            </h2>

            <p className="mt-7 max-w-md text-sm leading-8 text-muted-foreground sm:text-base">
              I am a project management professional with over eight years of
              experience in public-sector planning, budgeting, project
              monitoring and performance reporting. My work centres on bringing
              clarity to complex priorities and helping teams stay aligned
              around their objectives.
            </p>

            <p className="mt-5 max-w-md text-sm leading-8 text-muted-foreground sm:text-base">
              I am also extending this experience into technology project
              delivery, coordinating Agile teams and supporting the development
              of digital products.
            </p>

            <Link
              href="/about"
              className="mt-9 inline-flex items-center gap-3 text-sm font-bold text-charcoal transition-colors hover:text-teal"
            >
              More about my journey
              <span className="flex size-9 items-center justify-center rounded-full border border-border transition-all hover:border-teal hover:bg-teal hover:text-white">
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          </div>

          <div className="flex flex-col justify-center">
            <div className="rounded-[1.75rem] bg-[#F7F7F4] p-7 sm:p-10 lg:p-12">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                    Professional focus
                  </p>
                  <h3 className="mt-3 font-display text-3xl text-charcoal sm:text-4xl">
                    Where I create value
                  </h3>
                </div>
              </div>

              <div className="mt-9 space-y-0">
                {strengths.map((strength, index) => (
                  <div
                    key={strength}
                    className="flex items-center gap-4 border-b border-charcoal/10 py-5 last:border-b-0"
                  >
                    <span className="text-xs font-semibold tabular-nums text-teal">
                      0{index + 1}
                    </span>

                    <span className="flex-1 text-sm font-medium leading-6 text-charcoal sm:text-base">
                      {strength}
                    </span>

                    <Check className="size-4 shrink-0 text-teal" />
                  </div>
                ))}
              </div>
            </div>


          </div>
        </div>
      </div>
    </section>
  );
}
