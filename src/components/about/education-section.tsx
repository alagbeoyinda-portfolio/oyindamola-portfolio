import { ArrowUpRight, GraduationCap } from "lucide-react";

export function EducationSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
          {/* Section introduction */}
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-teal">
              <span className="h-px w-8 bg-teal" />
              Academic background
            </span>

            <h2 className="mt-6 font-display text-4xl leading-tight tracking-tight text-charcoal sm:text-5xl">
              An academic foundation for informed decisions.
            </h2>

            <p className="mt-6 text-sm leading-8 text-muted-foreground sm:text-base">
              My academic background in Economics provides an important
              foundation for understanding resources, financial considerations
              and the broader context in which organisations and projects
              operate.
            </p>
          </div>

          {/* Education card */}
          <div className="relative overflow-hidden rounded-3xl bg-charcoal p-8 text-white sm:p-10 lg:p-12">
            <div className="absolute -right-12 -top-12 size-48 rounded-full border border-white/10" />
            <div className="absolute -right-5 -top-5 size-32 rounded-full border border-champagne/20" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-white/10 text-champagne">
                  <GraduationCap className="size-7" />
                </span>

                <span className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/70">
                  2015
                </span>
              </div>

              <p className="mt-10 text-[11px] font-bold uppercase tracking-[0.2em] text-champagne">
                Academic qualification
              </p>

              <h3 className="mt-4 font-display text-4xl leading-tight text-white sm:text-5xl">
                B.Sc. Economics
              </h3>

              <p className="mt-5 text-base font-medium text-white/85">
                University of Lagos
              </p>

              <div className="my-8 h-px bg-white/15" />

              <p className="max-w-lg text-sm leading-7 text-white/60">
                An academic foundation that complements my professional
                experience in budget planning, resource allocation, financial
                analysis and strategic planning.
              </p>

              <div className="mt-8 flex items-center gap-2 text-xs font-semibold text-champagne">
                <span>Economics</span>
                <ArrowUpRight className="size-4" />
                <span>Planning & decision-making</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
