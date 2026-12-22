"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  ShieldCheck,
} from "lucide-react";

import {
  changeAdminPassword,
  type ChangePasswordState,
} from "@/actions/settings";
import { adminNotifications } from "@/lib/admin-notifications";

const initialState: ChangePasswordState = {};

const passwordFields = [
  {
    name: "currentPassword",
    label: "Current password",
    autocomplete: "current-password",
    placeholder: "Enter your current password",
  },
  {
    name: "newPassword",
    label: "New password",
    autocomplete: "new-password",
    placeholder: "At least 12 characters",
  },
  {
    name: "confirmPassword",
    label: "Confirm new password",
    autocomplete: "new-password",
    placeholder: "Enter your new password again",
  },
] as const;

export function ChangePasswordForm() {
  const router = useRouter();
  const [visibleFields, setVisibleFields] = useState<string[]>([]);

  const [state, formAction, isPending] = useActionState(
    changeAdminPassword,
    initialState,
  );

  useEffect(() => {
    if (state.success) {
      adminNotifications.success(
        "Password changed successfully.",
        "Please sign in again using your new password.",
      );

      router.replace("/admin/login");
      router.refresh();
    } else if (state.error) {
      adminNotifications.error("Password could not be changed", state.error);
    }
  }, [state, router]);

  function toggleVisibility(name: string) {
    setVisibleFields((current) =>
      current.includes(name)
        ? current.filter((field) => field !== name)
        : [...current, name],
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      {passwordFields.map((field) => {
        const visible = visibleFields.includes(field.name);

        return (
          <div key={field.name} className="space-y-2">
            <label
              htmlFor={field.name}
              className="block text-sm font-medium text-[#252C30]"
            >
              {field.label}
            </label>

            <div className="relative">
              <input
                id={field.name}
                name={field.name}
                type={visible ? "text" : "password"}
                autoComplete={field.autocomplete}
                required
                minLength={field.name === "currentPassword" ? 1 : 12}
                maxLength={128}
                placeholder={field.placeholder}
                className="h-12 w-full rounded-lg border border-[#E5E7E5] bg-white px-4 pr-12 text-sm text-[#252C30] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15"
              />

              <button
                type="button"
                onClick={() => toggleVisibility(field.name)}
                aria-label={visible ? "Hide password" : "Show password"}
                aria-pressed={visible}
                className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[#6B7280] transition hover:bg-[#F0F1EE] hover:text-[#252C30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
              >
                {visible ? (
                  <EyeOff aria-hidden="true" className="size-4" />
                ) : (
                  <Eye aria-hidden="true" className="size-4" />
                )}
              </button>
            </div>
          </div>
        );
      })}

      <div className="rounded-lg bg-[#F7F7F4] p-4 text-sm text-[#596368]">
        <p className="font-medium text-[#252C30]">Password requirements</p>
        <ul className="mt-2 list-inside list-disc space-y-1">
          <li>At least 12 characters.</li>
          <li>No more than 128 characters.</li>
          <li>Your new password must differ from your current password.</li>
        </ul>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 text-sm font-semibold text-white transition hover:bg-[#115E59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {isPending ? (
          <>
            <LoaderCircle className="size-4 animate-spin" />
            Updating password...
          </>
        ) : (
          <>
            <KeyRound className="size-4" />
            Update password
          </>
        )}
      </button>
    </form>
  );
}

export function SecurityInformation() {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-[#DCEBE7] bg-[#F3F8F6] p-4">
      <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[#0F766E]" />
      <div>
        <p className="text-sm font-semibold text-[#252C30]">
          Your account is protected
        </p>
        <p className="mt-1 text-sm leading-6 text-[#596368]">
          Passwords are securely hashed. Changing your password signs out all
          active administrator sessions, including this browser.
        </p>
      </div>
    </div>
  );
}
