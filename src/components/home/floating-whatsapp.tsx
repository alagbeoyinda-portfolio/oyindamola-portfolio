import { connection } from "next/server";
import { FaWhatsapp } from "react-icons/fa";
import { prisma } from "@/lib/prisma";

const DEFAULT_WHATSAPP = "+234 816 970 8975";

export async function FloatingWhatsApp() {
  await connection();

  const profile = await prisma.profile.findUnique({
    where: { id: "main" },
    select: { whatsapp: true },
  });

  const whatsapp = profile?.whatsapp?.trim() || DEFAULT_WHATSAPP;
  const digits = whatsapp.replace(/\D/g, "");

  if (!digits) return null;

  return (
    <a
      href={`https://wa.me/${digits}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with me on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-6 right-5 z-40 flex size-14 items-center justify-center rounded-full border-2 border-champagne bg-teal text-white shadow-[0_8px_30px_rgba(15,118,110,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-champagne hover:text-charcoal hover:shadow-[0_12px_35px_rgba(37,44,48,0.3)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/25 sm:bottom-8 sm:right-8 sm:size-16"
    >
      <FaWhatsapp className="size-7 sm:size-8" aria-hidden="true" />
    </a>
  );
}
