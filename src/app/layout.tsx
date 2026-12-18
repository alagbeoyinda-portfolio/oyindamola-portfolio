import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Serif_Display } from "next/font/google";

import "./globals.css";

import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { ScrollToTop } from "@/components/layout/scroll-to-top";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-dm-serif-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Oyindamola Alagbe | Project Manager",
    template: "%s | Oyindamola Alagbe",
  },
  description:
    "The professional portfolio of Oyindamola Alagbe, a Project Management professional with experience in strategic planning, project delivery, budgeting and Agile project management.",
  keywords: [
    "Oyindamola Alagbe",
    "Project Manager",
    "Agile Project Management",
    "Project Delivery",
    "Strategic Planning",
  ],
  openGraph: {
    title: "Oyindamola Alagbe | Project Manager",
    description:
      "Project management, strategic planning and impactful project delivery.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSerifDisplay.variable}`}
    >
      <body className="antialiased">
        <TooltipProvider>
          <ScrollToTop />
          {children}
          <Toaster position="top-right" richColors closeButton />
        </TooltipProvider>
      </body>
    </html>
  );
}
