"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { getCurrentAdmin } from "@/lib/auth/session";

export type SkillCategoryFormState = {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export type SkillFormState = {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export type DeleteSkillState = {
  success?: boolean;
  error?: string;
};

const categorySchema = z.object({
  name: z.string().trim().min(2, "Enter a category name.").max(100),
  description: z.string().trim().max(1000).optional(),
  sortOrder: z.number().int().min(0).max(10000),
});

const skillSchema = z.object({
  name: z.string().trim().min(2, "Enter a skill or tool name.").max(120),
  description: z.string().trim().max(1000).optional(),
  proficiency: z.string().trim().max(80).optional(),
  categoryId: z.string().trim().min(1, "Select a category.").max(100),
  sortOrder: z.number().int().min(0).max(10000),
  isPublished: z.boolean(),
});

function readString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function optionalValue(value: string): string | undefined {
  const trimmed = value.trim();
  return trimmed || undefined;
}

function parseCategoryForm(formData: FormData) {
  return categorySchema.safeParse({
    name: readString(formData, "name"),
    description: optionalValue(readString(formData, "description")),
    sortOrder: Number(readString(formData, "sortOrder") || "0"),
  });
}

function parseSkillForm(formData: FormData) {
  return skillSchema.safeParse({
    name: readString(formData, "name"),
    description: optionalValue(readString(formData, "description")),
    proficiency: optionalValue(readString(formData, "proficiency")),
    categoryId: readString(formData, "categoryId"),
    sortOrder: Number(readString(formData, "sortOrder") || "0"),
    isPublished: readString(formData, "isPublished") === "on",
  });
}

function revalidateSkillPaths() {
  revalidatePath("/admin/skills");
  revalidatePath("/about");
  revalidatePath("/");
}

function validId(id: string): boolean {
  return typeof id === "string" && id.trim().length > 0 && id.length <= 100;
}

function normaliseCategoryName(name: string): string {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

function isToolsCategory(name: string): boolean {
  return normaliseCategoryName(name) === "tools & applications";
}

// CATEGORY ACTIONS

export async function createSkillCategory(
  _previousState: SkillCategoryFormState,
  formData: FormData,
): Promise<SkillCategoryFormState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  const parsed = parseCategoryForm(formData);

  if (!parsed.success) {
    return {
      error: "Please review the highlighted fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const existingCategories = await prisma.skillCategory.findMany({ select: { name: true } });
    if (existingCategories.some((category) => normaliseCategoryName(category.name) === normaliseCategoryName(parsed.data.name))) {
      return { error: "A category with this name already exists." };
    }

    await prisma.skillCategory.create({
      data: {
        name: parsed.data.name,
        description: parsed.data.description ?? null,
        sortOrder: parsed.data.sortOrder,
      },
    });

    revalidateSkillPaths();
    return { success: true };
  } catch (error) {
    console.error("Skill category creation failed:", error);
    return {
      error: "We could not create this category. Check that its name is unique and try again.",
    };
  }
}

export async function updateSkillCategory(
  categoryId: string,
  _previousState: SkillCategoryFormState,
  formData: FormData,
): Promise<SkillCategoryFormState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  if (!validId(categoryId)) {
    return { error: "Invalid category reference." };
  }

  const parsed = parseCategoryForm(formData);

  if (!parsed.success) {
    return {
      error: "Please review the highlighted fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const currentCategory = await prisma.skillCategory.findUnique({ where: { id: categoryId }, select: { id: true, name: true } });
    if (!currentCategory) return { error: "This category no longer exists." };
    if (isToolsCategory(currentCategory.name) && !isToolsCategory(parsed.data.name)) return { error: "The Tools & Applications category cannot be renamed." };
    if (!isToolsCategory(currentCategory.name) && isToolsCategory(parsed.data.name)) return { error: "The Tools & Applications category name is reserved." };
    const otherCategories = await prisma.skillCategory.findMany({ where: { id: { not: categoryId } }, select: { name: true } });
    if (otherCategories.some((category) => normaliseCategoryName(category.name) === normaliseCategoryName(parsed.data.name))) return { error: "A category with this name already exists." };

    await prisma.skillCategory.update({
      where: { id: categoryId },
      data: {
        name: parsed.data.name,
        description: parsed.data.description ?? null,
        sortOrder: parsed.data.sortOrder,
      },
    });

    revalidateSkillPaths();
    revalidatePath(`/admin/skills/categories/${categoryId}/edit`);

    return { success: true };
  } catch (error) {
    console.error("Skill category update failed:", error);
    return {
      error: "We could not update this category. Check that its name is unique and try again.",
    };
  }
}

export async function deleteSkillCategory(
  categoryId: string,
): Promise<DeleteSkillState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  if (!validId(categoryId)) {
    return { error: "Invalid category reference." };
  }

  try {
    const category = await prisma.skillCategory.findUnique({
      where: { id: categoryId },
      select: { id: true, name: true },
    });

    if (!category) {
      return { error: "This category no longer exists." };
    }

    if (isToolsCategory(category.name)) {
      return { error: "The Tools & Applications category cannot be deleted." };
    }

    // The database relation cascades deletion to skills in this category.
    await prisma.skillCategory.delete({
      where: { id: categoryId },
    });

    revalidateSkillPaths();
    return { success: true };
  } catch (error) {
    console.error("Skill category deletion failed:", error);
    return {
      error: "We could not delete this category. Please try again.",
    };
  }
}

// SKILL ACTIONS

export async function createSkill(
  _previousState: SkillFormState,
  formData: FormData,
): Promise<SkillFormState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  const parsed = parseSkillForm(formData);

  if (!parsed.success) {
    return {
      error: "Please review the highlighted fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const category = await prisma.skillCategory.findUnique({
      where: { id: parsed.data.categoryId },
      select: { id: true },
    });

    if (!category) {
      return { error: "The selected category could not be found." };
    }

    await prisma.skill.create({
      data: {
        name: parsed.data.name,
        description: parsed.data.description ?? null,
        proficiency: parsed.data.proficiency ?? null,
        categoryId: parsed.data.categoryId,
        sortOrder: parsed.data.sortOrder,
        isPublished: parsed.data.isPublished,
      },
    });

    revalidateSkillPaths();
    return { success: true };
  } catch (error) {
    console.error("Skill creation failed:", error);
    return {
      error: "We could not create this skill. Check that its name is not already in the selected category.",
    };
  }
}

