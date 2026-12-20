"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { LogOut, LoaderCircle } from "lucide-react";

import { logoutAdmin } from "@/actions/auth";
import { adminNotifications } from "@/lib/admin-notifications";

export function LogoutButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleLogout() {
    startTransition(async () => {
      try {
        const result = await logoutAdmin();

        if (!result.success) {
          adminNotifications.error(
            "Sign out failed",
            "Your session could not be ended. Please try again.",
          );
          return;
        }

        adminNotifications.success(
          "Signed out successfully",
          "Your administrator session has ended.",
        );

        router.replace("/admin/login");
        router.refresh();
      } catch {
        adminNotifications.error(
          "Sign out failed",
          "Something went wrong. Please try again.",
        );
      }
    });
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={isPending}
      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#E5E7E5] px-3 text-sm font-medium text-[#252C30] transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isPending ? (
        <LoaderCircle className="size-4 animate-spin" />
      ) : (
        <LogOut className="size-4" />
      )}

      <span className="hidden sm:inline">
        {isPending ? "Signing out..." : "Sign out"}
      </span>
    </button>
  );
}
