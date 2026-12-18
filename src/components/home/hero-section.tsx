import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const focusAreas = [
  "Project Delivery",
  "Strategic Planning",
  "Stakeholder Management",
  "Agile Project Management",
];

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-background">
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[560px] rounded-full bg-teal/[0.06] blur-3xl" />

      <div className="container-main grid min-h-[calc(100svh-78px)] items-center gap-16 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:py-24">
        <div className="max-w-2xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/[0.06] px-4 py-2">
            <span className="size-2 rounded-full bg-teal" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal">
              Project Management & Strategic Planning
            </span>
          </div>

          <h1 className="font-display text-5xl leading-[1.08] tracking-tight text-charcoal sm:text-6xl lg:text-[4.5rem]">
            Turning complex plans into{" "}
            <span className="text-teal">projects that move forward.</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            I bring structure, coordination and clarity to projects through
            strategic planning, stakeholder engagement and purposeful execution
            — from public-sector initiatives to technology delivery.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-teal px-7 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-champagne hover:text-charcoal hover:shadow-md"
            >
              Explore my work
              <ArrowUpRight className="size-4" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-border bg-white px-7 py-4 text-sm font-semibold text-charcoal transition-all duration-200 hover:border-teal hover:text-teal"
            >
              Let&apos;s connect
            </Link>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-7">
            <div>
              <p className="font-display text-3xl text-charcoal">8+</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Years in project planning
              </p>
            </div>

            <div className="hidden h-10 w-px bg-border sm:block" />

            <div className="max-w-[190px]">
              <p className="text-sm font-semibold text-charcoal">
                Public sector & technology
              </p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Experience across different project environments
              </p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[490px]">
          <div className="absolute -left-5 -top-5 size-24 rounded-2xl border border-teal/20" />
          <div className="absolute -bottom-5 -right-5 size-28 rounded-full border border-champagne/50" />

          <div className="relative overflow-hidden rounded-[2rem] bg-charcoal p-8 text-white shadow-2xl shadow-charcoal/10 sm:p-10">
            <div className="absolute -right-20 -top-20 size-64 rounded-full border border-white/[0.08]" />
            <div className="absolute -right-8 -top-8 size-40 rounded-full border border-white/[0.08]" />

            <div className="relative">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-champagne">
                My approach
              </p>

              <h2 className="mt-5 max-w-xs font-display text-4xl leading-tight sm:text-[2.7rem]">
                Clarity in planning. Confidence in delivery.
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
                Effective project management connects people, priorities,
                resources and execution around a shared goal.
              </p>

              <div className="my-9 h-px bg-white/15" />

              <div className="space-y-5">
                {focusAreas.map((area, index) => (
                  <div key={area} className="flex items-center gap-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-champagne">
                      0{index + 1}
                    </span>
                    <span className="flex-1 text-sm font-medium text-white/90">
                      {area}
                    </span>
                    <CheckCircle2 className="size-4 text-teal-300" />
                  </div>
                ))}
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-white/15 pt-6">
                <span className="text-xs font-medium tracking-wide text-white/50">
                  OMOIYOKHAN OYINDAMOLA ALAGBE
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-champagne">
                  Portfolio
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
