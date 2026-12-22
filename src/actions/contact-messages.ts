"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { getCurrentAdmin } from "@/lib/auth/session";

const messageIdSchema = z.string().trim().min(1).max(100);

export type ContactMessageActionResult = {
  success?: boolean;
  error?: string;
};

export async function markContactMessageAsRead(
  messageId: string,
): Promise<ContactMessageActionResult> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  const parsedId = messageIdSchema.safeParse(messageId);

  if (!parsedId.success) {
    return { error: "Invalid message reference." };
  }

  try {
    const message = await prisma.contactMessage.findUnique({
      where: { id: parsedId.data },
      select: { id: true, status: true },
    });

    if (!message) {
      return { error: "This message could not be found." };
    }

    if (message.status === "ARCHIVED") {
      return { error: "Archived messages cannot be marked as read." };
    }

    await prisma.contactMessage.update({
      where: { id: message.id },
      data: {
        status: "READ",
        readAt: new Date(),
      },
    });

    revalidatePath("/admin/contact");

    return { success: true };
  } catch (error) {
    console.error("Marking contact message as read failed:", error);
    return { error: "We could not update this message. Please try again." };
  }
}

export async function archiveContactMessage(
  messageId: string,
): Promise<ContactMessageActionResult> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  const parsedId = messageIdSchema.safeParse(messageId);

  if (!parsedId.success) {
    return { error: "Invalid message reference." };
  }

  try {
    const message = await prisma.contactMessage.findUnique({
      where: { id: parsedId.data },
      select: { id: true },
    });

    if (!message) {
      return { error: "This message could not be found." };
    }

    await prisma.contactMessage.update({
      where: { id: message.id },
      data: { status: "ARCHIVED" },
    });

    revalidatePath("/admin/contact");

    return { success: true };
  } catch (error) {
    console.error("Archiving contact message failed:", error);
    return { error: "We could not archive this message. Please try again." };
  }
}

export async function deleteContactMessage(
  messageId: string,
): Promise<ContactMessageActionResult> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  const parsedId = messageIdSchema.safeParse(messageId);

  if (!parsedId.success) {
    return { error: "Invalid message reference." };
  }

  try {
    const message = await prisma.contactMessage.findUnique({
      where: { id: parsedId.data },
      select: { id: true },
    });

    if (!message) {
      return { error: "This message could not be found." };
    }

    await prisma.contactMessage.delete({
      where: { id: message.id },
    });

    revalidatePath("/admin/contact");

    return { success: true };
  } catch (error) {
    console.error("Deleting contact message failed:", error);
    return { error: "We could not delete this message. Please try again." };
  }
}
