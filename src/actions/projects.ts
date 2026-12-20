"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { getCurrentAdmin } from "@/lib/auth/session";

const projectSchema = z
  .object({
    title: z.string().trim().min(3, "Enter a project title.").max(160),
    summary: z.string().trim().min(10, "Enter a project summary.").max(600),
    description: z.string().trim().max(10000).optional(),
    role: z.string().trim().max(160).optional(),
    organisation: z.string().trim().max(160).optional(),
    category: z.string().trim().max(100).optional(),
    context: z.string().trim().max(5000).optional(),
    objectives: z.string().trim().max(5000).optional(),
    responsibilities: z.string().max(5000).optional(),
    team: z.string().trim().max(500).optional(),
    methodology: z.string().trim().max(5000).optional(),
    tools: z.string().max(2000).optional(),
    challenges: z.string().trim().max(5000).optional(),
    deliverables: z.string().trim().max(5000).optional(),
    outcomes: z.string().trim().max(5000).optional(),
    lessonsLearned: z.string().trim().max(5000).optional(),
    liveUrl: z.url({ protocol: /^https?$/ }).optional(),
    repositoryUrl: z.url({ protocol: /^https?$/ }).optional(),
    caseStudyUrl: z.url({ protocol: /^https?$/ }).optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    status: z.enum([
      "PLANNING",
      "IN_PROGRESS",
      "ON_HOLD",
      "COMPLETED",
      "ARCHIVED",
    ]),
    publication: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
    featured: z.boolean(),
  })
  .refine(
    (data) =>
      !data.startDate || !data.endDate || data.endDate >= data.startDate,
    {
      message: "The end date cannot be earlier than the start date.",
      path: ["endDate"],
    },
  );

const mediaSelectionSchema = z.object({
  coverImageId: z.string().max(100),
  galleryImages: z
    .array(
      z.object({
        mediaAssetId: z.string().min(1).max(100),
        altText: z.string().max(300).nullable(),
      }),
    )
    .max(20),
}).superRefine((data, ctx) => {
  const ids = data.galleryImages.map((image) => image.mediaAssetId);

  if (new Set(ids).size !== ids.length) {
    ctx.addIssue({
      code: "custom",
      message: "A gallery image cannot be added more than once.",
      path: ["galleryImages"],
    });
  }
});

type MediaSelection = z.infer<typeof mediaSelectionSchema>;

