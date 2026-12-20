"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Trash2, X } from "lucide-react";

import { deleteExperience } from "@/actions/experiences";
import { adminNotifications } from "@/lib/admin-notifications";

export function DeleteExperienceButton({
  experienceId,
  jobTitle,
}: {
  experienceId: string;
  jobTitle: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      const result = await deleteExperience(experienceId);

      if (result.error) {
        adminNotifications.error(result.error);
        return;
      }

      adminNotifications.deleted("Experience");
      setOpen(false);
      router.refresh();
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Delete ${jobTitle}`}
        className="inline-flex h-9 items-center justify-center gap-2 cursor-pointer rounded-lg border border-red-200 px-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
      >
        <Trash2 className="size-4" />
        <span className="hidden sm:inline">Delete</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !pending) {
              setOpen(false);
            }
          }}
        >
          <section
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-experience-title"
            aria-describedby="delete-experience-description"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="delete-experience-title"
                  className="text-lg font-semibold text-[#252C30]"
                >
                  Delete experience?
                </h2>
                <p
                  id="delete-experience-description"
                  className="mt-2 text-sm leading-6 text-[#6B7280]"
                >
                  You are about to permanently delete{" "}
                  <strong className="text-[#252C30]">{jobTitle}</strong>.
                  This action cannot be undone.
                </p>
              </div>

              <button
                type="button"
                disabled={pending}
                onClick={() => setOpen(false)}
                aria-label="Close dialog"
                className="cursor-pointer rounded-lg p-1 text-[#6B7280] hover:bg-[#F3F4F2] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-7 flex justify-end gap-3">
              <button
                type="button"
                disabled={pending}
                onClick={() => setOpen(false)}
                className="h-10 cursor-pointer rounded-lg border border-[#E5E7E5] px-4 text-sm font-semibold text-[#4B5563] hover:bg-[#F3F4F2] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={handleDelete}
                className="inline-flex h-10 items-center gap-2 cursor-pointer rounded-lg bg-red-600 px-4 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {pending ? (
                  <>
                    <LoaderCircle className="size-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="size-4" />
                    Delete experience
                  </>
                )}
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
