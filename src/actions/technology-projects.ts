"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { getCurrentAdmin } from "@/lib/auth/session";

const technologyProjectSchema = z
  .object({
    name: z.string().trim().min(2, "Enter a project name.").max(160),
    role: z.string().trim().min(2, "Enter the project role.").max(160),
    organisation: z.string().trim().max(200).optional(),
    description: z.string().trim().min(10, "Enter a project description.").max(5000),
    startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid start date."),
    endDate: z.string().optional(),
    status: z.enum(["IN_PROGRESS", "COMPLETED", "ON_HOLD"]),
    responsibilities: z.string().max(10000),
    deliveryFocus: z.string().max(5000),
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

export type TechnologyProjectFormState = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  success?: boolean;
};

export type DeleteTechnologyProjectState = {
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
  return technologyProjectSchema.safeParse({
    name: readString(formData, "name"),
    role: readString(formData, "role"),
    organisation: optionalValue(readString(formData, "organisation")),
    description: readString(formData, "description"),
    startDate: readString(formData, "startDate"),
    endDate: optionalValue(readString(formData, "endDate")),
    status: readString(formData, "status"),
    responsibilities: readString(formData, "responsibilities"),
    deliveryFocus: readString(formData, "deliveryFocus"),
    sortOrder: Number(readString(formData, "sortOrder") || "0"),
    isPublished: readString(formData, "isPublished") === "on",
  });
}

function revalidateTechnologyProjectPaths() {
  revalidatePath("/admin/technology-projects");
  revalidatePath("/experience");
  revalidatePath("/");
}

export async function createTechnologyProject(
  _previousState: TechnologyProjectFormState,
  formData: FormData,
): Promise<TechnologyProjectFormState> {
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
    return { error: "Please enter valid project dates." };
  }

  try {
    await prisma.technologyProject.create({
      data: {
        name: data.name,
        role: data.role,
        organisation: data.organisation ?? null,
        description: data.description,
        startDate,
        endDate,
        status: data.status,
        responsibilities: toLines(data.responsibilities),
        deliveryFocus: toLines(data.deliveryFocus),
        sortOrder: data.sortOrder,
        isPublished: data.isPublished,
      },
    });

    revalidateTechnologyProjectPaths();
    return { success: true };
  } catch (error) {
    console.error("Technology project creation failed:", error);
    return { error: "We could not create this project. Please try again." };
  }
}

export async function updateTechnologyProject(
  projectId: string,
  _previousState: TechnologyProjectFormState,
  formData: FormData,
): Promise<TechnologyProjectFormState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  if (
    typeof projectId !== "string" ||
    projectId.trim().length === 0 ||
    projectId.length > 100
  ) {
    return { error: "Invalid project reference." };
  }

  const existing = await prisma.technologyProject.findUnique({
    where: { id: projectId },
    select: { id: true },
  });

  if (!existing) {
    return { error: "This technology project could not be found." };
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
    return { error: "Please enter valid project dates." };
  }

  try {
    await prisma.technologyProject.update({
      where: { id: projectId },
      data: {
        name: data.name,
        role: data.role,
        organisation: data.organisation ?? null,
        description: data.description,
        startDate,
        endDate,
        status: data.status,
        responsibilities: toLines(data.responsibilities),
        deliveryFocus: toLines(data.deliveryFocus),
        sortOrder: data.sortOrder,
        isPublished: data.isPublished,
      },
    });

    revalidateTechnologyProjectPaths();
    revalidatePath(`/admin/technology-projects/${projectId}/edit`);

    return { success: true };
  } catch (error) {
    console.error("Technology project update failed:", error);
    return { error: "We could not update this project. Please try again." };
  }
}

export async function deleteTechnologyProject(
  projectId: string,
): Promise<DeleteTechnologyProjectState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  if (
    typeof projectId !== "string" ||
    projectId.trim().length === 0 ||
    projectId.length > 100
  ) {
    return { error: "Invalid project reference." };
  }

  try {
    const project = await prisma.technologyProject.findUnique({
      where: { id: projectId },
      select: { id: true },
    });

    if (!project) {
      return { error: "This technology project could not be found." };
    }

    await prisma.technologyProject.delete({
      where: { id: projectId },
    });

    revalidateTechnologyProjectPaths();
    return { success: true };
  } catch (error) {
    console.error("Technology project deletion failed:", error);
    return { error: "We could not delete this project. Please try again." };
  }
}
