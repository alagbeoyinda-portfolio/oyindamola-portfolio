"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  Images,
  BriefcaseBusiness,
  GraduationCap,
  Globe,
  Settings,
  Menu,
  X,
  LockKeyhole,
  Layers3,
} from "lucide-react";

const navigationItems = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
    status: "available",
  },
  {
    label: "Projects",
    href: "/admin/projects",
    icon: FolderKanban,
    status: "available",
  },
  {
    label: "Media Library",
    href: "/admin/media",
    icon: Images,
    status: "available",
  },
  {
    label: "Experience",
    href: "/admin/experiences",
    icon: BriefcaseBusiness,
    status: "available",
  },
  {
    label: "Technology Projects",
    href: "/admin/technology-projects",
    icon: Layers3,
    status: "available",
  },
  {
    label: "Education",
    href: "/admin/education",
    icon: GraduationCap,
    status: "available",
  },
  {
    label: "Website Content",
    href: "/admin/content",
    icon: Globe,
    status: "coming",
  },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: Settings,
    status: "coming",
  },
] as const;

function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin navigation" className="space-y-1">
      {navigationItems.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        if (item.status === "coming") {
          return (
            <div
              key={item.label}
              aria-disabled="true"
              className="flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 text-sm text-[#9CA3AF]"
            >
              <span className="flex items-center gap-3">
                <Icon className="size-4 shrink-0" />
                {item.label}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wide">
                Soon
              </span>
            </div>
          );
        }

        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition ${
              active
                ? "bg-[#E8F3F1] text-[#0F766E]"
                : "text-[#596368] hover:bg-[#F3F4F2] hover:text-[#252C30]"
            }`}
          >
            <Icon className="size-4 shrink-0" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function AdminNavigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <div className="border-b border-[#E5E7E5] bg-white px-5 py-3 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-admin-navigation"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#E5E7E5] px-3 text-sm font-medium text-[#252C30]"
        >
          {mobileOpen ? (
            <X className="size-4" />
          ) : (
            <Menu className="size-4" />
          )}
          {mobileOpen ? "Close menu" : "Open menu"}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-admin-navigation"
          className="border-b border-[#E5E7E5] bg-white px-5 py-4 lg:hidden"
        >
          <NavigationLinks onNavigate={() => setMobileOpen(false)} />
          <div className="mt-4 flex items-center gap-2 border-t border-[#E5E7E5] pt-4 text-xs text-[#9CA3AF]">
            <LockKeyhole className="size-3.5" />
            Protected administration
          </div>
        </div>
      )}

      <aside className="hidden w-60 shrink-0 border-r border-[#E5E7E5] bg-white p-4 lg:block">
        <p className="mb-4 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
          Workspace
        </p>
        <NavigationLinks />
        <div className="mt-8 flex items-center gap-2 border-t border-[#E5E7E5] px-3 pt-5 text-xs text-[#9CA3AF]">
          <LockKeyhole className="size-3.5" />
          Protected administration
        </div>
      </aside>
    </>
  );
}
