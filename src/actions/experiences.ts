"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { getCurrentAdmin } from "@/lib/auth/session";

const experienceSchema = z
  .object({
    jobTitle: z.string().trim().min(2, "Enter a job title.").max(160),
    organisation: z.string().trim().min(2, "Enter an organisation.").max(160),
    employmentType: z.string().trim().max(100).optional(),
    location: z.string().trim().max(160).optional(),
    description: z.string().trim().max(5000).optional(),
    responsibilities: z.string().max(10000),
    achievements: z.string().max(10000),
    startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid start date."),
    endDate: z.string().optional(),
    sortOrder: z.number().int().min(0).max(10000),
    isPublished: z.boolean(),
  })
  .refine(
    (data) => !data.endDate || data.endDate >= data.startDate,
    {
      message: "The end date cannot be earlier than the start date.",
      path: ["endDate"],
    },
  );

export type ExperienceFormState = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  success?: boolean;
};

function readString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function optionalValue(value: string): string | undefined {
  const trimmed = value.trim();
  return trimmed || undefined;
}

function toLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseDate(value: string): Date | null {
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
  return experienceSchema.safeParse({
    jobTitle: readString(formData, "jobTitle"),
    organisation: readString(formData, "organisation"),
    employmentType: optionalValue(readString(formData, "employmentType")),
    location: optionalValue(readString(formData, "location")),
    description: optionalValue(readString(formData, "description")),
    responsibilities: readString(formData, "responsibilities"),
    achievements: readString(formData, "achievements"),
    startDate: readString(formData, "startDate"),
    endDate: optionalValue(readString(formData, "endDate")),
    sortOrder: Number(readString(formData, "sortOrder") || "0"),
    isPublished: readString(formData, "isPublished") === "on",
  });
}

function revalidateExperiencePaths() {
  revalidatePath("/admin/experiences");
  revalidatePath("/experience");
  revalidatePath("/");
}

export async function createExperience(
  _previousState: ExperienceFormState,
  formData: FormData,
): Promise<ExperienceFormState> {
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
  const endDate = data.endDate ? parseDate(data.endDate) : null;

  if (!startDate || (data.endDate && !endDate)) {
    return { error: "Please enter valid employment dates." };
  }

  try {
    await prisma.experience.create({
      data: {
        jobTitle: data.jobTitle,
        organisation: data.organisation,
        employmentType: data.employmentType ?? null,
        location: data.location ?? null,
        description: data.description ?? null,
        responsibilities: toLines(data.responsibilities),
        achievements: toLines(data.achievements),
        startDate,
        endDate,
        sortOrder: data.sortOrder,
        isPublished: data.isPublished,
      },
    });

    revalidateExperiencePaths();
    return { success: true };
  } catch (error) {
    console.error("Experience creation failed:", error);
    return { error: "We could not create this experience. Please try again." };
  }
}

export async function updateExperience(
  experienceId: string,
  _previousState: ExperienceFormState,
  formData: FormData,
): Promise<ExperienceFormState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  if (
    typeof experienceId !== "string" ||
    experienceId.trim().length === 0 ||
    experienceId.length > 100
  ) {
    return { error: "Invalid experience reference." };
  }

  const existing = await prisma.experience.findUnique({
    where: { id: experienceId },
    select: { id: true },
  });

  if (!existing) {
    return { error: "This experience could not be found." };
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
  const endDate = data.endDate ? parseDate(data.endDate) : null;

  if (!startDate || (data.endDate && !endDate)) {
    return { error: "Please enter valid employment dates." };
  }

  try {
    await prisma.experience.update({
      where: { id: experienceId },
      data: {
        jobTitle: data.jobTitle,
        organisation: data.organisation,
        employmentType: data.employmentType ?? null,
        location: data.location ?? null,
        description: data.description ?? null,
        responsibilities: toLines(data.responsibilities),
        achievements: toLines(data.achievements),
        startDate,
        endDate,
        sortOrder: data.sortOrder,
        isPublished: data.isPublished,
      },
    });

    revalidateExperiencePaths();
    revalidatePath(`/admin/experiences/${experienceId}/edit`);

    return { success: true };
  } catch (error) {
    console.error("Experience update failed:", error);
    return { error: "We could not update this experience. Please try again." };
  }
}

export type DeleteExperienceState = {
  success?: boolean;
  error?: string;
};

export async function deleteExperience(
  experienceId: string,
): Promise<DeleteExperienceState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  if (
    typeof experienceId !== "string" ||
    experienceId.trim().length === 0 ||
    experienceId.length > 100
  ) {
    return { error: "Invalid experience reference." };
  }

  try {
    const experience = await prisma.experience.findUnique({
      where: { id: experienceId },
      select: { id: true },
    });

    if (!experience) {
      return { error: "This experience no longer exists." };
    }

    await prisma.experience.delete({
      where: { id: experienceId },
    });

    revalidateExperiencePaths();
    return { success: true };
  } catch (error) {
    console.error("Experience deletion failed:", error);
    return { error: "We could not delete this experience. Please try again." };
  }
}
