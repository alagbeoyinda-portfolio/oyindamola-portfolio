import { connection } from "next/server";
import {
  KeyRound,
  Settings,
  UserRound,
  MessageSquare,
  FileText,
} from "lucide-react";

import { prisma } from "@/lib/prisma";
import {
  ChangePasswordForm,
  SecurityInformation,
} from "@/components/admin/change-password-form";
import { ProfileContactForm } from "@/components/admin/profile-contact-form";
import { ContactFormSetting } from "@/components/admin/contact-form-setting";
import { CvManagementForm } from "@/components/admin/cv-management-form";

export const metadata = {
  title: "Settings | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminSettingsPage() {
  await connection();

  const [profile, siteSettings] = await Promise.all([
    prisma.profile.findUnique({
      where: { id: "main" },
      select: {
        fullName: true,
        email: true,
        phone: true,
        whatsapp: true,
        linkedinUrl: true,
        location: true,
        cvUrl: true,
      },
    }),
    prisma.siteSettings.findUnique({
      where: { id: "main" },
      select: { contactFormEnabled: true },
    }),
  ]);

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <div className="flex items-center gap-2 text-sm font-medium text-[#0F766E]">
          <Settings className="size-4" />
          Administration
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#252C30] sm:text-3xl">
          Settings
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#6B7280]">
          Manage your administrator account, public professional contact
          information and contact form preferences.
        </p>
      </div>

      <section className="overflow-hidden rounded-2xl border border-[#E5E7E5] bg-white">
        <div className="border-b border-[#E5E7E5] px-5 py-5 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#E8F3F1] text-[#0F766E]">
              <UserRound className="size-5" />
            </span>
            <div>
              <h2 className="font-semibold text-[#252C30]">
                Profile & Contact
              </h2>
              <p className="mt-1 text-xs text-[#6B7280]">
                Manage the contact details displayed on your public portfolio.
              </p>
            </div>
          </div>
        </div>

        <div className="px-5 py-6 sm:px-7">
          {profile ? (
            <ProfileContactForm
              initialValues={{
                fullName: profile.fullName,
                email: profile.email ?? "",
                phone: profile.phone ?? "",
                whatsapp: profile.whatsapp ?? "",
                linkedinUrl: profile.linkedinUrl ?? "",
                location: profile.location ?? "",
              }}
            />
          ) : (
            <div className="rounded-xl border border-[#E5E7E5] bg-[#F7F7F4] p-4">
              <p className="text-sm font-semibold text-[#252C30]">
                Professional profile not configured
              </p>
              <p className="mt-1 text-sm leading-6 text-[#6B7280]">
                A Profile record must be created with the verified professional
                name, title and summary before contact details can be managed
                here. No incomplete profile has been created.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-[#E5E7E5] bg-white">
        <div className="border-b border-[#E5E7E5] px-5 py-5 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#E8F3F1] text-[#0F766E]">
              <FileText className="size-5" />
            </span>
            <div>
              <h2 className="font-semibold text-[#252C30]">CV Management</h2>
              <p className="mt-1 text-xs text-[#6B7280]">
                Upload or replace the CV visitors can download from your
                homepage.
              </p>
            </div>
          </div>
        </div>

        <div className="px-5 py-6 sm:px-7">
          {profile ? (
            <CvManagementForm currentCvUrl={profile.cvUrl ?? null} />
          ) : (
            <p className="text-sm text-[#6B7280]">
              Configure your professional profile before uploading a CV.
            </p>
          )}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-[#E5E7E5] bg-white">
        <div className="border-b border-[#E5E7E5] px-5 py-5 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#E8F3F1] text-[#0F766E]">
              <MessageSquare className="size-5" />
            </span>
            <div>
              <h2 className="font-semibold text-[#252C30]">Contact Form</h2>
              <p className="mt-1 text-xs text-[#6B7280]">
                Control whether visitors can send new enquiries.
              </p>
            </div>
          </div>
        </div>
        <div className="px-5 py-6 sm:px-7">
          <ContactFormSetting
            enabled={siteSettings?.contactFormEnabled ?? true}
          />
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-[#E5E7E5] bg-white">
        <div className="border-b border-[#E5E7E5] px-5 py-5 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#E8F3F1] text-[#0F766E]">
              <KeyRound className="size-5" />
            </span>
            <div>
              <h2 className="font-semibold text-[#252C30]">
                Account & Security
              </h2>
              <p className="mt-1 text-xs text-[#6B7280]">
                Change your administrator password.
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-6 px-5 py-6 sm:px-7">
          <SecurityInformation />
          <ChangePasswordForm />
        </div>
      </section>
    </div>
  );
}
