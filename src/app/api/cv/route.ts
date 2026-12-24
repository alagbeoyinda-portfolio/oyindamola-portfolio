import { connection } from "next/server";
import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

const CLOUDINARY_HOST = "res.cloudinary.com";

export async function GET() {
  await connection();
  try {
    const profile = await prisma.profile.findUnique({
      where: { id: "main" },
      select: { cvUrl: true },
    });

    if (!profile?.cvUrl) {
      return NextResponse.json(
        { error: "CV is not currently available." },
        { status: 404 },
      );
    }

    const cvUrl = new URL(profile.cvUrl);

    if (cvUrl.protocol !== "https:" || cvUrl.hostname !== CLOUDINARY_HOST) {
      console.error("CV download rejected: unexpected file URL.");

      return NextResponse.json(
        { error: "The CV file is unavailable." },
        { status: 500 },
      );
    }

    const upstream = await fetch(cvUrl, {
      cache: "no-store",
    });

    if (!upstream.ok || !upstream.body) {
      console.error("CV download failed:", upstream.status);

      return NextResponse.json(
        { error: "Unable to retrieve the CV. Please try again later." },
        { status: 502 },
      );
    }

    const contentType = upstream.headers.get("content-type");

    if (contentType && !contentType.toLowerCase().includes("application/pdf")) {
      console.error("CV download rejected: unexpected content type.");

      return NextResponse.json(
        { error: "The stored file is not a valid PDF response." },
        { status: 502 },
      );
    }

    return new Response(upstream.body, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition":
          'attachment; filename="Oyindamola-Alagbe-CV.pdf"',
        "Cache-Control": "private, no-store, max-age=0",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Public CV download error:", error);

    return NextResponse.json(
      { error: "Unable to download the CV. Please try again later." },
      { status: 500 },
    );
  }
}
