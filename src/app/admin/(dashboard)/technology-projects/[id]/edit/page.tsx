import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { prisma } from "@/lib/prisma";
import { TechnologyProjectForm } from "@/components/admin/technology-project-form";

export const metadata: Metadata = {
  title: "Edit Technology Project | Admin",
  robots: { index: false, follow: false },
};

export default async function EditTechnologyProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const project = await prisma.technologyProject.findUnique({
    where: { id },
  });

  if (!project) notFound();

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
          Edit technology project
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#6B7280]">
          Update this project's details, timeline, responsibilities and publication settings.
        </p>
      </div>

      <TechnologyProjectForm project={project} />
    </div>
  );
}
