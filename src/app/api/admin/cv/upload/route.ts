import { NextResponse } from "next/server";
import { Readable } from "node:stream";

import cloudinary from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";
import { getCurrentAdmin } from "@/lib/auth/session";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const CLOUDINARY_FOLDER = "oyindamola-portfolio/cv";

function hasValidPdfSignature(buffer: Buffer): boolean {
  return (
    buffer.length >= 5 && buffer.subarray(0, 5).toString("ascii") === "%PDF-"
  );
}

export async function POST(request: Request) {
  let uploadedPublicId: string | null = null;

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
      select: { cvPublicId: true },
    });

    if (!profile) {
      return NextResponse.json(
        { error: "The professional profile has not been configured." },
        { status: 404 },
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Please select a PDF file." },
        { status: 400 },
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "The CV must be between 1 byte and 5 MB." },
        { status: 400 },
      );
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json(
        { error: "Only PDF documents are allowed." },
        { status: 400 },
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    if (!hasValidPdfSignature(buffer)) {
      return NextResponse.json(
        { error: "The selected file is not a valid PDF document." },
        { status: 400 },
      );
    }

    const uploadResult = await new Promise<
      Awaited<ReturnType<typeof cloudinary.uploader.upload>>
    >((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: CLOUDINARY_FOLDER,
          resource_type: "raw",
          public_id: `oyindamola-cv-${Date.now()}.pdf`,
          unique_filename: false,
          overwrite: false,
        },
        (error, result) => {
          if (error) {
            reject(error);
            return;
          }

          if (!result) {
            reject(new Error("Cloudinary returned no upload result."));
            return;
          }

          resolve(result);
        },
      );

      Readable.from([buffer]).pipe(uploadStream);
    });

    uploadedPublicId = uploadResult.public_id;

    await prisma.profile.update({
      where: { id: "main" },
      data: {
        cvUrl: uploadResult.secure_url,
        cvPublicId: uploadResult.public_id,
      },
    });

    // The new CV is now active. Remove the previous one afterwards.
    if (profile.cvPublicId) {
      try {
        await cloudinary.uploader.destroy(profile.cvPublicId, {
          resource_type: "raw",
          invalidate: true,
        });
      } catch (cleanupError) {
        console.error("Previous CV cleanup failed:", cleanupError);
      }
    }

    return NextResponse.json({
      success: true,
      message: "CV uploaded successfully.",
      cvUrl: uploadResult.secure_url,
    });
  } catch (error) {
    // Remove the new upload if saving its reference failed.
    if (uploadedPublicId) {
      try {
        await cloudinary.uploader.destroy(uploadedPublicId, {
          resource_type: "raw",
          invalidate: true,
        });
      } catch (cleanupError) {
        console.error("New CV cleanup failed:", cleanupError);
      }
    }

    console.error("Administrator CV upload failed:", error);

    return NextResponse.json(
      { error: "Unable to upload the CV. Please try again." },
      { status: 500 },
    );
  }
}
