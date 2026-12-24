import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { publicNavigation } from "@/assets/data";
import { CopyrightYear } from "@/components/layout/copyright-year";

export function SiteFooter() {


  return (
    <footer className="border-t border-border bg-white">
      <div className="container-main py-12 sm:py-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              aria-label="Oyindamola Alagbe home"
            >
              <span className="flex size-10 items-center justify-center rounded-xl bg-charcoal text-sm font-bold text-white">
                OA
              </span>
              <span>
                <span className="block text-sm font-bold tracking-tight text-charcoal">
                  OYINDAMOLA ALAGBE
                </span>
                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Project Manager
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-xs leading-7 text-muted-foreground">
              Strategic planning, project coordination and purposeful delivery
              across public-sector and technology environments.
            </p>
          </div>

          <div>
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Explore
            </p>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-6 gap-y-3"
            >
              {publicNavigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-xs font-medium text-charcoal/70 transition-colors hover:text-teal"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <a
            href="https://www.linkedin.com/in/oyinalagbe/"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Oyindamola's LinkedIn profile"
            className="inline-flex size-11 items-center justify-center rounded-full border border-border text-charcoal transition-all hover:border-teal hover:bg-teal hover:text-white"
          ></a>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-[11px] text-muted-foreground">
            © <CopyrightYear /> Oyindamola Alagbe. All rights reserved.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-[11px] font-semibold text-charcoal transition-colors hover:text-teal"
          >
            Let&apos;s connect
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
