import { connection } from "next/server";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";

import { prisma } from "@/lib/prisma";

export async function ExperienceCta() {
  await connection();

  const profile = await prisma.profile.findUnique({
    where: { id: "main" },
    select: {
      email: true,
      linkedinUrl: true,
    },
  });

  const email = profile?.email?.trim() || "hello@alagbeoyinda.com";
  const linkedinUrl =
    profile?.linkedinUrl?.trim() ||
    "https://www.linkedin.com/in/oyinalagbe/";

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
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-champagne hover:bg-champagne hover:text-charcoal"
                >
                  <FaLinkedinIn size={16} aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/15 pt-6 text-sm lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-3 font-medium text-white/80 transition-colors hover:text-champagne"
              >
                <Mail size={18} className="shrink-0 text-[#c5a77d]" />
                <span>{email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
