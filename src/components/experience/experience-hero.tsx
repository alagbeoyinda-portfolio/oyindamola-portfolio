import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";

export function ExperienceHero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="container-main section-padding">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div className="max-w-3xl">
            <span className="mb-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-teal">
              <span className="h-px w-8 bg-teal" />
              Career & Experience
            </span>

            <h1 className="font-heading text-5xl leading-[1.08] tracking-tight text-charcoal sm:text-6xl lg:text-7xl">
              Experience built on
              <span className="text-teal"> planning, </span>
              delivery and progress.
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              From public-sector planning and financial oversight to technology
              project delivery, my experience centres on bringing structure to
              complex work, coordinating people and resources, and keeping
              projects moving towards their objectives.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="#professional-experience"
                className="inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-champagne hover:text-charcoal hover:shadow-md"
              >
                Explore my experience
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-7 py-3.5 text-sm font-semibold text-charcoal transition-all duration-200 hover:border-teal hover:bg-teal/5 hover:text-teal"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <div className="relative lg:justify-self-end lg:max-w-sm">
            <div className="border-l-2 border-teal/30 py-2 pl-7">
              <p className="font-heading text-6xl text-charcoal sm:text-7xl">
                8+
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-charcoal">
                Years of professional experience
              </p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Across public-sector planning, budgeting, monitoring, reporting
                and technology project management.
              </p>
            </div>

            <a
              href="#professional-experience"
              aria-label="Scroll to professional experience"
              className="mt-12 inline-flex items-center gap-3 text-sm font-medium text-muted-foreground transition-colors hover:text-teal"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border">
                <ArrowDown size={16} />
              </span>
              Scroll to explore
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
