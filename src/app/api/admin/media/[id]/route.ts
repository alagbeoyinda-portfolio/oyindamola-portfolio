import { NextResponse } from "next/server";
import { z } from "zod";

import cloudinary from "@/lib/cloudinary";
import { getCurrentAdmin } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{ id: string }>;
};

const altTextSchema = z.object({
  altText: z.string().trim().max(300).nullable(),
});

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const admin = await getCurrentAdmin();

    if (!admin) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in again." },
        { status: 401 },
      );
    }

    const { id } = await context.params;

    if (!id || id.length > 100) {
      return NextResponse.json(
        { error: "Invalid media reference." },
        { status: 400 },
      );
    }

    const body: unknown = await request.json();
    const parsed = altTextSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Alternative text must not exceed 300 characters." },
        { status: 400 },
      );
    }

    const asset = await prisma.mediaAsset.update({
      where: { id },
      data: { altText: parsed.data.altText || null },
      select: {
        id: true,
        secureUrl: true,
        altText: true,
      },
    });

    return NextResponse.json({ success: true, asset });
  } catch (error) {
    console.error("Media alternative text update failed:", error);

    return NextResponse.json(
      { error: "Unable to update this image." },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const admin = await getCurrentAdmin();

    if (!admin) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in again." },
        { status: 401 },
      );
    }

    const { id } = await context.params;

    if (!id || id.length > 100) {
      return NextResponse.json(
        { error: "Invalid media reference." },
        { status: 400 },
      );
    }

    const deletion = await prisma.$transaction(async (tx) => {
      const asset = await tx.mediaAsset.findUnique({
        where: { id },
        select: {
          id: true,
          publicId: true,
        },
      });

      if (!asset) {
        return { status: "not_found" as const };
      }

      const [profileReference, projectCoverCount, galleryCount] =
        await Promise.all([
          tx.profile.findFirst({
            where: { profileImageId: id },
            select: { id: true },
          }),
          tx.project.count({ where: { coverImageId: id } }),
          tx.projectImage.count({ where: { mediaAssetId: id } }),
        ]);

      if (profileReference || projectCoverCount > 0 || galleryCount > 0) {
        return {
          status: "in_use" as const,
          references: {
            profileImage: Boolean(profileReference),
            projectCovers: projectCoverCount,
            projectGalleryImages: galleryCount,
          },
        };
      }

      await tx.mediaAsset.delete({ where: { id } });

      return {
        status: "deleted" as const,
        publicId: asset.publicId,
      };
    });

    if (deletion.status === "not_found") {
      return NextResponse.json(
        { error: "This image no longer exists in the media library." },
        { status: 404 },
      );
    }

    if (deletion.status === "in_use") {
      return NextResponse.json(
        {
          error:
            "This image is still being used. Remove it from the profile or project before deleting it.",
          references: deletion.references,
        },
        { status: 409 },
      );
    }

    try {
      const cloudinaryResult = await cloudinary.uploader.destroy(
        deletion.publicId,
        {
          resource_type: "image",
          invalidate: true,
        },
      );

      if (
        cloudinaryResult.result !== "ok" &&
        cloudinaryResult.result !== "not found"
      ) {
        console.error(
          "Cloudinary did not confirm media deletion:",
          cloudinaryResult,
        );

        return NextResponse.json({
          success: true,
          cloudinaryDeleted: false,
          warning:
            "The image was removed from the media library, but its Cloudinary file could not be confirmed as deleted.",
        });
      }
    } catch (cloudinaryError) {
      console.error(
        "Cloudinary deletion failed after media record removal:",
        cloudinaryError,
      );

      return NextResponse.json({
        success: true,
        cloudinaryDeleted: false,
        warning:
          "The image was removed from the media library, but Cloudinary cleanup could not be completed.",
      });
    }

    return NextResponse.json({
      success: true,
      cloudinaryDeleted: true,
      message: "Image deleted successfully.",
    });
  } catch (error) {
    console.error("Administrator media deletion failed:", error);

    return NextResponse.json(
      { error: "Unable to delete this image. Please try again." },
      { status: 500 },
    );
  }
}
