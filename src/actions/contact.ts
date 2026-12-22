"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { consumeContactRateLimit } from "@/lib/auth/rate-limit";


function getClientIp(headerStore: Headers): string {
  // These headers must come from the trusted deployment proxy.
  const forwardedFor = headerStore.get("x-forwarded-for");

  if (forwardedFor) {
    const firstAddress = forwardedFor.split(",")[0]?.trim();

    if (firstAddress) {
      return firstAddress.slice(0, 64);
    }
  }

  const realIp = headerStore.get("x-real-ip")?.trim();

  return realIp ? realIp.slice(0, 64) : "unknown";
}

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().min(20).max(5000),
  website: z.string().max(500).optional().default(""),
});

export type ContactFormState = {
  success?: boolean;
  error?: string;
};

export async function submitContactMessage(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject") || "",
    message: formData.get("message"),
    website: formData.get("website") || "",
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Please check your entries.",
    };
  }

  // Silently accept honeypot submissions without storing them.
  if (parsed.data.website) {
    return { success: true };
  }

  try {
    const settings = await prisma.siteSettings.findUnique({
      where: { id: "main" },
      select: { contactFormEnabled: true },
    });

    if (settings?.contactFormEnabled === false) {
      return {
        error: "The contact form is temporarily unavailable. Please use the email address provided.",
      };
    }

    const requestHeaders = await headers();
    const ipAddress = getClientIp(requestHeaders);

    const rateLimit = await consumeContactRateLimit(ipAddress);

    if (rateLimit.blocked) {
      return {
        error: "Too many submissions. Please try again in 15 minutes.",
      };
    }

    await prisma.contactMessage.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject || null,
        message: parsed.data.message,
      },
    });

    revalidatePath("/admin/contact");

    return { success: true };
  } catch (error) {
    console.error("Contact message submission failed:", error);

    return {
      error: "We could not send your message. Please try again later.",
    };
  }
}
