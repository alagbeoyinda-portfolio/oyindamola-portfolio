import type { Metadata } from "next";
import { MediaLibrary } from "@/components/admin/media-library";

export const metadata: Metadata = {
  title: "Media Library",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminMediaPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
          Workspace
        </p>

        <h1 className="font-display text-3xl text-[#252C30] sm:text-4xl">
          Media Library
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6B7280]">
          Manage your portfolio images in one place. Upload new images, search
          existing assets and update their alternative text for accessibility.
        </p>
      </div>

      <MediaLibrary
        title="All media"
        description="Browse, upload and manage the images available across your portfolio."
      />
    </div>
  );
}
