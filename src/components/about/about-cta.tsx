import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";

export function AboutCta() {
  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="relative overflow-hidden rounded-3xl bg-charcoal px-7 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          {/* Decorative elements */}
          <div className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-8 -top-16 size-56 rounded-full border border-champagne/20" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 size-72 rounded-full border border-white/10" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-champagne">
                Let&apos;s connect
              </span>

              <h2 className="mt-6 font-display text-4xl leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Have a project or opportunity in mind?
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                I welcome conversations around project management, strategic
                planning, collaboration and opportunities to contribute to
                meaningful projects.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-champagne hover:text-charcoal hover:shadow-lg"
                >
                  Get in touch
                  <ArrowUpRight className="size-4" />
                </Link>

                <a
                  href="https://www.linkedin.com/in/oyinalagbe/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with Oyindamola on LinkedIn"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm font-semibold text-white transition-all duration-200 hover:border-champagne hover:bg-champagne hover:text-charcoal"
                >
                  <ExternalLink className="size-4" />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="hidden lg:block">
              <span className="font-display text-8xl leading-none text-white/10">
                OA.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
