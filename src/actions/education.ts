"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { getCurrentAdmin } from "@/lib/auth/session";

const educationSchema = z
  .object({
    qualification: z.string().trim().min(2, "Enter a qualification.").max(160),
    institution: z.string().trim().min(2, "Enter an institution.").max(200),
    course: z.string().trim().max(160).optional(),
    description: z.string().trim().max(5000).optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    sortOrder: z.number().int().min(0).max(10000),
    isPublished: z.boolean(),
  })
  .refine(
    (data) => {
      if (!data.startDate || !data.endDate) return true;
      return data.endDate >= data.startDate;
    },
    {
      message: "The end date cannot be earlier than the start date.",
      path: ["endDate"],
    },
  );

export type EducationFormState = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  success?: boolean;
};

export type DeleteEducationState = {
  success?: boolean;
  error?: string;
};

function readString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function optionalValue(value: string): string | undefined {
  const trimmed = value.trim();
  return trimmed || undefined;
}

function parseDate(value: string | undefined): Date | null {
  if (!value) return null;

  const date = new Date(`${value}T00:00:00.000Z`);

  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== value
  ) {
    return null;
  }

  return date;
}

function parseForm(formData: FormData) {
  return educationSchema.safeParse({
    qualification: readString(formData, "qualification"),
    institution: readString(formData, "institution"),
    course: optionalValue(readString(formData, "course")),
    description: optionalValue(readString(formData, "description")),
    startDate: optionalValue(readString(formData, "startDate")) ?? "",
    endDate: optionalValue(readString(formData, "endDate")) ?? "",
    sortOrder: Number(readString(formData, "sortOrder") || "0"),
    isPublished: readString(formData, "isPublished") === "on",
  });
}

function revalidateEducationPaths() {
  revalidatePath("/admin/education");
  revalidatePath("/about");
  revalidatePath("/");
}

export async function createEducation(
  _previousState: EducationFormState,
  formData: FormData,
): Promise<EducationFormState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  const parsed = parseForm(formData);

  if (!parsed.success) {
    return {
      error: "Please review the highlighted fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const data = parsed.data;
  const startDate = parseDate(data.startDate);
  const endDate = parseDate(data.endDate);

  if (
    (data.startDate && !startDate) ||
    (data.endDate && !endDate)
  ) {
    return { error: "Please enter valid education dates." };
  }

  try {
    await prisma.education.create({
      data: {
        qualification: data.qualification,
        institution: data.institution,
        course: data.course ?? null,
        description: data.description ?? null,
        startDate,
        endDate,
        sortOrder: data.sortOrder,
        isPublished: data.isPublished,
      },
    });

    revalidateEducationPaths();
    return { success: true };
  } catch (error) {
    console.error("Education creation failed:", error);
    return { error: "We could not create this education record. Please try again." };
  }
}

export async function updateEducation(
  educationId: string,
  _previousState: EducationFormState,
  formData: FormData,
): Promise<EducationFormState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  if (
    typeof educationId !== "string" ||
    educationId.trim().length === 0 ||
    educationId.length > 100
  ) {
    return { error: "Invalid education reference." };
  }

  const existing = await prisma.education.findUnique({
    where: { id: educationId },
    select: { id: true },
  });

  if (!existing) {
    return { error: "This education record could not be found." };
  }

  const parsed = parseForm(formData);

  if (!parsed.success) {
    return {
      error: "Please review the highlighted fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const data = parsed.data;
  const startDate = parseDate(data.startDate);
  const endDate = parseDate(data.endDate);

  if (
    (data.startDate && !startDate) ||
    (data.endDate && !endDate)
  ) {
    return { error: "Please enter valid education dates." };
  }

  try {
    await prisma.education.update({
      where: { id: educationId },
      data: {
        qualification: data.qualification,
        institution: data.institution,
        course: data.course ?? null,
        description: data.description ?? null,
        startDate,
        endDate,
        sortOrder: data.sortOrder,
        isPublished: data.isPublished,
      },
    });

    revalidateEducationPaths();
    revalidatePath(`/admin/education/${educationId}/edit`);

    return { success: true };
  } catch (error) {
    console.error("Education update failed:", error);
    return { error: "We could not update this education record. Please try again." };
  }
}

export async function deleteEducation(
  educationId: string,
): Promise<DeleteEducationState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  if (
    typeof educationId !== "string" ||
    educationId.trim().length === 0 ||
    educationId.length > 100
  ) {
    return { error: "Invalid education reference." };
  }

  try {
    const education = await prisma.education.findUnique({
      where: { id: educationId },
      select: { id: true },
    });

    if (!education) {
      return { error: "This education record no longer exists." };
    }

    await prisma.education.delete({
      where: { id: educationId },
    });

    revalidateEducationPaths();
    return { success: true };
  } catch (error) {
    console.error("Education deletion failed:", error);
    return { error: "We could not delete this education record. Please try again." };
  }
}
