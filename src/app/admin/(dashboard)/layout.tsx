import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { ExternalLink, ShieldCheck } from "lucide-react";

import { AdminNavigation } from "@/components/admin/admin-navigation";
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
      <header className="relative z-20 border-b border-[#E5E7E5] bg-white">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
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
            <Link href="/" target="_blank" rel="noopener noreferrer" aria-label="View public portfolio" className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#E5E7E5] px-3 text-sm font-medium text-[#252C30] transition hover:bg-[#F7F7F4]"><ExternalLink className="size-4" /><span className="hidden sm:inline">View portfolio</span></Link>
            <LogoutButton />
          </div>
        </div>
      </header>

      <div className="mx-auto flex min-h-[calc(100vh-73px)] max-w-[1600px] flex-col lg:flex-row">
        <AdminNavigation />
        <main className="min-w-0 flex-1 px-5 py-7 sm:px-8 sm:py-9">
          {children}
        </main>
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
