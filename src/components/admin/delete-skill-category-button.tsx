"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Trash2, X } from "lucide-react";

import { deleteSkillCategory } from "@/actions/skills";
import { adminNotifications } from "@/lib/admin-notifications";

export function DeleteSkillCategoryButton({
  categoryId,
  categoryName,
  skillCount,
  protectedCategory = false,
}: {
  categoryId: string;
  categoryName: string;
  skillCount: number;
  protectedCategory?: boolean;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      const result = await deleteSkillCategory(categoryId);

      if (result.error) {
        adminNotifications.error("Deletion failed", result.error);
        return;
      }

      adminNotifications.deleted("Skill category");
      setOpen(false);
      router.refresh();
    });
  }

  if (protectedCategory) {
    return (
      <span
        title="The Tools & Applications category is protected."
        className="inline-flex h-9 cursor-not-allowed items-center gap-2 rounded-lg border border-[#E5E7E5] px-3 text-sm font-medium text-[#9CA3AF]"
      >
        <Trash2 className="size-4" />
        Protected
      </span>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-red-200 px-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
      >
        <Trash2 className="size-4" />
        Delete
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !isPending) {
              setOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-category-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 id="delete-category-title" className="text-lg font-semibold text-[#252C30]">
                  Delete this category?
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#6B7280]">
                  You are about to delete <strong>{categoryName}</strong>.
                </p>
                <p className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-700">
                  This will also permanently delete all {skillCount}{" "}
                  {skillCount === 1 ? "item" : "items"} inside this category.
                  This action cannot be undone.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                disabled={isPending}
                aria-label="Close confirmation"
                className="cursor-pointer rounded-lg p-2 text-[#6B7280] hover:bg-[#F3F4F2] disabled:cursor-not-allowed"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                disabled={isPending}
                className="h-10 cursor-pointer rounded-lg border border-[#E5E7E5] px-4 text-sm font-semibold text-[#4B5563] disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isPending}
                className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending ? (
                  <>
                    <LoaderCircle className="size-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="size-4" />
                    Delete category and items
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
