"use client";

import { useActionState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, LoaderCircle, Save } from "lucide-react";

import {
  createSkillCategory,
  updateSkillCategory,
  type SkillCategoryFormState,
} from "@/actions/skills";
import { adminNotifications } from "@/lib/admin-notifications";

type SkillCategoryData = {
  id: string;
  name: string;
  description: string | null;
  sortOrder: number;
};

const initialState: SkillCategoryFormState = {};

export function SkillCategoryForm({
  category,
  initialName,
  lockName = false,
}: {
  category?: SkillCategoryData;
  initialName?: string;
  lockName?: boolean;
}) {
  const router = useRouter();
  const handledSuccess = useRef(false);
  const handledError = useRef<string | undefined>(undefined);

  const action = category
    ? updateSkillCategory.bind(null, category.id)
    : createSkillCategory;

  const [state, formAction, isPending] = useActionState(action, initialState);
  const errors = state.fieldErrors;

  useEffect(() => {
    if (state.success && !handledSuccess.current) {
      handledSuccess.current = true;
      category
        ? adminNotifications.updated("Capability category")
        : adminNotifications.created("Capability category");
      router.replace("/admin/skills");
      router.refresh();
    }
  }, [state.success, category, router]);

  useEffect(() => {
    if (
      state.error &&
      !state.fieldErrors &&
      handledError.current !== state.error
    ) {
      handledError.current = state.error;
      adminNotifications.error("Category could not be saved", state.error);
    }
  }, [state.error, state.fieldErrors]);

  return (
    <form action={formAction} className="space-y-7">
      <section className="rounded-2xl border border-[#E5E7E5] bg-white p-4 sm:p-7">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-[#252C30]">
            Category details
          </h2>
          <p className="mt-1 text-sm leading-6 text-[#6B7280]">
            Create a clear capability group and provide a short explanation of
            what it covers.
          </p>
        </div>

        <div className="grid gap-5">
          <div className="space-y-2">
            <label htmlFor="name" className="cursor-pointer text-sm font-medium text-[#252C30]">
              Category name <span className="text-red-600">*</span>
            </label>
            <input
              id="name"
              name="name"
              required
              readOnly={lockName}
              defaultValue={category?.name ?? initialName ?? ""}
              placeholder="e.g. Project Delivery"
              className="h-11 w-full rounded-lg border border-[#E5E7E5] bg-white px-3 text-sm text-[#252C30] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10 read-only:bg-[#F3F4F2]"
            />
            {errors?.name?.[0] && (
              <p className="text-xs text-red-600">{errors.name[0]}</p>
            )}
            {lockName && (
              <p className="text-xs leading-5 text-[#6B7280]">
                This category name is reserved and cannot be changed.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="description" className="cursor-pointer text-sm font-medium text-[#252C30]">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              defaultValue={category?.description ?? ""}
              placeholder="Briefly describe the capabilities grouped here."
              className="w-full resize-y rounded-lg border border-[#E5E7E5] bg-white px-3 py-3 text-sm leading-6 text-[#252C30] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
            />
            {errors?.description?.[0] && (
              <p className="text-xs text-red-600">{errors.description[0]}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="sortOrder" className="cursor-pointer text-sm font-medium text-[#252C30]">
              Display order
            </label>
            <input
              id="sortOrder"
              name="sortOrder"
              type="number"
              min={0}
              defaultValue={category?.sortOrder ?? 0}
              className="h-11 w-full rounded-lg border border-[#E5E7E5] bg-white px-3 text-sm text-[#252C30] outline-none transition focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
            />
            {errors?.sortOrder?.[0] && (
              <p className="text-xs text-red-600">{errors.sortOrder[0]}</p>
            )}
          </div>
        </div>
      </section>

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
              {category ? "Save changes" : "Create category"}
            </>
          )}
        </button>
      </div>
    </form>
  );
}
