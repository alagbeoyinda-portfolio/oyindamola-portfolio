import type { Metadata } from "next";
import { Suspense } from "react";
import { ShieldCheck } from "lucide-react";

import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "Administrator Sign In",
  robots: {
    index: false,
    follow: false,
  },
};

function LoginFallback() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F7F4] px-5 py-12">
      <div className="w-full max-w-md animate-pulse rounded-2xl border border-[#E5E7E5] bg-white p-9">
        <div className="mx-auto mb-5 size-14 rounded-2xl bg-[#E5E7E5]" />
        <div className="mx-auto mb-3 h-4 w-40 rounded bg-[#E5E7E5]" />
        <div className="mx-auto h-8 w-64 rounded bg-[#E5E7E5]" />
        <div className="mt-8 h-12 rounded-lg bg-[#E5E7E5]" />
        <div className="mt-4 h-12 rounded-lg bg-[#E5E7E5]" />
      </div>
    </main>
  );
}

function LoginContent() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F7F4] px-5 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-[#0F766E] text-white shadow-sm">
            <ShieldCheck aria-hidden="true" className="size-7" />
          </div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F766E]">
            Portfolio Management
          </p>

          <h1 className="font-display text-3xl text-[#252C30]">
            Administrator sign in
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#6B7280]">
            Sign in to manage your portfolio, projects and professional content.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5E7E5] bg-white p-7 shadow-sm sm:p-9">
          <LoginForm />
        </div>

        <p className="mt-6 text-center text-xs text-[#6B7280]">
          Protected administrator access
        </p>
      </div>
    </main>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginContent />
    </Suspense>
  );
}
