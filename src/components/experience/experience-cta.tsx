import Link from "next/link";
import { ArrowRight, ExternalLink, Mail } from "lucide-react";

export function ExperienceCta() {
  return (
    <section className="bg-background section-padding">
      <div className="container-main">
        <div className="relative overflow-hidden rounded-3xl bg-charcoal px-7 py-14 text-white sm:px-12 sm:py-16 lg:px-16">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-8 -top-12 h-48 w-48 rounded-full border border-white/10" />

          <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-2xl">
              <span className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#c5a77d]">
                Let&apos;s connect
              </span>

              <h2 className="font-heading text-4xl leading-tight sm:text-5xl">
                Have a project or opportunity in mind?
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-8 text-white/70 sm:text-base">
                I welcome conversations around project management, strategic
                planning, project coordination and opportunities to contribute
                to meaningful initiatives.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-champagne hover:text-charcoal hover:shadow-md"
                >
                  Get in touch
                  <ArrowRight size={16} />
                </Link>

                <a
                  href="https://www.linkedin.com/in/oyinalagbe/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-champagne hover:bg-champagne hover:text-charcoal"
                >
                  <ExternalLink size={16} />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-white/15 pt-6 text-sm text-white/65 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <Mail size={18} className="text-[#c5a77d]" />
              <span>Open to professional conversations</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
