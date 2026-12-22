"use client";

import { useActionState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, LoaderCircle, Save } from "lucide-react";

import {
  createSkill,
  updateSkill,
  type SkillFormState,
} from "@/actions/skills";
import { adminNotifications } from "@/lib/admin-notifications";

type SkillCategoryOption = {
  id: string;
  name: string;
};

type SkillData = {
  id: string;
  name: string;
  description: string | null;
  proficiency: string | null;
  categoryId: string;
  sortOrder: number;
  isPublished: boolean;
};

const initialState: SkillFormState = {};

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
        <p className="mt-1 text-sm leading-6 text-[#6B7280]">
          {description}
        </p>
      </div>
      {children}
    </section>
  );
}

function Field({
  label,
  name,
  defaultValue,
  placeholder,
  error,
  required = false,
  type = "text",
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  placeholder?: string;
  error?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="cursor-pointer text-sm font-medium text-[#252C30]"
      >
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
        min={type === "number" ? 0 : undefined}
        className="h-11 w-full rounded-lg border border-[#E5E7E5] bg-white px-3 text-sm text-[#252C30] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

export function SkillForm({
  categories,
  skill,
  initialCategoryId,
}: {
  categories: SkillCategoryOption[];
  skill?: SkillData;
  initialCategoryId?: string;
}) {
  const router = useRouter();
  const handledSuccess = useRef(false);
  const handledError = useRef<string | undefined>(undefined);

  const action = skill
    ? updateSkill.bind(null, skill.id)
    : createSkill;

  const [state, formAction, isPending] = useActionState(
    action,
    initialState,
  );
  const errors = state.fieldErrors;

  useEffect(() => {
    if (state.success && !handledSuccess.current) {
      handledSuccess.current = true;
      skill
        ? adminNotifications.updated("Capability or tool")
        : adminNotifications.created("Capability or tool");
      router.replace("/admin/skills");
      router.refresh();
    }
  }, [state.success, skill, router]);

  useEffect(() => {
    if (
      state.error &&
      !state.fieldErrors &&
      handledError.current !== state.error
    ) {
      handledError.current = state.error;
      adminNotifications.error(
        "Capability or tool could not be saved",
        state.error,
      );
    }
  }, [state.error, state.fieldErrors]);

  return (
    <form action={formAction} className="space-y-7">
      <Section
        title="Item details"
        description="Add a capability or application. The selected category determines where it appears on the public About page."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <label
              htmlFor="categoryId"
              className="cursor-pointer text-sm font-medium text-[#252C30]"
            >
              Category <span className="text-red-600">*</span>
            </label>
            <select
              id="categoryId"
              name="categoryId"
              required
              defaultValue={
                skill?.categoryId ?? initialCategoryId ?? ""
              }
              className="h-11 w-full cursor-pointer rounded-lg border border-[#E5E7E5] bg-white px-3 text-sm text-[#252C30] outline-none transition focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
            >
              <option value="" disabled>
                Select a category
              </option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            {errors?.categoryId?.[0] && (
              <p className="text-xs text-red-600">
                {errors.categoryId[0]}
              </p>
            )}
            {categories.length === 0 && (
              <p className="text-xs text-amber-700">
                Create a category before adding an item.
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <Field
              label="Name"
              name="name"
              required
              defaultValue={skill?.name ?? ""}
              placeholder="e.g. Project planning or Microsoft Excel"
              error={errors?.name?.[0]}
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <label
              htmlFor="description"
              className="cursor-pointer text-sm font-medium text-[#252C30]"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              defaultValue={skill?.description ?? ""}
              placeholder="Optional explanation of this capability or application."
              className="w-full resize-y rounded-lg border border-[#E5E7E5] bg-white px-3 py-3 text-sm leading-6 text-[#252C30] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
            />
            {errors?.description?.[0] && (
              <p className="text-xs text-red-600">
                {errors.description[0]}
              </p>
            )}
          </div>

          <Field
            label="Proficiency / Supporting detail"
            name="proficiency"
            defaultValue={skill?.proficiency ?? ""}
            placeholder="Optional"
            error={errors?.proficiency?.[0]}
          />

          <Field
            label="Display order"
            name="sortOrder"
            type="number"
            defaultValue={skill?.sortOrder ?? 0}
            error={errors?.sortOrder?.[0]}
          />
        </div>
      </Section>

      <Section
        title="Publishing"
        description="Control whether this item is visible on the public About page."
      >
        <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#E5E7E5] px-4 py-3">
          <input
            id="isPublished"
            name="isPublished"
            type="checkbox"
            defaultChecked={skill?.isPublished ?? true}
            className="mt-0.5 size-4 cursor-pointer accent-[#0F766E]"
          />
          <span>
            <span className="block text-sm font-medium text-[#252C30]">
              Publish this item
            </span>
            <span className="mt-1 block text-xs leading-5 text-[#6B7280]">
              Unpublished items remain available in the admin area but are
              hidden from public visitors.
            </span>
          </span>
        </label>
      </Section>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <Link
          href="/admin/skills"
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#E5E7E5] px-5 text-sm font-semibold text-[#4B5563] transition hover:bg-[#F3F4F2]"
        >
          <ArrowLeft className="size-4" />
          Cancel
        </Link>

        <button
          type="submit"
          disabled={isPending || categories.length === 0}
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
              {skill ? "Save changes" : "Create item"}
            </>
          )}
        </button>
      </div>
    </form>
  );
}
