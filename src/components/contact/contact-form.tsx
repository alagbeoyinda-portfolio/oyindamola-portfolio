"use client";

import { useActionState, useEffect } from "react";
import { useRef } from "react";
import { LoaderCircle, Send } from "lucide-react";

import {
  submitContactMessage,
  type ContactFormState,
} from "@/actions/contact";
import { adminNotifications } from "@/lib/admin-notifications";

const initialState: ContactFormState = {};

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);

  const [state, formAction, isPending] = useActionState(
    submitContactMessage,
    initialState,
  );

  useEffect(() => {
    if (state.success) {
      adminNotifications.success(
        "Message sent successfully.",
        "Thank you for reaching out. Your enquiry has been received.",
      );
      formRef.current?.reset();
    } else if (state.error) {
      adminNotifications.error("Message not sent", state.error);
    }
  }, [state]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="contact-name" className="text-sm font-semibold text-charcoal">
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={80}
            placeholder="Enter your full name"
            className="h-12 w-full rounded-xl border border-border bg-white px-4 text-sm text-charcoal outline-none transition placeholder:text-muted-foreground focus:border-teal focus:ring-2 focus:ring-teal/10"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-email" className="text-sm font-semibold text-charcoal">
            Email address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="you@example.com"
            className="h-12 w-full rounded-xl border border-border bg-white px-4 text-sm text-charcoal outline-none transition placeholder:text-muted-foreground focus:border-teal focus:ring-2 focus:ring-teal/10"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-subject" className="text-sm font-semibold text-charcoal">
          Subject <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          maxLength={120}
          placeholder="What would you like to discuss?"
          className="h-12 w-full rounded-xl border border-border bg-white px-4 text-sm text-charcoal outline-none transition placeholder:text-muted-foreground focus:border-teal focus:ring-2 focus:ring-teal/10"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-message" className="text-sm font-semibold text-charcoal">
          Your message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={20}
          maxLength={5000}
          rows={7}
          placeholder="Tell me a little about your enquiry, project or opportunity..."
          className="w-full resize-y rounded-xl border border-border bg-white px-4 py-3 text-sm leading-7 text-charcoal outline-none transition placeholder:text-muted-foreground focus:border-teal focus:ring-2 focus:ring-teal/10"
        />
        <p className="text-xs text-muted-foreground">
          Please provide at least 20 characters.
        </p>
      </div>

      <div
        className="absolute -left-[10000px] top-auto size-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-teal px-7 text-sm font-semibold text-white transition hover:bg-[#115E59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {isPending ? (
          <>
            <LoaderCircle className="size-4 animate-spin" />
            Sending message...
          </>
        ) : (
          <>
            Send message
            <Send className="size-4" />
          </>
        )}
      </button>
    </form>
  );
}
