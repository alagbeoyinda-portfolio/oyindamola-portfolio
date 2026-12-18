"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Check,
  ImagePlus,
  LoaderCircle,
  Pencil,
  Search,
  Upload,
  X,
} from "lucide-react";

type MediaAsset = {
  id: string;
  secureUrl: string;
  format: string | null;
  width: number | null;
  height: number | null;
  bytes: number | null;
  altText: string | null;
  createdAt: string;
};

type MediaLibraryProps = {
  onSelect: (asset: MediaAsset) => void;
  selectedAssetId?: string | null;
  title?: string;
  description?: string;
};

export function MediaLibrary({
  onSelect,
  selectedAssetId,
  title = "Media library",
  description = "Browse existing images or upload a new one.",
}: MediaLibraryProps) {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingAltText, setEditingAltText] = useState("");
  const [savingAltText, setSavingAltText] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadAssets = useCallback(async () => {
    try {
      const response = await fetch("/api/admin/media", {
        method: "GET",
        cache: "no-store",
      });

      const result = (await response.json()) as {
        assets?: MediaAsset[];
        error?: string;
      };

      if (!response.ok) {
        throw new Error(result.error ?? "Unable to load the media library.");
      }

      setAssets(result.assets ?? []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load the media library.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

 useEffect(() => {
   let cancelled = false;

   async function loadInitialAssets() {
     try {
       const response = await fetch("/api/admin/media", {
         method: "GET",
         cache: "no-store",
       });

       const result = (await response.json()) as {
         assets?: MediaAsset[];
         error?: string;
       };

       if (!response.ok) {
         throw new Error(result.error ?? "Unable to load the media library.");
       }

       if (!cancelled) {
         setAssets(result.assets ?? []);
         setError("");
       }
     } catch (err) {
       if (!cancelled) {
         setError(
           err instanceof Error
             ? err.message
             : "Unable to load the media library.",
         );
       }
     } finally {
       if (!cancelled) {
         setLoading(false);
       }
     }
   }

   void loadInitialAssets();

   return () => {
     cancelled = true;
   };
 }, []);

  const filteredAssets = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return assets;

    return assets.filter(
      (asset) =>
        (asset.altText ?? "").toLowerCase().includes(query) ||
        (asset.format ?? "").toLowerCase().includes(query),
    );
  }, [assets, search]);

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    setUploading(true);
    setError("");
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("altText", "");

      const response = await fetch("/api/admin/media/upload", {
        method: "POST",
        body: formData,
      });

      const result = (await response.json()) as {
        asset?: MediaAsset;
        error?: string;
        message?: string;
      };

      if (!response.ok || !result.asset) {
        throw new Error(result.error ?? "Image upload failed.");
      }

      setAssets((current) => [
        result.asset!,
        ...current.filter((asset) => asset.id !== result.asset!.id),
      ]);

      onSelect(result.asset);
      setMessage("Image uploaded and selected successfully.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Image upload failed.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  function startEditing(asset: MediaAsset) {
    setEditingId(asset.id);
    setEditingAltText(asset.altText ?? "");
    setError("");
    setMessage("");
  }

  async function saveAltText(assetId: string) {
    setSavingAltText(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`/api/admin/media/${assetId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ altText: editingAltText }),
      });

      const result = (await response.json()) as {
        asset?: MediaAsset;
        error?: string;
      };

      if (!response.ok || !result.asset) {
        throw new Error(result.error ?? "Unable to update alternative text.");
      }

      setAssets((current) =>
        current.map((asset) =>
          asset.id === assetId
            ? { ...asset, altText: result.asset!.altText }
            : asset,
        ),
      );

      setEditingId(null);
      setEditingAltText("");
      setMessage("Alternative text updated.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update alternative text.",
      );
    } finally {
      setSavingAltText(false);
    }
  }

  return (
    <section className="space-y-5 rounded-2xl border border-[#E5E7E5] bg-white p-5 sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#252C30]">{title}</h2>
          <p className="mt-1 text-sm leading-6 text-[#6B7280]">{description}</p>
          <p className="mt-2 text-xs text-[#9CA3AF]">
            {assets.length} {assets.length === 1 ? "image" : "images"} available
          </p>
        </div>

        <label className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white transition hover:bg-[#115E59]">
          {uploading ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <Upload className="size-4" />
          )}
          {uploading ? "Uploading..." : "Upload image"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="sr-only"
            disabled={uploading}
            onChange={handleUpload}
          />
        </label>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9CA3AF]" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search images by alt text or format..."
          className="h-11 w-full rounded-lg border border-[#E5E7E5] bg-white pl-10 pr-3 text-sm text-[#252C30] outline-none focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {message && (
        <div
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          {message}
        </div>
      )}

      {loading ? (
        <div className="flex min-h-40 items-center justify-center gap-2 text-sm text-[#6B7280]">
          <LoaderCircle className="size-5 animate-spin" />
          Loading your media library...
        </div>
      ) : filteredAssets.length === 0 ? (
        <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-[#D9DEDA] px-5 text-center">
          <ImagePlus className="mb-3 size-8 text-[#9CA3AF]" />
          <p className="text-sm font-semibold text-[#252C30]">
            {assets.length === 0
              ? "Your media library is empty"
              : "No matching images"}
          </p>
          <p className="mt-1 max-w-sm text-xs leading-5 text-[#6B7280]">
            {assets.length === 0
              ? "Upload an image to start building your reusable media library."
              : "Try another search term."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAssets.map((asset) => {
            const selected = selectedAssetId === asset.id;
            const editing = editingId === asset.id;

            return (
              <article
                key={asset.id}
                className={`overflow-hidden rounded-xl border transition ${
                  selected
                    ? "border-[#0F766E] ring-2 ring-[#0F766E]/15"
                    : "border-[#E5E7E5]"
                }`}
              >
                <div className="relative aspect-4/3 bg-[#F3F4F2]">
                  <Image
                    src={asset.secureUrl}
                    alt={asset.altText || "Portfolio media asset"}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />

                  {selected && (
                    <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-[#0F766E] px-2.5 py-1 text-xs font-semibold text-white">
                      <Check className="size-3.5" />
                      Selected
                    </span>
                  )}
                </div>

                <div className="space-y-3 p-3">
                  {editing ? (
                    <div className="space-y-2">
                      <label
                        htmlFor={`alt-${asset.id}`}
                        className="text-xs font-medium text-[#252C30]"
                      >
                        Default alternative text
                      </label>
                      <textarea
                        id={`alt-${asset.id}`}
                        value={editingAltText}
                        onChange={(event) =>
                          setEditingAltText(event.target.value)
                        }
                        maxLength={300}
                        rows={2}
                        placeholder="Describe the image..."
                        className="w-full resize-none rounded-lg border border-[#E5E7E5] px-3 py-2 text-xs outline-none focus:border-[#0F766E]"
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          disabled={savingAltText}
                          className="inline-flex h-8 items-center gap-1 rounded-md border border-[#E5E7E5] px-2.5 text-xs font-medium text-[#6B7280] hover:bg-[#F7F7F4]"
                        >
                          <X className="size-3.5" />
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => void saveAltText(asset.id)}
                          disabled={savingAltText}
                          className="inline-flex h-8 items-center gap-1 rounded-md bg-[#252C30] px-2.5 text-xs font-medium text-white hover:bg-[#374247] disabled:opacity-60"
                        >
                          {savingAltText ? (
                            <LoaderCircle className="size-3.5 animate-spin" />
                          ) : (
                            <Check className="size-3.5" />
                          )}
                          Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="min-h-8 text-xs leading-5 text-[#6B7280]">
                        {asset.altText || "No default alternative text added."}
                      </p>

                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] text-[#9CA3AF]">
                          {asset.format?.toUpperCase() ?? "IMAGE"}
                          {asset.width && asset.height
                            ? ` · ${asset.width} × ${asset.height}`
                            : ""}
                        </span>

                        <button
                          type="button"
                          onClick={() => startEditing(asset)}
                          className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium text-[#6B7280] transition hover:bg-[#F3F4F2] hover:text-[#252C30]"
                        >
                          <Pencil className="size-3.5" />
                          Edit alt text
                        </button>
                      </div>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelect(asset)}
                    disabled={editing}
                    className={`inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                      selected
                        ? "border border-[#0F766E] bg-[#E8F3F1] text-[#0F766E]"
                        : "bg-[#F3F4F2] text-[#252C30] hover:bg-[#E8ECE8]"
                    }`}
                  >
                    {selected ? (
                      <>
                        <Check className="size-3.5" />
                        Currently selected
                      </>
                    ) : (
                      "Select this image"
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            setLoading(true);
            setError("");
            void loadAssets();
          }}
          disabled={loading}
          className="text-xs font-medium text-[#0F766E] hover:underline disabled:opacity-50"
        >
          Refresh library
        </button>
      </div>
    </section>
  );
}
