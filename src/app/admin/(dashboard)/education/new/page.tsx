import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { EducationForm } from "@/components/admin/education-form";

export const metadata: Metadata = {
  title: "Add Education | Admin",
  robots: { index: false, follow: false },
};

export default function NewEducationPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        href="/admin/education"
        className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#6B7280] transition hover:text-[#0F766E]"
      >
        <ArrowLeft className="size-4" />
        Back to education
      </Link>

      <div>
        <p className="text-sm font-medium text-[#0F766E]">Academic background</p>
        <h1 className="mt-1 text-2xl font-semibold text-[#252C30] sm:text-3xl">
          Add education
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#6B7280]">
          Add a verified academic qualification to the portfolio.
        </p>
      </div>

      <EducationForm />
    </div>
  );
}
