import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ProjectForm } from "@/components/admin/project-form";

export const metadata = {
  title: "Create Project | Portfolio CMS",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NewProjectPage() {
  return (
    <div className="space-y-7">
      <div>
        <Link
          href="/admin/projects"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#6B7280] transition hover:text-[#0F766E]"
        >
          <ArrowLeft className="size-4" />
          Back to projects
        </Link>

        <p className="mb-2 text-sm font-semibold text-[#0F766E]">
          PROJECT MANAGEMENT
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[#252C30]">
          Create a project
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#6B7280]">
          Add a project to the portfolio. You can save it as a draft and publish
          it when the information is ready.
        </p>
      </div>

      <ProjectForm />
    </div>
  );
}
