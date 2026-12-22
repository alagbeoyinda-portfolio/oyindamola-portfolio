import type { Metadata } from "next";
import Link from "next/link";
import {
  FolderKanban,
  Images,
  BriefcaseBusiness,
  GraduationCap,
  Layers3,
  Mail,
  Settings,
  ArrowUpRight,
  Clock3,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

const dashboardModules = [
  {
    title: "Projects",
    description: "Create, edit and manage portfolio projects.",
    icon: FolderKanban,
    href: "/admin/projects",
    available: true,
  },
  {
    title: "Media Library",
    description: "Upload, organise and manage reusable portfolio images.",
    icon: Images,
    href: "/admin/media",
    available: true,
  },
  {
    title: "Experience",
    description: "Manage professional roles and career history.",
    icon: BriefcaseBusiness,
    href: "/admin/experiences",
    available: true,
  },
  {
    title: "Education",
    description: "Manage academic qualifications and education history.",
    icon: GraduationCap,
    href: "/admin/education",
    available: true,
  },
  {
    title: "Technology Projects",
    description: "Manage technology project engagements and case studies.",
    icon: Layers3,
    href: "/admin/technology-projects",
    available: true,
  },
  {
    title: "Skills & Capabilities",
    description: "Manage professional capabilities and tools displayed on the About page.",
    icon: Layers3,
    href: "/admin/skills",
    available: true,
  },
  {
    title: "Contact & Messages",
    description: "Review enquiries submitted through your public contact form.",
    icon: Mail,
    href: "/admin/contact",
    available: true,
  },
  {
    title: "Settings",
    description: "Manage your account, professional contact details and contact form preferences.",
    icon: Settings,
    href: "/admin/settings",
    available: true,
  },
];

export default function AdminDashboardPage() {
  return (
    <div>
      <div className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
          Workspace
        </p>

        <h1 className="font-display text-3xl text-[#252C30] sm:text-4xl">
          Dashboard overview
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6B7280]">
          Manage your professional portfolio, showcase your work and keep your
          website content up to date.
        </p>
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-[#252C30]">
            Management
          </h2>
          <p className="text-xs text-[#9CA3AF]">
            Select a module to get started
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {dashboardModules.map((module) => {
            const Icon = module.icon;

            const cardContent = (
              <>
                <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-[#0F766E]/10 text-[#0F766E]">
                  <Icon className="size-5" />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-[#252C30]">
                    {module.title}
                  </h3>

                  {module.available ? (
                    <ArrowUpRight className="size-4 text-[#0F766E]" />
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F3F4F2] px-2.5 py-1 text-[10px] font-semibold text-[#8A9295]">
                      <Clock3 className="size-3" />
                      Coming soon
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm leading-6 text-[#6B7280]">
                  {module.description}
                </p>

                {module.available && (
                  <p className="mt-5 text-xs font-semibold text-[#0F766E]">
                    Open module
                  </p>
                )}
              </>
            );

            return module.available ? (
              <Link
                key={module.title}
                href={module.href}
                className="group rounded-xl border border-[#E5E7E5] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#0F766E]/40 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
              >
                {cardContent}
              </Link>
            ) : (
              <article
                key={module.title}
                className="rounded-xl border border-[#E5E7E5] bg-white p-6"
              >
                {cardContent}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
