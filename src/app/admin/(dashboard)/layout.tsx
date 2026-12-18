import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { LayoutDashboard, ShieldCheck } from "lucide-react";

import { LogoutButton } from "@/components/admin/logout-button";
import { getCurrentAdmin } from "@/lib/auth/session";

function AdminFallback() {
  return (
    <div className="min-h-screen animate-pulse bg-[#F7F7F4]">
      <div className="h-18.25 border-b border-[#E5E7E5] bg-white" />

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="h-8 w-64 rounded bg-[#E5E7E5]" />
        <div className="mt-8 h-48 rounded-xl bg-white" />
      </div>
    </div>
  );
}

async function AdminSessionGate({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const admin = await getCurrentAdmin();

  if (!admin) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-[#F7F7F4]">
      <header className="border-b border-[#E5E7E5] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/admin" className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#0F766E] text-white">
              <ShieldCheck className="size-5" />
            </span>

            <span>
              <span className="block text-sm font-bold text-[#252C30]">
                Portfolio CMS
              </span>
              <span className="block text-xs text-[#6B7280]">
                Administration
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-[#252C30]">
                {admin.name}
              </p>
              <p className="text-xs text-[#6B7280]">Administrator</p>
            </div>

            <LogoutButton />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <nav className="mb-8 flex items-center gap-2 text-sm text-[#6B7280]">
          <LayoutDashboard className="size-4" />
          <span>Administration</span>
          <span>/</span>
          <span className="font-medium text-[#252C30]">Overview</span>
        </nav>

        {children}
      </div>
    </div>
  );
}

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Suspense fallback={<AdminFallback />}>
      <AdminSessionGate>{children}</AdminSessionGate>
    </Suspense>
  );
}
