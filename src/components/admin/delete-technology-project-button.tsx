"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Trash2 } from "lucide-react";

import { deleteTechnologyProject } from "@/actions/technology-projects";
import { adminNotifications } from "@/lib/admin-notifications";

export function DeleteTechnologyProjectButton({
  projectId,
  projectName,
}: {
  projectId: string;
  projectName: string;
}) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      const result = await deleteTechnologyProject(projectId);

      if (result.error) {
        adminNotifications.error(result.error);
        return;
      }

      adminNotifications.deleted("Technology project");
      setIsOpen(false);
      router.refresh();
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-red-100 px-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
      >
        <Trash2 className="size-4" />
        Delete
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-technology-project-title"
            aria-describedby="delete-technology-project-description"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <h2
              id="delete-technology-project-title"
              className="text-lg font-semibold text-[#252C30]"
            >
              Delete technology project?
            </h2>
            <p
              id="delete-technology-project-description"
              className="mt-2 text-sm leading-6 text-[#6B7280]"
            >
              This will permanently delete <strong>{projectName}</strong>. This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={isPending}
                onClick={() => setIsOpen(false)}
                className="h-10 cursor-pointer rounded-lg border border-[#E5E7E5] px-4 text-sm font-semibold text-[#4B5563] hover:bg-[#F3F4F2] disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isPending}
                onClick={handleDelete}
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending && <LoaderCircle className="size-4 animate-spin" />}
                Delete project
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
