"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";

import { publicNavigation } from "@/assets/data";
import { cn } from "@/lib/utils";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function SiteHeader() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/95 backdrop-blur-xl">
      <div className="container-main">
        <div className="flex h-19.5 items-center justify-between gap-6">
          {/* Brand */}
          <Link
            href="/"
            aria-label="Oyindamola Alagbe - Home"
            className="group flex shrink-0 items-center gap-3"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-charcoal text-sm font-bold tracking-tight text-white transition-colors group-hover:bg-teal">
              OA
            </span>

            <span className="flex flex-col">
              <span className="text-sm font-bold tracking-tight text-charcoal">
                OYINDAMOLA ALAGBE
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.19em] text-muted-foreground">
                Project Manager
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {publicNavigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative py-2 text-[13px] font-medium transition-colors",
                    active
                      ? "text-teal"
                      : "text-muted-foreground hover:text-charcoal",
                  )}
                >
                  {item.label}

                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.75 h-0.5 rounded-full bg-teal" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-full bg-teal px-5 py-3 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-champagne hover:text-charcoal hover:shadow-md lg:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRight className="size-4" />
          </Link>

          {/* Mobile navigation */}
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="flex size-11 items-center justify-center rounded-full border border-border text-charcoal transition-colors hover:bg-muted lg:hidden"
              >
                <Menu className="size-5" />
              </button>
            </SheetTrigger>

            <SheetContent side="right" className="w-[85%] max-w-sm px-6">
              <div className="flex flex-col gap-8 pt-8">
                <div className="flex flex-col gap-2">
                  <SheetTitle className="font-display text-2xl font-normal text-charcoal">
                    Navigation
                  </SheetTitle>
                  <SheetDescription className="text-sm text-muted-foreground">
                    Explore Oyindamola&apos;s professional portfolio.
                  </SheetDescription>
                </div>

                <nav aria-label="Mobile navigation" className="flex flex-col">
                  {publicNavigation.map((item, index) => {
                    const active = isActive(item.href);

                    return (
                      <SheetClose asChild key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors duration-200",
                            active
                              ? "bg-teal/10 text-teal"
                              : "text-charcoal hover:bg-muted hover:text-teal",
                          )}
                        >
                          <span>
                            <span className="mr-4 text-xs text-muted-foreground">
                              0{index + 1}
                            </span>
                            {item.label}
                          </span>

                          {active && (
                            <span className="size-1.5 rounded-full bg-teal" />
                          )}
                        </Link>
                      </SheetClose>
                    );
                  })}
                </nav>

                <SheetClose asChild>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-champagne hover:text-charcoal hover:shadow-md"
                  >
                    Start a conversation
                    <ArrowUpRight className="size-4" />
                  </Link>
                </SheetClose>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Strategic planning. Project delivery. Meaningful impact.
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
