import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { TechnologyProjectForm } from "@/components/admin/technology-project-form";

export const metadata: Metadata = {
  title: "Add Technology Project | Admin",
  robots: { index: false, follow: false },
};

export default function NewTechnologyProjectPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        href="/admin/technology-projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#6B7280] transition hover:text-[#0F766E]"
      >
        <ArrowLeft className="size-4" />
        Back to technology projects
      </Link>

      <div>
        <p className="text-sm font-medium text-[#0F766E]">Technology and digital delivery</p>
        <h1 className="mt-1 text-2xl font-semibold text-[#252C30] sm:text-3xl">
          Add technology project
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#6B7280]">
          Add a product or technology project to the professional portfolio.
        </p>
      </div>

      <TechnologyProjectForm />
    </div>
  );
}
