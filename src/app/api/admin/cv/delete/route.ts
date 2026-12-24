import { NextResponse } from "next/server";

import cloudinary from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";
import { getCurrentAdmin } from "@/lib/auth/session";

export async function DELETE() {
  try {
    const admin = await getCurrentAdmin();

    if (!admin) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in again." },
        { status: 401 },
      );
    }

    const profile = await prisma.profile.findUnique({
      where: { id: "main" },
      select: {
        cvUrl: true,
        cvPublicId: true,
      },
    });

    if (!profile) {
      return NextResponse.json(
        { error: "The professional profile has not been configured." },
        { status: 404 },
      );
    }

    if (!profile.cvUrl && !profile.cvPublicId) {
      return NextResponse.json({
        success: true,
        message: "There is no published CV to delete.",
      });
    }

    if (!profile.cvPublicId) {
      return NextResponse.json(
        {
          error:
            "The CV file reference is missing. Please contact the administrator before deleting it.",
        },
        { status: 409 },
      );
    }

    const deletionResult = await cloudinary.uploader.destroy(
      profile.cvPublicId,
      {
        resource_type: "raw",
        invalidate: true,
      },
    );

    if (
      deletionResult.result !== "ok" &&
      deletionResult.result !== "not found"
    ) {
      console.error("Cloudinary CV deletion failed:", deletionResult);

      return NextResponse.json(
        { error: "Cloudinary could not delete the CV. Please try again." },
        { status: 502 },
      );
    }

    await prisma.profile.update({
      where: { id: "main" },
      data: {
        cvUrl: null,
        cvPublicId: null,
      },
    });

    return NextResponse.json({
      success: true,
      message: "CV deleted successfully.",
    });
  } catch (error) {
    console.error("Administrator CV deletion failed:", error);

    return NextResponse.json(
      { error: "Unable to delete the CV. Please try again." },
      { status: 500 },
    );
  }
}
