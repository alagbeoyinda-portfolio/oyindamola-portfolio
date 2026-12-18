import { NextResponse } from "next/server";
import { Readable } from "node:stream";

import cloudinary from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";
import { getCurrentAdmin } from "@/lib/auth/session";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
] as const;

const CLOUDINARY_FOLDER = "oyindamola-portfolio/projects";

function hasValidImageSignature(buffer: Buffer, mimeType: string): boolean {
  switch (mimeType) {
    case "image/jpeg":
      return (
        buffer.length >= 3 &&
        buffer[0] === 0xff &&
        buffer[1] === 0xd8 &&
        buffer[2] === 0xff
      );

    case "image/png":
      return (
        buffer.length >= 8 &&
        buffer
          .subarray(0, 8)
          .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
      );

    case "image/webp":
      return (
        buffer.length >= 12 &&
        buffer.toString("ascii", 0, 4) === "RIFF" &&
        buffer.toString("ascii", 8, 12) === "WEBP"
      );

    case "image/avif": {
      if (buffer.length < 12 || buffer.toString("ascii", 4, 8) !== "ftyp") {
        return false;
      }

      const brands = buffer.toString("ascii", 8, 32);
      return brands.includes("avif") || brands.includes("avis");
    }

    default:
      return false;
  }
}

export async function POST(request: Request) {
  // 1. Authenticate the administrator.
  try {
    const admin = await getCurrentAdmin();

    if (!admin) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in again." },
        { status: 401 },
      );
    }

    // 2. Read and validate the upload.
    const formData = await request.formData();
    const file = formData.get("file");
    const altTextValue = formData.get("altText");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Please select an image to upload." },
        { status: 400 },
      );
    }

    if (typeof altTextValue !== "string" || altTextValue.trim().length > 300) {
      if (altTextValue !== null) {
        return NextResponse.json(
          { error: "Alternative text must not exceed 300 characters." },
          { status: 400 },
        );
      }
    }

    const altText =
      typeof altTextValue === "string" ? altTextValue.trim() || null : null;

    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Image must be between 1 byte and 5 MB." },
        { status: 400 },
      );
    }

    if (
      !ALLOWED_MIME_TYPES.includes(
        file.type as (typeof ALLOWED_MIME_TYPES)[number],
      )
    ) {
      return NextResponse.json(
        { error: "Only JPEG, PNG, WebP and AVIF images are allowed." },
        { status: 400 },
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    if (!hasValidImageSignature(buffer, file.type)) {
      return NextResponse.json(
        { error: "The uploaded file is not a valid supported image." },
        { status: 400 },
      );
    }

    // 3. Upload the validated image to Cloudinary.
    const uploadResult = await new Promise<
      Awaited<ReturnType<typeof cloudinary.uploader.upload>>
    >((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: CLOUDINARY_FOLDER,
          resource_type: "image",
          allowed_formats: ["jpg", "jpeg", "png", "webp", "avif"],
          unique_filename: true,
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

    // 4. Save Cloudinary metadata in Neon.
    try {
      const asset = await prisma.mediaAsset.create({
        data: {
          publicId: uploadResult.public_id,
          secureUrl: uploadResult.secure_url,
          resourceType: uploadResult.resource_type,
          format: uploadResult.format,
          width: uploadResult.width,
          height: uploadResult.height,
          bytes: uploadResult.bytes,
          altText,
        },
        select: {
          id: true,
          secureUrl: true,
          format: true,
          width: true,
          height: true,
          bytes: true,
          altText: true,
          createdAt: true,
        },
      });

      return NextResponse.json(
        {
          success: true,
          message: "Image uploaded successfully.",
          asset,
        },
        { status: 201 },
      );
    } catch (databaseError) {
      // 5. Compensate if the database write fails.
      try {
        await cloudinary.uploader.destroy(uploadResult.public_id, {
          resource_type: "image",
          invalidate: true,
        });
      } catch (cleanupError) {
        console.error(
          "Cloudinary cleanup failed after database error:",
          cleanupError,
        );
      }

      throw databaseError;
    }
  } catch (error) {
    console.error("Administrator media upload failed:", error);

    return NextResponse.json(
      { error: "Unable to upload this image. Please try again." },
      { status: 500 },
    );
  }
}
