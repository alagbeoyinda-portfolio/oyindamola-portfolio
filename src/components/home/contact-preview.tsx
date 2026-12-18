import Link from "next/link";
import { ArrowUpRight, Mail, Link2 } from "lucide-react";

export function ContactPreview() {
  return (
    <section className="bg-[#F7F7F4] py-24 sm:py-28 lg:py-32">
      <div className="container-main">
        <div className="relative overflow-hidden rounded-[2rem] bg-charcoal px-7 py-16 text-white sm:px-12 sm:py-20 lg:px-16">
          <div className="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full border border-white/[0.08]" />
          <div className="pointer-events-none absolute -right-12 -top-20 size-64 rounded-full border border-white/[0.08]" />
          <div className="pointer-events-none absolute -bottom-40 left-1/3 size-80 rounded-full bg-teal/20 blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-8 bg-champagne" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-champagne">
                  Get in touch
                </span>
              </div>

              <h2 className="font-display text-4xl leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                Have a project or opportunity in mind?
                <span className="mt-2 block text-champagne">
                  Let&apos;s start a conversation.
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-sm leading-8 text-white/65 sm:text-base">
                Whether you are exploring a collaboration, discussing a project
                opportunity or looking for someone to bring structure to an
                initiative, I would be glad to hear from you.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex w-fit items-center justify-center gap-3 rounded-full bg-teal px-7 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-champagne hover:text-charcoal hover:shadow-lg"
            >
              Get in touch
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="relative mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-7">
            <a
              href="https://www.linkedin.com/in/oyinalagbe/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium text-white/70 transition-colors hover:text-champagne"
            >
              <Link2 className="size-4" />
              LinkedIn
              <ArrowUpRight className="size-3" />
            </a>

            <span className="inline-flex items-center gap-2 text-xs text-white/50">
              <Mail className="size-4" />
              Professional email coming soon
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
