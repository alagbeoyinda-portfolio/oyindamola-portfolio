"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";
import { getCurrentAdmin, deleteAdminSession } from "@/lib/auth/session";
import { hashPassword, verifyPassword } from "@/lib/auth/password";

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1).max(128),
    newPassword: z.string().min(12).max(128),
    confirmPassword: z.string().min(1).max(128),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "The new passwords do not match.",
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    path: ["newPassword"],
    message: "Your new password must be different from your current password.",
  });

export type ChangePasswordState = {
  success?: boolean;
  error?: string;
};

export async function changeAdminPassword(
  _previousState: ChangePasswordState,
  formData: FormData,
): Promise<ChangePasswordState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return {
      error: "Your session has expired. Please sign in again.",
    };
  }

  const parsed = changePasswordSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Please check your entries.",
    };
  }

  try {
    const adminAccount = await prisma.adminUser.findUnique({
      where: { id: admin.id },
      select: { passwordHash: true },
    });

    if (!adminAccount) {
      return { error: "Administrator account could not be found." };
    }

    const currentPasswordIsValid = await verifyPassword(
      adminAccount.passwordHash,
      parsed.data.currentPassword,
    );

    if (!currentPasswordIsValid) {
      return { error: "Your current password is incorrect." };
    }

    const newPasswordHash = await hashPassword(parsed.data.newPassword);

    await prisma.$transaction([
      prisma.adminUser.update({
        where: { id: admin.id },
        data: { passwordHash: newPasswordHash },
      }),
      prisma.adminSession.deleteMany({
        where: { adminId: admin.id },
      }),
    ]);

    // The database sessions are now revoked. Remove this browser's cookie.
    await deleteAdminSession();

    return { success: true };
  } catch (error) {
    console.error("Administrator password change failed:", error);

    return {
      error: "We could not update your password. Please try again.",
    };
  }
}


const profileContactSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.union([z.literal(""), z.string().email().max(254)]),
  phone: z.string().trim().max(40),
  whatsapp: z.string().trim().max(40),
  linkedinUrl: z.union([z.literal(""), z.string().url().max(500)]),
  location: z.string().trim().max(120),
});

export type ProfileContactState = {
  success?: boolean;
  error?: string;
};

export async function updateProfileContact(
  _previousState: ProfileContactState,
  formData: FormData,
): Promise<ProfileContactState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  const parsed = profileContactSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    whatsapp: formData.get("whatsapp"),
    linkedinUrl: formData.get("linkedinUrl"),
    location: formData.get("location"),
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Please check your entries.",
    };
  }

  try {
    const profile = await prisma.profile.findUnique({
      where: { id: "main" },
      select: { id: true },
    });

    if (!profile) {
      return {
        error:
          "The professional profile has not been set up yet. No profile was created or changed.",
      };
    }

    await prisma.profile.update({
      where: { id: profile.id },
      data: {
        fullName: parsed.data.fullName,
        email: parsed.data.email || null,
        phone: parsed.data.phone || null,
        whatsapp: parsed.data.whatsapp || null,
        linkedinUrl: parsed.data.linkedinUrl || null,
        location: parsed.data.location || null,
      },
    });

    revalidatePath("/admin/settings");
    revalidatePath("/contact");
    revalidatePath("/");

    return { success: true };
  } catch (error) {
    console.error("Updating profile contact details failed:", error);
    return { error: "We could not save your contact details. Please try again." };
  }
}

export type ContactFormSettingState = {
  success?: boolean;
  error?: string;
};

export async function updateContactFormSetting(
  _previousState: ContactFormSettingState,
  formData: FormData,
): Promise<ContactFormSettingState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  const enabled = formData.get("contactFormEnabled") === "on";

  try {
    await prisma.siteSettings.upsert({
      where: { id: "main" },
      update: { contactFormEnabled: enabled },
      create: {
        id: "main",
        siteTitle: "Oyindamola Alagbe | Project Manager",
        siteDescription:
          "The professional portfolio of Oyindamola Alagbe, a Project Management professional with experience in strategic planning, project delivery, budgeting and Agile project management.",
        seoKeywords: [
          "Oyindamola Alagbe",
          "Project Manager",
          "Agile Project Management",
          "Project Delivery",
          "Strategic Planning",
        ],
        contactFormEnabled: enabled,
      },
    });

    revalidatePath("/admin/settings");
    revalidatePath("/contact");

    return { success: true };
  } catch (error) {
    console.error("Updating contact form setting failed:", error);
    return { error: "We could not update the contact form setting. Please try again." };
  }
}
