"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, LoaderCircle, Trash2 } from "lucide-react";

import { deleteProject } from "@/actions/projects";
import { adminNotifications } from "@/lib/admin-notifications";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Props = {
  projectId: string;
  projectTitle: string;
};

export function DeleteProjectButton({ projectId, projectTitle }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleOpenChange(nextOpen: boolean) {
    if (isPending) return;
    setOpen(nextOpen);
  }

  function handleDelete() {
    startTransition(async () => {
      const result = await deleteProject(projectId);

      if (result.error) {
        adminNotifications.error("Could not delete project", result.error);
        return;
      }

      setOpen(false);
      adminNotifications.deleted("Project");
      router.refresh();
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        disabled={isPending}
        aria-label={`Delete ${projectTitle}`}
        title="Delete project"
        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Trash2 className="h-4 w-4" />
      </button>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent
          showCloseButton={false}
          className="max-w-[calc(100%-2rem)] gap-0 overflow-hidden rounded-2xl border border-[#E5E7E5] bg-white p-0 shadow-2xl sm:max-w-[440px]"
        >
          <div className="p-6 sm:p-7">
            <DialogHeader className="gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <AlertTriangle className="h-6 w-6" />
              </div>

              <div className="space-y-2">
                <DialogTitle className="text-xl font-semibold tracking-tight text-[#252C30]">
                  Delete this project?
                </DialogTitle>

                <DialogDescription className="text-sm leading-6 text-[#6B7280]">
                  You are about to permanently delete{" "}
                  <span className="font-semibold text-[#252C30]">
                    {projectTitle}
                  </span>
                  . This action cannot be undone.
                </DialogDescription>
              </div>
            </DialogHeader>

            <div className="mt-5 rounded-xl border border-[#E5E7E5] bg-[#F7F7F4] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                Before you continue
              </p>
              <p className="mt-2 text-sm leading-6 text-[#4B5563]">
                The project and its gallery associations will be removed.
                Uploaded media files will remain safely in your media library.
              </p>
            </div>
          </div>

          <DialogFooter className="flex-col-reverse gap-2 border-t border-[#E5E7E5] bg-[#FAFAF8] p-5 sm:flex-row sm:justify-end sm:px-6">
            <button
              type="button"
              disabled={isPending}
              onClick={() => setOpen(false)}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-[#E5E7E5] bg-white px-5 text-sm font-semibold text-[#4B5563] transition-colors hover:bg-[#F3F4F2] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleDelete}
              disabled={isPending}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-red-600 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? (
                <>
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 className="h-4 w-4" />
                  Delete project
                </>
              )}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
