"use client";

import { useActionState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, LoaderCircle, Save } from "lucide-react";

import {
  createExperience,
  updateExperience,
  type ExperienceFormState,
} from "@/actions/experiences";
import { adminNotifications } from "@/lib/admin-notifications";

type ExperienceFormData = {
  id: string;
  jobTitle: string;
  organisation: string;
  employmentType: string | null;
  location: string | null;
  description: string | null;
  responsibilities: string[];
  achievements: string[];
  startDate: Date;
  endDate: Date | null;
  sortOrder: number;
  isPublished: boolean;
};

const initialState: ExperienceFormState = {};

function Field({
  label,
  name,
  type = "text",
  required,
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
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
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

function TextAreaField({
  label,
  name,
  defaultValue,
  placeholder,
  hint,
  error,
  rows = 4,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  rows?: number;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="cursor-pointer text-sm font-medium text-[#252C30]">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={rows}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="w-full resize-y rounded-lg border border-[#E5E7E5] bg-white px-3 py-3 text-sm leading-6 text-[#252C30] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
      />
      {hint && <p className="text-xs text-[#9CA3AF]">{hint}</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="min-w-0 rounded-2xl border border-[#E5E7E5] bg-white p-4 sm:p-7">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-[#252C30]">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-[#6B7280]">{description}</p>
      </div>
      {children}
    </section>
  );
}

function dateInputValue(date: Date | null | undefined): string {
  return date ? new Date(date).toISOString().slice(0, 10) : "";
}

export function ExperienceForm({
  experience,
}: {
  experience?: ExperienceFormData;
}) {
  const router = useRouter();
  const handledSuccess = useRef(false);

  const action = experience
    ? updateExperience.bind(null, experience.id)
    : createExperience;

  const [state, formAction, isPending] = useActionState(action, initialState);

  useEffect(() => {
    if (!state.success || handledSuccess.current) return;

    handledSuccess.current = true;

    if (experience) {
      adminNotifications.updated("Experience");
    } else {
      adminNotifications.created("Experience");
    }

    router.replace("/admin/experiences");
    router.refresh();
  }, [state.success, experience, router]);

  const errors = state.fieldErrors;

  return (
    <form action={formAction} className="space-y-7">
      <FormSection
        title="Employment details"
        description="Add the role and organisation information exactly as it should appear on the portfolio."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Job title"
            name="jobTitle"
            required
            defaultValue={experience?.jobTitle}
            placeholder="e.g. Senior Planning Officer"
            error={errors?.jobTitle?.[0]}
          />
          <Field
            label="Organisation"
            name="organisation"
            required
            defaultValue={experience?.organisation}
            placeholder="Organisation or employer"
            error={errors?.organisation?.[0]}
          />
          <Field
            label="Employment type"
            name="employmentType"
            defaultValue={experience?.employmentType ?? ""}
            placeholder="e.g. Full-time, Contract"
            error={errors?.employmentType?.[0]}
          />
          <Field
            label="Location"
            name="location"
            defaultValue={experience?.location ?? ""}
            placeholder="e.g. Lagos State, Nigeria"
            error={errors?.location?.[0]}
          />
        </div>
        <div className="mt-5">
          <TextAreaField
            label="Introduction / role summary"
            name="description"
            defaultValue={experience?.description ?? ""}
            placeholder="A concise summary of the role and its scope."
            rows={3}
            error={errors?.description?.[0]}
          />
        </div>
      </FormSection>

      <FormSection
        title="Employment period"
        description="Use the actual start and end dates. Leave the end date empty for a current position."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Start date"
            name="startDate"
            type="date"
            required
            defaultValue={dateInputValue(experience?.startDate)}
            error={errors?.startDate?.[0]}
          />
          <Field
            label="End date"
            name="endDate"
            type="date"
            defaultValue={dateInputValue(experience?.endDate)}
            error={errors?.endDate?.[0]}
          />
        </div>
      </FormSection>

      <FormSection
        title="Responsibilities and achievements"
        description="Enter one item per line. Each line will appear as an individual bullet on the public portfolio."
      >
        <div className="space-y-5">
          <TextAreaField
            label="Key responsibilities"
            name="responsibilities"
            defaultValue={experience?.responsibilities.join("\n") ?? ""}
            placeholder={"Managed project planning and reporting...\nCoordinated stakeholders..."}
            hint="Add only responsibilities supported by the verified professional record."
            rows={6}
            error={errors?.responsibilities?.[0]}
          />
          <TextAreaField
            label="Key achievements"
            name="achievements"
            defaultValue={experience?.achievements.join("\n") ?? ""}
            placeholder={"Delivered an approved initiative...\nImproved a documented process..."}
            hint="Optional. Do not add unverified metrics or outcomes."
            rows={5}
            error={errors?.achievements?.[0]}
          />
        </div>
      </FormSection>

      <FormSection
        title="Publishing and display"
        description="Control whether this role appears publicly and its position in the employment timeline."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Display order"
            name="sortOrder"
            type="number"
            defaultValue={experience?.sortOrder ?? 0}
            error={errors?.sortOrder?.[0]}
          />
          <div className="flex items-center gap-3 self-end rounded-lg border border-[#E5E7E5] px-4 py-3">
            <input
              id="isPublished"
              name="isPublished"
              type="checkbox"
              defaultChecked={experience?.isPublished ?? true}
              className="size-4 cursor-pointer accent-[#0F766E]"
            />
            <label htmlFor="isPublished" className="cursor-pointer text-sm font-medium text-[#252C30]">
              Publish this experience
            </label>
          </div>
        </div>
      </FormSection>

      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <Link
          href="/admin/experiences"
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
              {experience ? "Save changes" : "Create experience"}
            </>
          )}
        </button>
      </div>
    </form>
  );
}
