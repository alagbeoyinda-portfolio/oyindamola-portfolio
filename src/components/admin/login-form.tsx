"use client";

import { useActionState, useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";

import { adminNotifications } from "@/lib/admin-notifications";

import { loginAdmin, type LoginState } from "@/actions/auth";

const initialState: LoginState = {};

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const [state, formAction, isPending] = useActionState(
    loginAdmin,
    initialState,
  );

  const hasHandledSuccess = useRef(false);

  useEffect(() => {
    if (!state.success || hasHandledSuccess.current) {
      return;
    }

    hasHandledSuccess.current = true;

    adminNotifications.success(
      "Welcome back!",
      "You have successfully signed in.",
    );

    router.replace("/admin");
    router.refresh();
  }, [state.success, router]);

  return (
    <form action={formAction} className="space-y-5">
      <div className="space-y-2">
        <label
          htmlFor="email"
          className="block text-sm font-medium text-[#252C30]"
        >
          Email address
        </label>

        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          maxLength={254}
          placeholder="you@example.com"
          className="h-12 w-full rounded-lg border border-[#E5E7E5] bg-white px-4 text-sm text-[#1A1A1A] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="password"
          className="block text-sm font-medium text-[#252C30]"
        >
          Password
        </label>

        <div className="relative">
          <LockKeyhole
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#9CA3AF]"
          />

          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            maxLength={128}
            placeholder="Enter your password"
            className="h-12 w-full rounded-lg border border-[#E5E7E5] bg-white pl-11 pr-12 text-sm text-[#1A1A1A] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15"
          />

          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-[#6B7280] transition hover:bg-[#F0F1EE] hover:text-[#252C30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            {showPassword ? (
              <EyeOff aria-hidden="true" className="size-4" />
            ) : (
              <Eye aria-hidden="true" className="size-4" />
            )}
          </button>
        </div>
      </div>

      {state.error && (
        <p
          role="alert"
          aria-live="polite"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 text-sm font-semibold text-white transition hover:bg-[#115E59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isPending ? (
          <>
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
            Signing in...
          </>
        ) : (
          <>
            <ShieldCheck aria-hidden="true" className="size-4" />
            Sign in securely
          </>
        )}
      </button>
    </form>
  );
}