export async function updateSkill(
  skillId: string,
  _previousState: SkillFormState,
  formData: FormData,
): Promise<SkillFormState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  if (!validId(skillId)) {
    return { error: "Invalid skill reference." };
  }

  const parsed = parseSkillForm(formData);

  if (!parsed.success) {
    return {
      error: "Please review the highlighted fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const category = await prisma.skillCategory.findUnique({
      where: { id: parsed.data.categoryId },
      select: { id: true },
    });

    if (!category) {
      return { error: "The selected category could not be found." };
    }

    await prisma.skill.update({
      where: { id: skillId },
      data: {
        name: parsed.data.name,
        description: parsed.data.description ?? null,
        proficiency: parsed.data.proficiency ?? null,
        categoryId: parsed.data.categoryId,
        sortOrder: parsed.data.sortOrder,
        isPublished: parsed.data.isPublished,
      },
    });

    revalidateSkillPaths();
    revalidatePath(`/admin/skills/${skillId}/edit`);

    return { success: true };
  } catch (error) {
    console.error("Skill update failed:", error);
    return {
      error: "We could not update this skill. Check that its name is not already in the selected category.",
    };
  }
}

export async function deleteSkill(
  skillId: string,
): Promise<DeleteSkillState> {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return { error: "Your session has expired. Please sign in again." };
  }

  if (!validId(skillId)) {
    return { error: "Invalid skill reference." };
  }

  try {
    const skill = await prisma.skill.findUnique({
      where: { id: skillId },
      select: { id: true },
    });

    if (!skill) {
      return { error: "This skill no longer exists." };
    }

    await prisma.skill.delete({
      where: { id: skillId },
    });

    revalidateSkillPaths();
    return { success: true };
  } catch (error) {
    console.error("Skill deletion failed:", error);
    return {
      error: "We could not delete this skill. Please try again.",
    };
  }
}