function parseMediaSelection(formData: FormData): MediaSelection | null {
  try {
    const rawGallery = readString(formData, "galleryImages");
    const parsed = mediaSelectionSchema.safeParse({
      coverImageId: readString(formData, "coverImageId").trim(),
      galleryImages: JSON.parse(rawGallery || "[]"),
    });

    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

async function mediaSelectionExists(
  selection: MediaSelection,
): Promise<boolean> {
  const ids = [
    ...(selection.coverImageId ? [selection.coverImageId] : []),
    ...selection.galleryImages.map((image) => image.mediaAssetId),
  ];

  const uniqueIds = [...new Set(ids)];

  if (uniqueIds.length === 0) return true;

  const assets = await prisma.mediaAsset.findMany({
    where: { id: { in: uniqueIds } },
    select: { id: true },
  });

  return assets.length === uniqueIds.length;
}

export type CreateProjectState = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  success?: boolean;
};

export type UpdateProjectState = CreateProjectState;

function readString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function optionalValue(value: string): string | undefined {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function toLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function createSlug(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function createUniqueSlug(title: string): Promise<string> {
  const baseSlug = createSlug(title).slice(0, 140) || "project";
  let candidate = baseSlug;
  let suffix = 2;

  while (await prisma.project.findUnique({ where: { slug: candidate } })) {
    candidate = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  return candidate;
}

export async function createProject(
  _previousState: CreateProjectState,
  formData: FormData,
): Promise<CreateProjectState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  const parsed = projectSchema.safeParse({
    title: readString(formData, "title"),
    summary: readString(formData, "summary"),
    description: optionalValue(readString(formData, "description")),
    role: optionalValue(readString(formData, "role")),
    organisation: optionalValue(readString(formData, "organisation")),
    category: optionalValue(readString(formData, "category")),
    context: optionalValue(readString(formData, "context")),
    objectives: optionalValue(readString(formData, "objectives")),
    responsibilities: readString(formData, "responsibilities"),
    team: optionalValue(readString(formData, "team")),
    methodology: optionalValue(readString(formData, "methodology")),
    tools: readString(formData, "tools"),
    challenges: optionalValue(readString(formData, "challenges")),
    deliverables: optionalValue(readString(formData, "deliverables")),
    outcomes: optionalValue(readString(formData, "outcomes")),
    lessonsLearned: optionalValue(readString(formData, "lessonsLearned")),
    liveUrl: optionalValue(readString(formData, "liveUrl")),
    repositoryUrl: optionalValue(readString(formData, "repositoryUrl")),
    caseStudyUrl: optionalValue(readString(formData, "caseStudyUrl")),
    startDate: optionalValue(readString(formData, "startDate")),
    endDate: optionalValue(readString(formData, "endDate")),
    status: readString(formData, "status"),
    publication: readString(formData, "publication"),
    featured: formData.get("featured") === "on",
  });

  if (!parsed.success) {
    return {
      error: "Please review the highlighted fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const mediaSelection = parseMediaSelection(formData);

  if (!mediaSelection) {
    return { error: "Please review your cover image and gallery selections." };
  }

  if (!(await mediaSelectionExists(mediaSelection))) {
    return {
      error: "One or more selected images no longer exist. Refresh the media library and try again.",
    };
  }

  const data = parsed.data;

  const startDate = data.startDate
    ? new Date(`${data.startDate}T00:00:00.000Z`)
    : null;

  const endDate = data.endDate
    ? new Date(`${data.endDate}T00:00:00.000Z`)
    : null;

  if (
    (startDate && Number.isNaN(startDate.getTime())) ||
    (endDate && Number.isNaN(endDate.getTime()))
  ) {
    return { error: "Please enter valid project dates." };
  }

  try {
    const slug = await createUniqueSlug(data.title);

    await prisma.$transaction(async (tx) => {
      await tx.project.create({
        data: {
          title: data.title,
          slug,
          summary: data.summary,
          description: data.description,
          role: data.role,
          organisation: data.organisation,
          category: data.category,
          context: data.context,
          objectives: data.objectives,
          responsibilities: toLines(data.responsibilities ?? ""),
          team: data.team,
          methodology: data.methodology,
          tools: toLines(data.tools ?? ""),
          challenges: data.challenges,
          deliverables: data.deliverables,
          outcomes: data.outcomes,
          lessonsLearned: data.lessonsLearned,
          liveUrl: data.liveUrl ?? null,
          repositoryUrl: data.repositoryUrl ?? null,
          caseStudyUrl: data.caseStudyUrl ?? null,
          startDate,
          endDate,
          status: data.status,
          publication: data.publication,
          featured: data.featured,
          publishedAt: data.publication === "PUBLISHED" ? new Date() : null,
          coverImageId: mediaSelection.coverImageId || null,
          images: {
            create: mediaSelection.galleryImages.map((image, index) => ({
              mediaAssetId: image.mediaAssetId,
              altText: image.altText,
              sortOrder: index,
            })),
          },
        },
      });
    });

    revalidatePath("/admin/projects");
    revalidatePath("/projects");

    return { success: true };
  } catch (error) {
    console.error("Project creation failed:", error);

    return {
      error: "We could not create this project. Please try again.",
    };
  }
}


async function createUniqueUpdatedSlug(
  title: string,
  projectId: string,
): Promise<string> {
  const baseSlug = createSlug(title).slice(0, 140) || "project";
  let candidate = baseSlug;
  let suffix = 2;

  while (true) {
    const existing = await prisma.project.findUnique({
      where: { slug: candidate },
      select: { id: true },
    });

    if (!existing || existing.id === projectId) {
      return candidate;
    }

    candidate = `${baseSlug}-${suffix}`;
    suffix += 1;
  }
}

export async function updateProject(
  projectId: string,
  _previousState: UpdateProjectState,
  formData: FormData,
): Promise<UpdateProjectState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  if (!projectId || projectId.length > 100) {
    return { error: "Invalid project reference." };
  }

  const existingProject = await prisma.project.findUnique({
    where: { id: projectId },
    select: {
      id: true,
      publication: true,
      publishedAt: true,
    },
  });

  if (!existingProject) {
    return { error: "This project could not be found." };
  }

  const parsed = projectSchema.safeParse({
    title: readString(formData, "title"),
    summary: readString(formData, "summary"),
    description: optionalValue(readString(formData, "description")),
    role: optionalValue(readString(formData, "role")),
    organisation: optionalValue(readString(formData, "organisation")),
    category: optionalValue(readString(formData, "category")),
    context: optionalValue(readString(formData, "context")),
    objectives: optionalValue(readString(formData, "objectives")),
    responsibilities: readString(formData, "responsibilities"),
    team: optionalValue(readString(formData, "team")),
    methodology: optionalValue(readString(formData, "methodology")),
    tools: readString(formData, "tools"),
    challenges: optionalValue(readString(formData, "challenges")),
    deliverables: optionalValue(readString(formData, "deliverables")),
    outcomes: optionalValue(readString(formData, "outcomes")),
    lessonsLearned: optionalValue(readString(formData, "lessonsLearned")),
    liveUrl: optionalValue(readString(formData, "liveUrl")),
    repositoryUrl: optionalValue(readString(formData, "repositoryUrl")),
    caseStudyUrl: optionalValue(readString(formData, "caseStudyUrl")),
    startDate: optionalValue(readString(formData, "startDate")),
    endDate: optionalValue(readString(formData, "endDate")),
    status: readString(formData, "status"),
    publication: readString(formData, "publication"),
    featured: formData.get("featured") === "on",
  });

  if (!parsed.success) {
    return {
      error: "Please review the highlighted fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const mediaSelection = parseMediaSelection(formData);

  if (!mediaSelection) {
    return { error: "Please review your cover image and gallery selections." };
  }

  if (!(await mediaSelectionExists(mediaSelection))) {
    return {
      error: "One or more selected images no longer exist. Refresh the media library and try again.",
    };
  }

  const data = parsed.data;

  const startDate = data.startDate
    ? new Date(`${data.startDate}T00:00:00.000Z`)
    : null;

  const endDate = data.endDate
    ? new Date(`${data.endDate}T00:00:00.000Z`)
    : null;

  if (
    (startDate && Number.isNaN(startDate.getTime())) ||
    (endDate && Number.isNaN(endDate.getTime()))
  ) {
    return { error: "Please enter valid project dates." };
  }

  try {
    const slug = await createUniqueUpdatedSlug(data.title, projectId);

    const publishedAt =
      data.publication === "PUBLISHED"
        ? (existingProject.publishedAt ?? new Date())
        : null;

    await prisma.$transaction(async (tx) => {
      await tx.project.update({
        where: { id: projectId },
        data: {
          title: data.title,
          slug,
          summary: data.summary,
          description: data.description ?? null,
          role: data.role ?? null,
          organisation: data.organisation ?? null,
          category: data.category ?? null,
          context: data.context ?? null,
          objectives: data.objectives ?? null,
          team: data.team ?? null,
          methodology: data.methodology ?? null,
          challenges: data.challenges ?? null,
          deliverables: data.deliverables ?? null,
          outcomes: data.outcomes ?? null,
          lessonsLearned: data.lessonsLearned ?? null,
          liveUrl: data.liveUrl ?? null,
          repositoryUrl: data.repositoryUrl ?? null,
          caseStudyUrl: data.caseStudyUrl ?? null,
          startDate,
          endDate,
          status: data.status,
          publication: data.publication,
          featured: data.featured,
          publishedAt,
          coverImageId: mediaSelection.coverImageId || null,
        },
      });

      await tx.projectImage.deleteMany({
        where: { projectId },
      });

      if (mediaSelection.galleryImages.length > 0) {
        await tx.projectImage.createMany({
          data: mediaSelection.galleryImages.map((image, index) => ({
            projectId,
            mediaAssetId: image.mediaAssetId,
            altText: image.altText,
            sortOrder: index,
          })),
        });
      }
    });

    revalidatePath("/admin/projects");
    revalidatePath(`/admin/projects/${projectId}/edit`);
    revalidatePath("/projects");
    revalidatePath(`/projects/${slug}`);

    return { success: true };
  } catch (error) {
    console.error("Project update failed:", error);

    return {
      error: "We could not update this project. Please try again.",
    };
  }
}


export type DeleteProjectState = {
  success?: boolean;
  error?: string;
};

export async function deleteProject(
  projectId: string,
): Promise<DeleteProjectState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return {
      error: "Your session has expired. Please sign in again.",
    };
  }

  if (
    typeof projectId !== "string" ||
    projectId.trim().length === 0 ||
    projectId.length > 100
  ) {
    return { error: "Invalid project reference." };
  }

  try {
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      select: {
        id: true,
        slug: true,
      },
    });

    if (!project) {
      return { error: "This project no longer exists." };
    }

    await prisma.project.delete({
      where: { id: project.id },
    });

    revalidatePath("/admin/projects");
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${project.slug}`);

    return { success: true };
  } catch (error) {
    console.error("Project deletion failed:", error);

    return {
      error: "We could not delete this project. Please try again.",
    };
  }
}
