import { notFound } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { ProjectForm } from "@/components/admin/project-form";

type EditProjectPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditProjectPage({
  params,
}: EditProjectPageProps) {
  const { id } = await params;

  const project = await prisma.project.findUnique({
    where: { id },
    select: {
      id: true,
      title: true,
      summary: true,
      description: true,
      role: true,
      organisation: true,
      category: true,
      context: true,
      objectives: true,
      responsibilities: true,
      team: true,
      methodology: true,
      tools: true,
      challenges: true,
      deliverables: true,
      outcomes: true,
      lessonsLearned: true,
      liveUrl: true,
      repositoryUrl: true,
      caseStudyUrl: true,
      startDate: true,
      endDate: true,
      status: true,
      publication: true,
      featured: true,
      coverImage: {
        select: {
          id: true,
          secureUrl: true,
          format: true,
          width: true,
          height: true,
          bytes: true,
          altText: true,
          createdAt: true,
        },
      },
      images: {
        orderBy: { sortOrder: "asc" },
        select: {
          id: true,
          altText: true,
          sortOrder: true,
          mediaAsset: {
            select: {
              id: true,
              secureUrl: true,
              format: true,
              width: true,
              height: true,
              bytes: true,
              altText: true,
              createdAt: true,
            },
          },
        },
      },
    },
  });

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <p className="text-sm font-medium text-[#0F766E]">Project management</p>

        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#252C30]">
          Edit project
        </h1>

        <p className="mt-2 text-sm leading-6 text-[#6B7280]">
          Update the project information below. Your changes will be saved to
          the portfolio database.
        </p>
      </div>

      <ProjectForm project={project} />
    </div>
  );
}
