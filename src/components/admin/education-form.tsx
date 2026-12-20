"use client";

import { useActionState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, LoaderCircle, Save } from "lucide-react";

import {
  createEducation,
  updateEducation,
  type EducationFormState,
} from "@/actions/education";
import { adminNotifications } from "@/lib/admin-notifications";

type EducationData = {
  id: string;
  qualification: string;
  institution: string;
  course: string | null;
  description: string | null;
  startDate: Date | null;
  endDate: Date | null;
  sortOrder: number;
  isPublished: boolean;
};

const initialState: EducationFormState = {};

function dateValue(date: Date | null | undefined) {
  return date ? new Date(date).toISOString().slice(0, 10) : "";
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  defaultValue,
  error,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  defaultValue?: string | number;
  error?: string;
  placeholder?: string;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="cursor-pointer text-sm font-medium text-[#252C30]">
        {label}{required && <span className="ml-1 text-red-600">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="h-11 w-full rounded-lg border border-[#E5E7E5] bg-white px-3 text-sm text-[#252C30] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[#E5E7E5] bg-white p-4 sm:p-7">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-[#252C30]">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-[#6B7280]">{description}</p>
      </div>
      {children}
    </section>
  );
}

export function EducationForm({ education }: { education?: EducationData }) {
  const router = useRouter();
  const handledSuccess = useRef(false);
  const handledError = useRef<string | undefined>(undefined);

  const action = education
    ? updateEducation.bind(null, education.id)
    : createEducation;

  const [state, formAction, isPending] = useActionState(action, initialState);
  const errors = state.fieldErrors;

  useEffect(() => {
    if (state.success && !handledSuccess.current) {
      handledSuccess.current = true;
      education
        ? adminNotifications.updated("Education")
        : adminNotifications.created("Education");
      router.replace("/admin/education");
      router.refresh();
    }
  }, [state.success, education, router]);

  useEffect(() => {
    if (state.error && !state.fieldErrors && handledError.current !== state.error) {
      handledError.current = state.error;
      adminNotifications.error("Education could not be saved", state.error);
    }
  }, [state.error, state.fieldErrors]);

  return (
    <form action={formAction} className="space-y-7">
      <Section
        title="Academic qualification"
        description="Enter the qualification and institution exactly as supported by the verified academic record."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Qualification"
            name="qualification"
            required
            defaultValue={education?.qualification}
            placeholder="e.g. Bachelor of Science"
            error={errors?.qualification?.[0]}
          />
          <Field
            label="Institution"
            name="institution"
            required
            defaultValue={education?.institution}
            placeholder="University or institution"
            error={errors?.institution?.[0]}
          />
          <div className="sm:col-span-2">
            <Field
              label="Course / Field of study"
              name="course"
              defaultValue={education?.course ?? ""}
              placeholder="e.g. Economics"
              error={errors?.course?.[0]}
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <label htmlFor="description" className="cursor-pointer text-sm font-medium text-[#252C30]">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              defaultValue={education?.description ?? ""}
              placeholder="Optional details about the academic programme or qualification."
              className="w-full resize-y rounded-lg border border-[#E5E7E5] bg-white px-3 py-3 text-sm leading-6 text-[#252C30] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
            />
            {errors?.description?.[0] && (
              <p className="text-xs text-red-600">{errors.description[0]}</p>
            )}
          </div>
        </div>
      </Section>

      <Section
        title="Study period"
        description="Dates are optional. Leave them empty if the verified record does not provide them."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Start date"
            name="startDate"
            type="date"
            defaultValue={dateValue(education?.startDate)}
            error={errors?.startDate?.[0]}
          />
          <Field
            label="End date"
            name="endDate"
            type="date"
            defaultValue={dateValue(education?.endDate)}
            error={errors?.endDate?.[0]}
          />
        </div>
      </Section>

      <Section
        title="Publishing and display"
        description="Choose whether this qualification appears in the public About section and set its display order."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Display order"
            name="sortOrder"
            type="number"
            defaultValue={education?.sortOrder ?? 0}
            error={errors?.sortOrder?.[0]}
          />
          <div className="flex items-center gap-3 self-end rounded-lg border border-[#E5E7E5] px-4 py-3">
            <input
              id="isPublished"
              name="isPublished"
              type="checkbox"
              defaultChecked={education?.isPublished ?? true}
              className="size-4 cursor-pointer accent-[#0F766E]"
            />
            <label htmlFor="isPublished" className="cursor-pointer text-sm font-medium text-[#252C30]">
              Publish this qualification
            </label>
          </div>
        </div>
      </Section>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <Link
          href="/admin/education"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#E5E7E5] px-5 text-sm font-semibold text-[#4B5563] transition hover:bg-[#F3F4F2]"
        >
          <ArrowLeft className="size-4" />
          Cancel
        </Link>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-6 text-sm font-semibold text-white transition hover:bg-[#115E59] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? (
            <>
              <LoaderCircle className="size-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="size-4" />
              {education ? "Save changes" : "Create education"}
            </>
          )}
        </button>
      </div>
    </form>
  );
}
