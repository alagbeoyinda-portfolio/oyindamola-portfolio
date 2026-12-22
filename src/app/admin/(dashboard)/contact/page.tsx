import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import {
  Archive,
  Inbox,
  Mail,
  MailOpen,
  MessageSquare,
} from "lucide-react";

import { prisma } from "@/lib/prisma";
import { ContactMessageActions } from "@/components/admin/contact-message-actions";

export const metadata: Metadata = {
  title: "Contact & Messages | Admin",
  robots: { index: false, follow: false },
};

type MessageFilter = "ALL" | "NEW" | "READ" | "ARCHIVED";

const filters: { label: string; value: MessageFilter }[] = [
  { label: "All messages", value: "ALL" },
  { label: "New", value: "NEW" },
  { label: "Read", value: "READ" },
  { label: "Archived", value: "ARCHIVED" },
];

function formatMessageDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function getStatusLabel(status: string) {
  if (status === "NEW") return "New";
  if (status === "READ") return "Read";
  return "Archived";
}

export default async function AdminContactPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await connection();

  const params = await searchParams;
  const requestedStatus = params.status?.toUpperCase();
  const activeFilter: MessageFilter =
    requestedStatus === "NEW" ||
    requestedStatus === "READ" ||
    requestedStatus === "ARCHIVED"
      ? requestedStatus
      : "ALL";

  const where =
    activeFilter === "ALL" ? {} : { status: activeFilter };

  const [messages, totalCount, newCount, readCount, archivedCount] =
    await Promise.all([
      prisma.contactMessage.findMany({
        where,
        orderBy: { createdAt: "desc" },
      }),
      prisma.contactMessage.count(),
      prisma.contactMessage.count({ where: { status: "NEW" } }),
      prisma.contactMessage.count({ where: { status: "READ" } }),
      prisma.contactMessage.count({ where: { status: "ARCHIVED" } }),
    ]);

  const counts: Record<MessageFilter, number> = {
    ALL: totalCount,
    NEW: newCount,
    READ: readCount,
    ARCHIVED: archivedCount,
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-[#0F766E]">
          Communication
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-[#252C30] sm:text-3xl">
          Contact & Messages
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#6B7280]">
          Review professional enquiries and manage incoming messages from the
          public contact form.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "All messages", count: totalCount, icon: Inbox },
          { label: "New messages", count: newCount, icon: Mail },
          { label: "Read messages", count: readCount, icon: MailOpen },
          { label: "Archived", count: archivedCount, icon: Archive },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-[#E5E7E5] bg-white p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-[#6B7280]">{item.label}</p>
                <Icon className="size-4 text-[#0F766E]" />
              </div>
              <p className="mt-3 text-3xl font-semibold tabular-nums text-[#252C30]">
                {item.count}
              </p>
            </div>
          );
        })}
      </div>

      <section className="overflow-hidden rounded-2xl border border-[#E5E7E5] bg-white">
        <div className="flex flex-col gap-4 border-b border-[#E5E7E5] px-5 py-5 sm:px-6">
          <div>
            <h2 className="font-semibold text-[#252C30]">
              Message inbox
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Archived messages are retained until you permanently delete them.
              Deletion cannot be undone.
            </p>
          </div>

          <nav
            aria-label="Filter messages"
            className="flex flex-wrap gap-2"
          >
            {filters.map((filter) => {
              const active = activeFilter === filter.value;
              const href =
                filter.value === "ALL"
                  ? "/admin/contact"
                  : `/admin/contact?status=${filter.value}`;

              return (
                <Link
                  key={filter.value}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#0F766E] text-white"
                      : "border border-[#E5E7E5] text-[#596368] hover:bg-[#F7F7F4]"
                  }`}
                >
                  {filter.label}
                  <span className={active ? "text-white/75" : "text-[#9CA3AF]"}>
                    {counts[filter.value]}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        {messages.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#E8F3F1] text-[#0F766E]">
              <MessageSquare className="size-5" />
            </div>
            <h3 className="mt-4 font-semibold text-[#252C30]">
              {activeFilter === "ALL"
                ? "No messages yet"
                : `No ${activeFilter.toLowerCase()} messages`}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#6B7280]">
              {activeFilter === "ALL"
                ? "Messages submitted through the public contact form will appear here."
                : "There are currently no messages in this category."}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E5E7E5]">
            {messages.map((message) => (
              <article
                key={message.id}
                className="space-y-4 px-5 py-5 sm:px-6"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-[#252C30]">
                        {message.name}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          message.status === "NEW"
                            ? "bg-[#E8F3F1] text-[#0F766E]"
                            : message.status === "READ"
                              ? "bg-[#F3F4F2] text-[#596368]"
                              : "bg-[#FBF8F1] text-[#80632F]"
                        }`}
                      >
                        {getStatusLabel(message.status)}
                      </span>
                    </div>

                    <a
                      href={`mailto:${message.email}`}
                      className="mt-1 inline-block break-all text-sm text-[#0F766E] hover:underline"
                    >
                      {message.email}
                    </a>

                    <p className="mt-2 text-xs text-[#9CA3AF]">
                      {formatMessageDate(message.createdAt)}
                    </p>
                  </div>

                  <ContactMessageActions
                    messageId={message.id}
                    status={message.status}
                  />
                </div>

                {message.subject && (
                  <p className="text-sm font-semibold text-[#252C30]">
                    Subject: {message.subject}
                  </p>
                )}

                <div className="rounded-xl bg-[#F7F7F4] p-4">
                  <p className="whitespace-pre-wrap break-words text-sm leading-7 text-[#596368]">
                    {message.message}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
