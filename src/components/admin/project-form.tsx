"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ImagePlus,
  LoaderCircle,
  Save,
  Trash2,
} from "lucide-react";

import { MediaLibrary } from "@/components/admin/media-library";

import {
  createProject,
  updateProject,
  type CreateProjectState,
} from "@/actions/projects";
import { adminNotifications } from "@/lib/admin-notifications";

type ProjectMediaAsset = {
  id: string;
  secureUrl: string;
  format: string | null;
  width: number | null;
  height: number | null;
  bytes: number | null;
  altText: string | null;
  createdAt: Date | string;
};

type ProjectFormData = {
  coverImage: ProjectMediaAsset | null;
  images: Array<{
    id: string;
    altText: string | null;
    sortOrder: number;
    mediaAsset: ProjectMediaAsset;
  }>;

  id: string;
  title: string;
  summary: string;
  description: string | null;
  role: string | null;
  organisation: string | null;
  category: string | null;
  context: string | null;
  objectives: string | null;
  responsibilities: string[];
  team: string | null;
  methodology: string | null;
  tools: string[];
  challenges: string | null;
  deliverables: string | null;
  outcomes: string | null;
  lessonsLearned: string | null;
  liveUrl: string | null;
  repositoryUrl: string | null;
  caseStudyUrl: string | null;
  startDate: Date | null;
  endDate: Date | null;
  status: string;
  publication: string;
  featured: boolean;
};

const initialState: CreateProjectState = {};

const projectStatuses = [
  { value: "PLANNING", label: "Planning" },
  { value: "IN_PROGRESS", label: "In progress" },
  { value: "ON_HOLD", label: "On hold" },
  { value: "COMPLETED", label: "Completed" },
  { value: "ARCHIVED", label: "Archived" },
];

const publicationStatuses = [
  { value: "DRAFT", label: "Draft" },
  { value: "PUBLISHED", label: "Published" },
  { value: "ARCHIVED", label: "Archived" },
];

