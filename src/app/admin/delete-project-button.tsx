"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

import { deleteProject } from "@/actions/projects";
import { adminNotifications } from "@/lib/admin-notifications";

type DeleteProjectButtonProps = {
  projectId: string;
  projectTitle: string;
};

export function DeleteProjectButton({
  projectId,
  projectTitle,
}: DeleteProjectButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${projectTitle}"?\n\n` +
        "This action cannot be undone. The project and its gallery associations " +
        "will be deleted, but uploaded media files will remain in your media library.",
    );

    if (!confirmed) return;

    startTransition(async () => {
      const result = await deleteProject(projectId);

      if (result.error) {
        adminNotifications.error("Could not delete project", result.error);
        return;
      }

      adminNotifications.deleted("Project");
      router.refresh();
    });
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isPending}
      aria-label={`Delete ${projectTitle}`}
      title="Delete project"
      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isPending ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        <Trash2 className="h-4 w-4" />
      )}
    </button>
  );
}
