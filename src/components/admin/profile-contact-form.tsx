"use client";

import { useActionState, useEffect } from "react";
import { LoaderCircle, Save } from "lucide-react";

import {
  updateProfileContact,
  type ProfileContactState,
} from "@/actions/settings";
import { adminNotifications } from "@/lib/admin-notifications";

const initialState: ProfileContactState = {};

const fields = [
  {
    name: "fullName",
    label: "Professional name",
    type: "text",
    placeholder: "Your professional name",
    maxLength: 120,
  },
  {
    name: "email",
    label: "Professional email",
    type: "email",
    placeholder: "hello@example.com",
    maxLength: 254,
  },
  {
    name: "phone",
    label: "Phone number",
    type: "tel",
    placeholder: "+234...",
    maxLength: 40,
  },
  {
    name: "whatsapp",
    label: "WhatsApp number",
    type: "tel",
    placeholder: "+234...",
    maxLength: 40,
  },
  {
    name: "linkedinUrl",
    label: "LinkedIn profile URL",
    type: "url",
    placeholder: "https://www.linkedin.com/in/...",
    maxLength: 500,
  },
  {
    name: "location",
    label: "Professional location",
    type: "text",
    placeholder: "City, Country",
    maxLength: 120,
  },
] as const;

export function ProfileContactForm({
  initialValues,
}: {
  initialValues: {
    fullName: string;
    email: string;
    phone: string;
    whatsapp: string;
    linkedinUrl: string;
    location: string;
  };
}) {
  const [state, formAction, pending] = useActionState(
    updateProfileContact,
    initialState,
  );

  useEffect(() => {
    if (state.success) {
      adminNotifications.success("Professional contact details updated.");
    } else if (state.error) {
      adminNotifications.error("Unable to update contact details", state.error);
    }
  }, [state]);

  return (
    <form action={formAction} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className="space-y-2">
            <label
              htmlFor={`profile-${field.name}`}
              className="block text-sm font-medium text-[#252C30]"
            >
              {field.label}
            </label>
            <input
              id={`profile-${field.name}`}
              name={field.name}
              type={field.type}
              defaultValue={initialValues[field.name]}
              placeholder={field.placeholder}
              maxLength={field.maxLength}
              className="h-12 w-full rounded-lg border border-[#E5E7E5] bg-white px-4 text-sm text-[#252C30] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15"
            />
          </div>
        ))}
      </div>

      <p className="text-xs leading-5 text-[#8A9295]">
        These details are shared with your public portfolio. Your professional
        title and biography remain managed separately.
      </p>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 text-sm font-semibold text-white transition hover:bg-[#115E59] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? (
          <LoaderCircle className="size-4 animate-spin" />
        ) : (
          <Save className="size-4" />
        )}
        Save contact details
      </button>
    </form>
  );
}