function Field({
  label,
  name,
  placeholder,
  required,
  error,
  type = "text",
  defaultValue,
}: {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
  type?: string;
  defaultValue?: string;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="text-sm font-medium text-[#252C30]">
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="h-11 w-full rounded-lg border border-[#E5E7E5] bg-white px-3 text-sm text-[#252C30] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
      />

      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

function TextAreaField({
  label,
  name,
  placeholder,
  hint,
  error,
  rows = 4,
  required,
  defaultValue,
}: {
  label: string;
  name: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  rows?: number;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="text-sm font-medium text-[#252C30]">
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
      </label>

      <textarea
        id={name}
        name={name}
        rows={rows}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="w-full resize-y rounded-lg border border-[#E5E7E5] bg-white px-3 py-3 text-sm leading-6 text-[#252C30] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
      />

      {hint && <p className="text-xs text-[#9CA3AF]">{hint}</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="min-w-0 rounded-2xl border border-[#E5E7E5] bg-white p-4 sm:p-7">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-[#252C30]">{title}</h2>
        <p className="mt-1 wrap-break-word text-sm leading-6 text-[#6B7280]">{description}</p>
      </div>

      {children}
    </section>
  );
}

export function ProjectForm({ project }: { project?: ProjectFormData }) {
  const router = useRouter();
  const handledSuccess = useRef(false);

  const [coverAsset, setCoverAsset] = useState<ProjectMediaAsset | null>(
    project?.coverImage ?? null,
  );

  const [galleryAssets, setGalleryAssets] = useState<
    Array<{ asset: ProjectMediaAsset; altText: string }>
  >(
    project?.images.map((image) => ({
      asset: image.mediaAsset,
      altText: image.altText ?? image.mediaAsset.altText ?? "",
    })) ?? [],
  );

  const [mediaTarget, setMediaTarget] = useState<"cover" | "gallery">("cover");
  const [mediaMessage, setMediaMessage] = useState("");

  function handleMediaSelect(asset: ProjectMediaAsset) {
    setMediaMessage("");

    if (mediaTarget === "cover") {
      setCoverAsset(asset);
      return;
    }

    if (galleryAssets.some((item) => item.asset.id === asset.id)) {
      setMediaMessage("This image is already in the project gallery.");
      return;
    }

    if (galleryAssets.length >= 20) {
      setMediaMessage("A project gallery can contain a maximum of 20 images.");
      return;
    }

    setGalleryAssets((current) => [
      ...current,
      {
        asset,
        altText: asset.altText ?? "",
      },
    ]);
  }

  function moveGalleryImage(index: number, direction: -1 | 1) {
    setGalleryAssets((current) => {
      const next = [...current];
      const targetIndex = index + direction;

      if (targetIndex < 0 || targetIndex >= next.length) {
        return current;
      }

      [next[index], next[targetIndex]] = [
        next[targetIndex],
        next[index],
      ];

      return next;
    });
  }

  const action = project ? updateProject.bind(null, project.id) : createProject;

  const [state, formAction, isPending] = useActionState(action, initialState);

  useEffect(() => {
    if (!state.success || handledSuccess.current) return;

    handledSuccess.current = true;

    if (project) {
      adminNotifications.updated("Project");
    } else {
      adminNotifications.created("Project");
    }

    router.replace("/admin/projects");
    router.refresh();
  }, [state.success, project, router]);

  const errors = state.fieldErrors;

  const formatDate = (date: Date | null) =>
    date ? date.toISOString().slice(0, 10) : "";

  return (
    <form action={formAction} className="space-y-6">
      {state.error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {state.error}
        </div>
      )}

      <Section
        title="Basic information"
        description="Start with the essential information visitors and administrators will use to identify this project."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field
              label="Project title"
              name="title"
              placeholder="e.g. Digital Transformation Project"
              required
              defaultValue={project?.title ?? ""}
              error={errors?.title?.[0]}
            />
          </div>

          <div className="sm:col-span-2">
            <TextAreaField
              label="Project summary"
              name="summary"
              placeholder="Write a concise overview of the project..."
              rows={3}
              required
              defaultValue={project?.summary ?? ""}
              hint="This short summary will be useful on project cards and listings."
              error={errors?.summary?.[0]}
            />
          </div>

          <Field
            label="Organisation"
            name="organisation"
            placeholder="Organisation or client"
            defaultValue={project?.organisation ?? ""}
            error={errors?.organisation?.[0]}
          />

          <Field
            label="Your role"
            name="role"
            placeholder="e.g. Project Manager"
            defaultValue={project?.role ?? ""}
            error={errors?.role?.[0]}
          />

          <Field
            label="Category"
            name="category"
            placeholder="e.g. Strategic Planning"
            defaultValue={project?.category ?? ""}
            error={errors?.category?.[0]}
          />
        </div>
      </Section>

      <Section
        title="Project details"
        description="Document the context, work undertaken and value delivered. You can leave fields blank if they do not apply."
      >
        <div className="space-y-5">
          <TextAreaField
            label="Full description"
            name="description"
            placeholder="Provide a detailed description of the project..."
            rows={5}
            defaultValue={project?.description ?? ""}
            error={errors?.description?.[0]}
          />

          <TextAreaField
            label="Project context"
            name="context"
            placeholder="What situation, need or opportunity led to this project?"
            defaultValue={project?.context ?? ""}
            error={errors?.context?.[0]}
          />

          <TextAreaField
            label="Objectives"
            name="objectives"
            placeholder="What were the project's main objectives?"
            defaultValue={project?.objectives ?? ""}
            error={errors?.objectives?.[0]}
          />

          <TextAreaField
            label="Responsibilities"
            name="responsibilities"
            placeholder={
              "Project planning\nStakeholder coordination\nBudget monitoring"
            }
            defaultValue={project?.responsibilities.join("\n") ?? ""}
            hint="Enter one responsibility per line."
            error={errors?.responsibilities?.[0]}
          />

          <Field
            label="Team or collaborators"
            name="team"
            placeholder="e.g. Cross-functional team"
            defaultValue={project?.team ?? ""}
            error={errors?.team?.[0]}
          />

          <TextAreaField
            label="Methodology"
            name="methodology"
            placeholder="Describe the approach, processes or frameworks used..."
            defaultValue={project?.methodology ?? ""}
            error={errors?.methodology?.[0]}
          />

          <TextAreaField
            label="Tools and technologies"
            name="tools"
            placeholder={"Microsoft Project\nExcel\nPower BI"}
            defaultValue={project?.tools.join("\n") ?? ""}
            hint="Enter one tool per line."
            error={errors?.tools?.[0]}
          />

          <TextAreaField
            label="Challenges"
            name="challenges"
            placeholder="What challenges arose, and how were they addressed?"
            defaultValue={project?.challenges ?? ""}
            error={errors?.challenges?.[0]}
          />

          <TextAreaField
            label="Deliverables"
            name="deliverables"
            placeholder="What was produced or delivered?"
            defaultValue={project?.deliverables ?? ""}
            error={errors?.deliverables?.[0]}
          />

          <TextAreaField
            label="Outcomes"
            name="outcomes"
            placeholder="What were the verified results or outcomes?"
            defaultValue={project?.outcomes ?? ""}
            error={errors?.outcomes?.[0]}
          />

          <TextAreaField
            label="Lessons learned"
            name="lessonsLearned"
            placeholder="What important lessons emerged from this project?"
            defaultValue={project?.lessonsLearned ?? ""}
            error={errors?.lessonsLearned?.[0]}
          />
        </div>
      </Section>

      <input
        type="hidden"
        name="coverImageId"
        value={coverAsset?.id ?? ""}
      />

      <input
        type="hidden"
        name="galleryImages"
        value={JSON.stringify(
          galleryAssets.map((item) => ({
            mediaAssetId: item.asset.id,
            altText: item.altText.trim() || null,
          })),
        )}
      />

      <Section
        title="Project links"
        description="Add optional links to the live project, source repository or an external case study. Only links you provide will appear on the public project page."
      >
        <div className="grid min-w-0 gap-5 md:grid-cols-2 xl:grid-cols-3">
          <Field
            label="Live project URL"
            name="liveUrl"
            type="url"
            placeholder="https://example.com"
            defaultValue={project?.liveUrl ?? ""}
            error={errors?.liveUrl?.[0]}
          />
          <Field
            label="Source code URL"
            name="repositoryUrl"
            type="url"
            placeholder="https://github.com/..."
            defaultValue={project?.repositoryUrl ?? ""}
            error={errors?.repositoryUrl?.[0]}
          />
          <Field
            label="Case study URL"
            name="caseStudyUrl"
            type="url"
            placeholder="https://example.com/case-study"
            defaultValue={project?.caseStudyUrl ?? ""}
            error={errors?.caseStudyUrl?.[0]}
          />
        </div>
      </Section>

      <Section
        title="Project media"
        description="Choose a cover image and build an ordered gallery to showcase this project."
      >
        <div className="space-y-7">
          <div className="space-y-3">
            <div>
              <h3 className="text-sm font-semibold text-[#252C30]">
                Cover image
              </h3>
              <p className="mt-1 text-xs leading-5 text-[#6B7280]">
                This image represents the project on cards and project pages.
              </p>
            </div>

            {coverAsset ? (
              <div className="relative aspect-video w-full max-w-2xl min-w-0 overflow-hidden rounded-xl border border-[#E5E7E5] bg-[#F7F7F4]">
                <Image
                  src={coverAsset.secureUrl}
                  alt={coverAsset.altText ?? "Selected project cover"}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />

                <button
                  type="button"
                  onClick={() => setCoverAsset(null)}
                  className="absolute right-2 top-2 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white/95 px-3 py-2 text-xs font-semibold text-red-600 shadow-sm transition hover:bg-white"
                >
                  <Trash2 className="size-4" />
                  Remove cover
                </button>
              </div>
            ) : (
              <div className="flex aspect-video w-full max-w-2xl min-w-0 flex-col items-center justify-center px-3 rounded-xl border border-dashed border-[#D1D5D1] bg-[#F7F7F4] text-center">
                <ImagePlus className="size-8 text-[#9CA3AF]" />
                <p className="mt-2 text-sm font-medium text-[#6B7280]">
                  No cover image selected
                </p>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <div>
              <h3 className="text-sm font-semibold text-[#252C30]">
                Project gallery
              </h3>
              <p className="mt-1 text-xs leading-5 text-[#6B7280]">
                Add up to 20 images. Use the arrows to change their display order.
              </p>
            </div>

            {galleryAssets.length > 0 ? (
              <div className="space-y-4">
                {galleryAssets.map((item, index) => (
                  <div
                    key={item.asset.id}
                    className="grid min-w-0 gap-4 rounded-xl border border-[#E5E7E5] p-3 sm:grid-cols-[160px_minmax(0,1fr)]"
                  >
                    <div className="relative aspect-4/3 overflow-hidden rounded-lg bg-[#F7F7F4]">
                      <Image
                        src={item.asset.secureUrl}
                        alt={item.altText || "Project gallery image"}
                        fill
                        unoptimized
                        sizes="160px"
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0 space-y-3">
                      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-[#6B7280]">
                          Gallery image {index + 1}
                        </p>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={index === 0}
                            onClick={() => moveGalleryImage(index, -1)}
                            aria-label={`Move gallery image ${index + 1} up`}
                            className="cursor-pointer rounded-md border border-[#E5E7E5] p-2 text-[#6B7280] transition hover:bg-[#F7F7F4] disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <ArrowUp className="size-4" />
                          </button>

                          <button
                            type="button"
                            disabled={index === galleryAssets.length - 1}
                            onClick={() => moveGalleryImage(index, 1)}
                            aria-label={`Move gallery image ${index + 1} down`}
                            className="cursor-pointer rounded-md border border-[#E5E7E5] p-2 text-[#6B7280] transition hover:bg-[#F7F7F4] disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <ArrowDown className="size-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setGalleryAssets((current) =>
                                current.filter(
                                  (galleryItem) =>
                                    galleryItem.asset.id !== item.asset.id,
                                ),
                              )
                            }
                            aria-label={`Remove gallery image ${index + 1}`}
                            className="cursor-pointer rounded-md border border-red-100 p-2 text-red-600 transition hover:bg-red-50"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor={`gallery-alt-${item.asset.id}`}
                          className="text-xs font-medium text-[#252C30]"
                        >
                          Alternative text for this project
                        </label>

                        <input
                          id={`gallery-alt-${item.asset.id}`}
                          type="text"
                          maxLength={300}
                          value={item.altText}
                          onChange={(event) =>
                            setGalleryAssets((current) =>
                              current.map((galleryItem) =>
                                galleryItem.asset.id === item.asset.id
                                  ? {
                                      ...galleryItem,
                                      altText: event.target.value,
                                    }
                                  : galleryItem,
                              ),
                            )
                          }
                          placeholder="Describe what this image shows..."
                          className="h-10 w-full rounded-lg border border-[#E5E7E5] bg-white px-3 text-sm text-[#252C30] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
                        />
                        <p className="text-right text-xs text-[#9CA3AF]">
                          {item.altText.length}/300
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="rounded-xl border border-dashed border-[#D1D5D1] px-4 py-6 text-center text-sm text-[#9CA3AF]">
                No gallery images added yet.
              </p>
            )}
          </div>

          <div className="space-y-4 border-t border-[#E5E7E5] pt-6">
            <div>
              <h3 className="text-sm font-semibold text-[#252C30]">
                Choose images from your media library
              </h3>
              <p className="mt-1 text-xs leading-5 text-[#6B7280]">
                Select whether an image should become the cover or be added to
                the gallery, then choose it below.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setMediaTarget("cover");
                  setMediaMessage("");
                }}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  mediaTarget === "cover"
                    ? "bg-[#0F766E] text-white"
                    : "border border-[#E5E7E5] text-[#6B7280] hover:bg-[#F7F7F4]"
                }`}
              >
                Select cover image
              </button>

              <button
                type="button"
                onClick={() => {
                  setMediaTarget("gallery");
                  setMediaMessage("");
                }}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  mediaTarget === "gallery"
                    ? "bg-[#0F766E] text-white"
                    : "border border-[#E5E7E5] text-[#6B7280] hover:bg-[#F7F7F4]"
                }`}
              >
                Add gallery images
              </button>
            </div>

            {mediaMessage && (
              <p role="status" className="text-sm text-amber-700">
                {mediaMessage}
              </p>
            )}

            <MediaLibrary
              onSelect={handleMediaSelect}
              selectedAssetId={
                mediaTarget === "cover" ? coverAsset?.id : null
              }
              title={mediaTarget === "cover" ? "Choose cover image" : "Choose gallery image"}
              description={
                mediaTarget === "cover"
                  ? "Select an existing image or upload a new cover image."
                  : "Select images to add to this project's gallery."
              }
            />
          </div>
        </div>
      </Section>

      <Section
        title="Timeline and status"
        description="Record the project period and its current operational status."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Start date"
            name="startDate"
            type="date"
            defaultValue={formatDate(project?.startDate ?? null)}
            error={errors?.startDate?.[0]}
          />

          <Field
            label="End date"
            name="endDate"
            type="date"
            defaultValue={formatDate(project?.endDate ?? null)}
            error={errors?.endDate?.[0]}
          />

          <div className="space-y-2">
            <label
              htmlFor="status"
              className="text-sm font-medium text-[#252C30]"
            >
              Project status
            </label>

            <select
              id="status"
              name="status"
              defaultValue={project?.status ?? "PLANNING"}
              className="h-11 w-full rounded-lg border border-[#E5E7E5] bg-white px-3 text-sm text-[#252C30] outline-none focus:border-[#0F766E]"
            >
              {projectStatuses.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Section>

      <Section
        title="Publication settings"
        description="Choose whether this project should be visible on the public portfolio."
      >
        <div className="space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="publication"
              className="text-sm font-medium text-[#252C30]"
            >
              Publication status
            </label>

            <select
              id="publication"
              name="publication"
              defaultValue={project?.publication ?? "DRAFT"}
              className="h-11 w-full rounded-lg border border-[#E5E7E5] bg-white px-3 text-sm text-[#252C30] outline-none focus:border-[#0F766E]"
            >
              {publicationStatuses.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>

            <p className="text-xs text-[#9CA3AF]">
              Draft is selected by default. You can publish the project when its
              content is ready.
            </p>
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E5E7E5] p-4">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={project?.featured ?? false}
              className="mt-1 size-4 accent-[#0F766E]"
            />

            <span>
              <span className="block text-sm font-semibold text-[#252C30]">
                Feature this project
              </span>

              <span className="mt-1 block text-xs leading-5 text-[#6B7280]">
                Mark this project as featured for use in prominent portfolio
                sections.
              </span>
            </span>
          </label>
        </div>
      </Section>

      <div className="flex flex-col-reverse justify-between gap-3 sm:flex-row sm:items-center">
        <Link
          href="/admin/projects"
          className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-[#E5E7E5] px-5 text-sm font-semibold text-[#6B7280] transition hover:bg-white hover:text-[#252C30]"
        >
          <ArrowLeft className="size-4" />
          Back to projects
        </Link>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-6 text-sm font-semibold text-white transition hover:bg-[#115E59] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? (
            <>
              <LoaderCircle className="size-4 animate-spin" />
              {project ? "Saving changes..." : "Creating project..."}
            </>
          ) : (
            <>
              <Save className="size-4" />
              {project ? "Save changes" : "Create project"}
            </>
          )}
        </button>
      </div>
    </form>
  );
}
