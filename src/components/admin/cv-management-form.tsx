"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Upload, ExternalLink, Trash2 } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { adminNotifications } from "@/lib/admin-notifications";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

type CvManagementFormProps = {
  currentCvUrl: string | null;
};

export function CvManagementForm({ currentCvUrl }: CvManagementFormProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0] ?? null;

    if (!selectedFile) {
      setFile(null);
      return;
    }

    if (
      selectedFile.type !== "application/pdf" ||
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      adminNotifications.error("Please select a PDF document.");
      event.target.value = "";
      setFile(null);
      return;
    }

    if (selectedFile.size === 0 || selectedFile.size > MAX_FILE_SIZE) {
      adminNotifications.error("The CV must be between 1 byte and 5 MB.");
      event.target.value = "";
      setFile(null);
      return;
    }

    setFile(selectedFile);
  }

  async function handleUpload() {
    if (!file || isUploading || isDeleting) return;

    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/admin/cv/upload", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to upload your CV.");
      }

      adminNotifications.success("CV uploaded successfully.");
      setFile(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      router.refresh();
    } catch (error) {
      adminNotifications.error(
        error instanceof Error
          ? error.message
          : "Unable to upload your CV. Please try again.",
      );
    } finally {
      setIsUploading(false);
    }
  }

  async function handleDelete() {
    if (isDeleting || isUploading) return;

    setIsDeleting(true);

    try {
      const response = await fetch("/api/admin/cv/delete", {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to delete your CV.");
      }

      adminNotifications.success("CV deleted successfully.");
      setIsDeleteDialogOpen(false);
      setFile(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      router.refresh();
    } catch (error) {
      adminNotifications.error(
        error instanceof Error
          ? error.message
          : "Unable to delete your CV. Please try again.",
      );
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
          <FileText className="h-5 w-5" />
        </div>

        <div>
          <h3 className="font-semibold text-foreground">Curriculum Vitae</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Upload or replace the PDF displayed on your public portfolio.
            Maximum file size: 5 MB.
          </p>
        </div>
      </div>

      {currentCvUrl ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 text-sm">
            <FileText className="h-4 w-4 text-primary" />
            <span className="font-medium">A CV is currently published.</span>
          </div>

          <a
            href={currentCvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            View current CV
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      ) : (
        <p className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
          No CV has been uploaded yet.
        </p>
      )}

      <div className="space-y-3">
        <label
          htmlFor="cv-upload"
          className="block text-sm font-medium text-foreground"
        >
          {currentCvUrl ? "Replace CV" : "Select CV"}
        </label>

        <input
          ref={fileInputRef}
          id="cv-upload"
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileChange}
          disabled={isUploading || isDeleting}
          className="block w-full cursor-pointer rounded-lg border border-border bg-background text-sm text-foreground file:mr-4 file:border-0 file:bg-muted file:px-4 file:py-3 file:font-medium disabled:cursor-not-allowed disabled:opacity-50"
        />

        {file && (
          <p className="text-sm text-muted-foreground">
            Selected: {file.name} ({(file.size / (1024 * 1024)).toFixed(2)} MB)
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleUpload}
            disabled={!file || isUploading || isDeleting}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Upload className="h-4 w-4" />
            {isUploading
              ? "Uploading..."
              : currentCvUrl
                ? "Replace CV"
                : "Upload CV"}
          </button>

          {currentCvUrl && (
            <AlertDialog
              open={isDeleteDialogOpen}
              onOpenChange={setIsDeleteDialogOpen}
            >
              <AlertDialogTrigger asChild>
                <button
                  type="button"
                  disabled={isUploading || isDeleting}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-destructive/30 px-5 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete CV
                </button>
              </AlertDialogTrigger>

              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete published CV?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete the current CV from Cloudinary
                    and remove it from your public portfolio. Visitors will no
                    longer see the Download CV button. This action cannot be
                    undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                  <AlertDialogCancel
                    disabled={isDeleting}
                    className="cursor-pointer border-[#E5E7E5] hover:bg-[#F3F4F2] disabled:cursor-not-allowed"
                  >
                    Cancel
                  </AlertDialogCancel>

                  <AlertDialogAction
                    disabled={isDeleting}
                    onClick={(event) => {
                      event.preventDefault();
                      void handleDelete();
                    }}
                    className="cursor-pointer whitespace-nowrap bg-red-600 text-white hover:bg-red-700 disabled:cursor-not-allowed"
                  >
                    {isDeleting ? "Deleting..." : "Yes, delete CV"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>
      </div>
    </div>
  );
}
