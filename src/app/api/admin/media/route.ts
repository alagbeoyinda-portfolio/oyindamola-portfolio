import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentAdmin } from "@/lib/auth/session";

export async function GET() {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return NextResponse.json(
      { error: "Unauthorized. Please sign in again." },
      { status: 401 },
    );
  }

  try {
    const assets = await prisma.mediaAsset.findMany({
      orderBy: { createdAt: "desc" },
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

    return NextResponse.json({ assets });
  } catch (error) {
    console.error("Media library retrieval failed:", error);

    return NextResponse.json(
      { error: "Unable to load the media library." },
      { status: 500 },
    );
  }
}
