import { connection } from "next/server";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Download, Sparkles } from "lucide-react";
import * as motion from "motion/react-client";

import { prisma } from "@/lib/prisma";

const focusAreas = [
  "Project Delivery",
  "Strategic Planning",
  "Stakeholder Management",
  "Agile Project Management",
];

const ease = [0.22, 1, 0.36, 1] as const;

export async function HeroSection() {
  await connection();

  const profile = await prisma.profile.findUnique({
    where: { id: "main" },
    select: { cvUrl: true },
  });

  const hasCv = Boolean(profile?.cvUrl);

  return (
    <section className="relative isolate min-h-[calc(100svh-78px)] overflow-hidden bg-[#10191C] text-white">
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(15,118,110,0.24),transparent_45%),radial-gradient(ellipse_at_85%_80%,rgba(197,167,125,0.13),transparent_40%)]" />

        <div className="absolute inset-0 opacity-[0.12] bg-[linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] bg-size-[64px_64px]" />

        <motion.div
          className="absolute -left-48 top-10 size-136 rounded-full bg-teal/20 blur-[120px]"
          animate={{ x: [0, 55, 0], y: [0, 35, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute -right-48 bottom-0 size-136 rounded-full bg-champagne/10 blur-[120px]"
          animate={{ x: [0, -45, 0], y: [0, -35, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-[#10191C] to-transparent" />
      </div>

      <div className="container-main relative grid min-h-[calc(100svh-78px)] items-center gap-14 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:py-24">
        {/* Main introduction */}
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-teal/30 bg-teal/10 px-4 py-2.5 backdrop-blur-md"
          >
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal opacity-60" />
              <span className="relative inline-flex size-2.5 rounded-full bg-teal-300" />
            </span>

            <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-teal-100 sm:text-[11px]">
              Project Management & Strategic Planning
            </span>
            <Sparkles className="size-3.5 text-champagne" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.12, ease }}
            className="font-display text-5xl leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[4.5rem]"
          >
            Turning complex plans into{" "}
            <span className="bg-linear-to-r from-teal-300 via-[#9ADBD0] to-champagne bg-clip-text text-transparent">
              projects that move forward.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.28, ease }}
            className="mt-8 max-w-xl text-base leading-8 text-white/65 sm:text-lg"
          >
            I bring structure, coordination and clarity to projects through
            strategic planning, stakeholder engagement and purposeful execution
            — from public-sector initiatives to technology delivery.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.42, ease }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap"
          >
            <Link
              href="/projects"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-teal px-7 py-4 text-sm font-semibold text-white shadow-[0_8px_35px_rgba(15,118,110,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#159487] hover:shadow-[0_12px_40px_rgba(15,118,110,0.4)]"
            >
              Explore my work
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-teal/60 hover:bg-teal/10"
            >
              Let&apos;s connect
            </Link>

            {hasCv && (
              <a
                href="/api/cv"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-champagne/40 bg-champagne/10 px-7 py-4 text-sm font-semibold text-champagne backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-champagne hover:text-[#182124]"
              >
                Download CV
                <Download className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            )}
          </motion.div>

          {/* Experience highlights */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.58, ease }}
            className="mt-14 flex flex-wrap items-center gap-x-7 gap-y-5 border-t border-white/10 pt-7"
          >
            <div>
              <p className="font-display text-3xl text-champagne">8+</p>
              <p className="mt-1 text-xs text-white/50">
                Years in project planning
              </p>
            </div>

            <div className="hidden h-10 w-px bg-white/15 sm:block" />

            <div className="max-w-47.5">
              <p className="text-sm font-semibold text-white/90">
                Public sector & technology
              </p>
              <p className="mt-1 text-xs leading-5 text-white/50">
                Experience across different project environments
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 55, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease }}
          className="relative mx-auto w-full max-w-122.5"
        >
          <div className="absolute -left-5 -top-5 size-24 rounded-2xl border border-teal/30" />
          <div className="absolute -bottom-5 -right-5 size-28 rounded-full border border-champagne/40" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-linear-to-br from-[#203337] via-[#182629] to-[#111B1E] p-8 shadow-[0_30px_100px_rgba(0,0,0,0.45)] sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full border border-teal/15" />
            <div className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full border border-champagne/15" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-champagne">
                  My approach
                </p>
                <span className="rounded-full border border-teal/30 bg-teal/10 px-3 py-1 text-[9px] font-semibold uppercase tracking-widest text-teal-200">
                  Strategy to impact
                </span>
              </div>

              <h2 className="mt-7 max-w-xs font-display text-4xl leading-tight text-white sm:text-[2.7rem]">
                Clarity in planning.{" "}
                <span className="text-teal-300">Confidence in delivery.</span>
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
                Effective project management connects people, priorities,
                resources and execution around a shared goal.
              </p>

              <div className="my-9 h-px bg-linear-to-r from-teal/60 via-white/10 to-transparent" />

              <div className="space-y-5">
                {focusAreas.map((area, index) => (
                  <motion.div
                    key={area}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.65 + index * 0.12,
                      ease,
                    }}
                    className="group flex items-center gap-4"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xs font-semibold text-champagne transition-all duration-300 group-hover:border-teal/40 group-hover:bg-teal/15">
                      0{index + 1}
                    </span>

                    <span className="flex-1 text-sm font-medium text-white/85 transition-colors group-hover:text-white">
                      {area}
                    </span>

                    <CheckCircle2 className="size-4 text-teal-300/80 transition-all duration-300 group-hover:scale-125 group-hover:text-teal-200" />
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
                <span className="text-[10px] font-medium tracking-[0.12em] text-white/40 sm:text-xs">
                  OMOIYOKHAN OYINDAMOLA ALAGBE
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-champagne">
                  Portfolio
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
