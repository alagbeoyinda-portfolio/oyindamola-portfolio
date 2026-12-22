"use client";

import { useActionState, useEffect } from "react";
import { LoaderCircle, Save } from "lucide-react";

import {
  updateContactFormSetting,
  type ContactFormSettingState,
} from "@/actions/settings";
import { adminNotifications } from "@/lib/admin-notifications";

const initialState: ContactFormSettingState = {};

export function ContactFormSetting({
  enabled,
}: {
  enabled: boolean;
}) {
  const [state, formAction, pending] = useActionState(
    updateContactFormSetting,
    initialState,
  );

  useEffect(() => {
    if (state.success) {
      adminNotifications.success("Contact form setting updated.");
    } else if (state.error) {
      adminNotifications.error("Unable to update contact form", state.error);
    }
  }, [state]);

  return (
    <form action={formAction} className="space-y-5">
      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          name="contactFormEnabled"
          defaultChecked={enabled}
          className="mt-1 size-4 cursor-pointer accent-[#0F766E]"
        />
        <span>
          <span className="block text-sm font-semibold text-[#252C30]">
            Accept new contact messages
          </span>
          <span className="mt-1 block text-sm leading-6 text-[#6B7280]">
            When enabled, visitors can submit enquiries through the public
            Contact page. When disabled, the form will not accept submissions.
          </span>
        </span>
      </label>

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
        Save preference
      </button>
    </form>
  );
}
