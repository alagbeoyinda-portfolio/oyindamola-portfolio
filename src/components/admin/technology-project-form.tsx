"use client";

import { useActionState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, LoaderCircle, Save } from "lucide-react";

import {
  createTechnologyProject,
  updateTechnologyProject,
  type TechnologyProjectFormState,
} from "@/actions/technology-projects";
import { adminNotifications } from "@/lib/admin-notifications";

type TechnologyProjectFormData = {
  id: string;
  name: string;
  role: string;
  organisation: string | null;
  description: string;
  startDate: Date;
  endDate: Date | null;
  status: "IN_PROGRESS" | "COMPLETED" | "ON_HOLD";
  responsibilities: string[];
  deliveryFocus: string[];
  sortOrder: number;
  isPublished: boolean;
};

const initialState: TechnologyProjectFormState = {};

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

export function TechnologyProjectForm({
  project,
}: {
  project?: TechnologyProjectFormData;
}) {
  const router = useRouter();
  const handledSuccess = useRef(false);

  const action = project
    ? updateTechnologyProject.bind(null, project.id)
    : createTechnologyProject;

  const [state, formAction, isPending] = useActionState(action, initialState);

  useEffect(() => {
    if (!state.success || handledSuccess.current) return;

    handledSuccess.current = true;

    if (project) {
      adminNotifications.updated("Technology project");
    } else {
      adminNotifications.created("Technology project");
    }

    router.replace("/admin/technology-projects");
    router.refresh();
  }, [state.success, project, router]);

  const errors = state.fieldErrors;

  return (
    <form action={formAction} className="space-y-7">
      <FormSection
        title="Project details"
        description="Enter the product, project leadership and organisation information."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Project name"
            name="name"
            required
            defaultValue={project?.name}
            placeholder="e.g. Eliam One"
            error={errors?.name?.[0]}
          />
          <Field
            label="Role"
            name="role"
            required
            defaultValue={project?.role}
            placeholder="e.g. Project Manager"
            error={errors?.role?.[0]}
          />
          <Field
            label="Organisation / project label"
            name="organisation"
            defaultValue={project?.organisation ?? ""}
            placeholder="Organisation or project category"
            error={errors?.organisation?.[0]}
          />
        </div>
        <div className="mt-5">
          <TextAreaField
            label="Project description"
            name="description"
            defaultValue={project?.description}
            placeholder="Describe the product, its purpose and scope."
            rows={4}
            error={errors?.description?.[0]}
          />
        </div>
      </FormSection>

      <FormSection
        title="Project timeline and status"
        description="Set the project period and its current delivery status."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Start date"
            name="startDate"
            type="date"
            required
            defaultValue={dateInputValue(project?.startDate)}
            error={errors?.startDate?.[0]}
          />
          <Field
            label="End date"
            name="endDate"
            type="date"
            defaultValue={dateInputValue(project?.endDate)}
            error={errors?.endDate?.[0]}
          />
          <div className="space-y-2">
            <label htmlFor="status" className="cursor-pointer text-sm font-medium text-[#252C30]">
              Project status
            </label>
            <select
              id="status"
              name="status"
              defaultValue={project?.status ?? "IN_PROGRESS"}
              className="h-11 w-full cursor-pointer rounded-lg border border-[#E5E7E5] bg-white px-3 text-sm text-[#252C30] outline-none focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
            >
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
              <option value="ON_HOLD">On Hold</option>
            </select>
            {errors?.status?.[0] && (
              <p className="text-xs text-red-600">{errors.status[0]}</p>
            )}
          </div>
        </div>
      </FormSection>

      <FormSection
        title="Responsibilities and delivery focus"
        description="Enter one item per line. Each line appears as an individual item on the public portfolio."
      >
        <div className="space-y-5">
          <TextAreaField
            label="Project responsibilities"
            name="responsibilities"
            defaultValue={project?.responsibilities.join("\n") ?? ""}
            placeholder={"Led project planning and coordination...\nFacilitated sprint reviews..."}
            hint="Include only responsibilities supported by the project record."
            rows={6}
            error={errors?.responsibilities?.[0]}
          />
          <TextAreaField
            label="Key areas of involvement"
            name="deliveryFocus"
            defaultValue={project?.deliveryFocus.join("\n") ?? ""}
            placeholder={"Agile project delivery\nStakeholder coordination"}
            hint="These appear as compact tags on the public project card."
            rows={4}
            error={errors?.deliveryFocus?.[0]}
          />
        </div>
      </FormSection>

      <FormSection
        title="Publishing and display"
        description="Control public visibility and the order in which projects appear."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Display order"
            name="sortOrder"
            type="number"
            defaultValue={project?.sortOrder ?? 0}
            error={errors?.sortOrder?.[0]}
          />
          <div className="flex items-center gap-3 self-end rounded-lg border border-[#E5E7E5] px-4 py-3">
            <input
              id="isPublished"
              name="isPublished"
              type="checkbox"
              defaultChecked={project?.isPublished ?? true}
              className="size-4 cursor-pointer accent-[#0F766E]"
            />
            <label htmlFor="isPublished" className="cursor-pointer text-sm font-medium text-[#252C30]">
              Publish this project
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
          href="/admin/technology-projects"
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#E5E7E5] px-5 text-sm font-semibold text-[#4B5563] transition hover:bg-[#F3F4F2]"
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
              {project ? "Save changes" : "Create project"}
            </>
          )}
        </button>
      </div>
    </form>
  );
}
