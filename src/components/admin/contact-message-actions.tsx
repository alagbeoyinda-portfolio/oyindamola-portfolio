"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Archive, Check, LoaderCircle, Trash2 } from "lucide-react";

import {
  archiveContactMessage,
  deleteContactMessage,
  markContactMessageAsRead,
} from "@/actions/contact-messages";
import { adminNotifications } from "@/lib/admin-notifications";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export function ContactMessageActions({
  messageId,
  status,
}: {
  messageId: string;
  status: "NEW" | "READ" | "ARCHIVED";
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function runAction(action: "read" | "archive" | "delete") {
    startTransition(async () => {
      const result =
        action === "read"
          ? await markContactMessageAsRead(messageId)
          : action === "archive"
            ? await archiveContactMessage(messageId)
            : await deleteContactMessage(messageId);

      if (result.error) {
        adminNotifications.error(result.error);
        return;
      }

      adminNotifications.success(
        action === "read"
          ? "Message marked as read."
          : action === "archive"
            ? "Message archived."
            : "Message permanently deleted.",
      );

      router.refresh();
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {status === "NEW" && (
        <button
          type="button"
          disabled={pending}
          onClick={() => runAction("read")}
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[#E5E7E5] px-3 text-sm font-medium text-[#4B5563] transition hover:border-[#D6B77C] hover:bg-[#FBF8F1] hover:text-[#80632F] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <Check className="size-4" />
          )}
          Mark as read
        </button>
      )}

      {status !== "ARCHIVED" && (
        <button
          type="button"
          disabled={pending}
          onClick={() => runAction("archive")}
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[#E5E7E5] px-3 text-sm font-medium text-[#6B7280] transition hover:border-[#D6B77C] hover:bg-[#FBF8F1] hover:text-[#80632F] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Archive className="size-4" />
          Archive
        </button>
      )}

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <button
            type="button"
            disabled={pending}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-red-200 px-3 text-sm font-medium text-red-600 transition hover:border-[#D6B77C] hover:bg-[#FBF8F1] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? (
              <LoaderCircle className="size-4 animate-spin" />
            ) : (
              <Trash2 className="size-4" />
            )}
            Delete
          </button>
        </AlertDialogTrigger>

        <AlertDialogContent size="sm" className="w-[calc(100%-2rem)] !max-w-md rounded-2xl p-6">
          <AlertDialogHeader>
            <AlertDialogMedia className="mx-auto size-12 rounded-full bg-red-50 text-red-600 sm:mx-0">
              <Trash2 className="size-5" />
            </AlertDialogMedia>
            <AlertDialogTitle className="text-lg font-semibold text-[#252C30]">
              Delete this message?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm leading-6">
              This message will be permanently deleted from your inbox. This
              action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter className="mt-2">
            <AlertDialogCancel disabled={pending} className="w-full cursor-pointer">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={pending}
              onClick={() => runAction("delete")}
              className="w-full cursor-pointer whitespace-nowrap"
            >
              Delete permanently
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
