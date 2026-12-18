import type { Metadata } from "next";
import { FolderKanban, BriefcaseBusiness, Globe, Settings } from "lucide-react";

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
  },
  {
    title: "Experience",
    description: "Manage professional roles and career history.",
    icon: BriefcaseBusiness,
    href: "/admin/experiences",
  },
  {
    title: "Website Content",
    description: "Update homepage, biography and website sections.",
    icon: Globe,
    href: "/admin/content",
  },
  {
    title: "Settings",
    description: "Manage website preferences and SEO information.",
    icon: Settings,
    href: "/admin/settings",
  },
];

export default function AdminDashboardPage() {
  return (
    <main>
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
        <h2 className="mb-4 text-sm font-semibold text-[#252C30]">
          Management
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {dashboardModules.map((module) => {
            const Icon = module.icon;

            return (
              <article
                key={module.title}
                className="rounded-xl border border-[#E5E7E5] bg-white p-6 transition hover:border-[#0F766E]/40 hover:shadow-sm"
              >
                <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-[#0F766E]/10 text-[#0F766E]">
                  <Icon className="size-5" />
                </div>

                <h3 className="font-semibold text-[#252C30]">{module.title}</h3>

                <p className="mt-2 text-sm leading-6 text-[#6B7280]">
                  {module.description}
                </p>

                <p className="mt-5 text-xs font-semibold text-[#0F766E]">
                  Coming next
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
