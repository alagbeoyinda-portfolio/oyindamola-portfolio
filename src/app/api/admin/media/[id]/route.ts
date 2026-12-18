import { NextResponse } from "next/server";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { getCurrentAdmin } from "@/lib/auth/session";

const altTextSchema = z.object({
  altText: z.string().trim().max(300).nullable(),
});

type RouteContext = {
  params: Promise<{ id: string }>;
};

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
