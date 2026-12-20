import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { prisma } from "@/lib/prisma";
import { ExperienceForm } from "@/components/admin/experience-form";

export const metadata: Metadata = {
  title: "Edit Experience | Admin",
  robots: { index: false, follow: false },
};

export default async function EditExperiencePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const experience = await prisma.experience.findUnique({
    where: { id },
  });

  if (!experience) notFound();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        href="/admin/experiences"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#6B7280] transition hover:text-[#0F766E]"
      >
        <ArrowLeft className="size-4" />
        Back to experience
      </Link>

      <div>
        <p className="text-sm font-medium text-[#0F766E]">Employment history</p>
        <h1 className="mt-1 text-2xl font-semibold text-[#252C30] sm:text-3xl">
          Edit experience
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#6B7280]">
          Update this employment record and its public display settings.
        </p>
      </div>

      <ExperienceForm experience={experience} />
    </div>
  );
}
