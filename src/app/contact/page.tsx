import { connection } from "next/server";
import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

import { ContactForm } from "@/components/contact/contact-form";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Oyindamola Alagbe to discuss project opportunities, collaborations and professional enquiries.",
};

const defaultContact = {
  email: "hello@alagbeoyinda.com",
  phone: "+234 816 970 8975",
  linkedinUrl: "https://www.linkedin.com/in/oyinalagbe/",
  location: "Lagos, Nigeria",
};

async function ContactContent() {
  await connection();

  const profile = await prisma.profile.findUnique({
    where: { id: "main" },
    select: {
      email: true,
      phone: true,
      whatsapp: true,
      linkedinUrl: true,
      location: true,
    },
  });

  const contact = {
    email: profile?.email || defaultContact.email,
    phone: profile?.phone || defaultContact.phone,
    whatsapp: profile?.whatsapp?.trim() || null,
    linkedinUrl: profile?.linkedinUrl || defaultContact.linkedinUrl,
    location: profile?.location || defaultContact.location,
  };

  const whatsappDigits = contact.whatsapp?.replace(/\D/g, "") || null;

  return (
    <>
      <SiteHeader />

      <main className="bg-[#F7F7F4]">
        <section className="relative overflow-hidden bg-charcoal px-6 pb-20 pt-28 text-white sm:pb-24 sm:pt-36">
          <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full border border-white/[0.08]" />
          <div className="pointer-events-none absolute -bottom-40 left-1/4 size-96 rounded-full bg-teal/20 blur-3xl" />

          <div className="container-main relative">
            <div className="max-w-3xl">
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-8 bg-champagne" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-champagne">
                  Contact
                </span>
              </div>

              <h1 className="font-display text-5xl leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                Let&apos;s make
                <span className="block text-champagne">something meaningful happen.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-sm leading-8 text-white/65 sm:text-base">
                Whether you have a project opportunity, a collaboration in
                mind, or simply want to start a professional conversation,
                I&apos;d be glad to hear from you.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="container-main grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <aside>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal">
                Contact information
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight text-charcoal sm:text-4xl">
                Choose how you&apos;d like to connect.
              </h2>
              <p className="mt-5 text-sm leading-8 text-muted-foreground">
                You can reach me directly through the contact details below,
                or send an enquiry using the form.
              </p>

              <div className="mt-9 space-y-6">
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-start gap-4"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal shadow-sm">
                    <Mail className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-medium text-muted-foreground">
                      Professional email
                    </span>
                    <span className="mt-1 block break-all text-sm font-semibold text-charcoal transition-colors group-hover:text-teal">
                      {contact.email}
                    </span>
                  </span>
                </a>

                <a
                  href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                  className="group flex items-start gap-4"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal shadow-sm">
                    <Phone className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium text-muted-foreground">
                      Phone
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-charcoal transition-colors group-hover:text-teal">
                      {contact.phone}
                    </span>
                  </span>
                </a>

                {whatsappDigits && (
                  <a
                    href={`https://wa.me/${whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal shadow-sm">
                      <FaWhatsapp className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs font-medium text-muted-foreground">
                        WhatsApp
                      </span>
                      <span className="mt-1 block text-sm font-semibold text-charcoal transition-colors group-hover:text-teal">
                        Start a conversation
                      </span>
                    </span>
                  </a>
                )}

                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-4"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal shadow-sm">
                    <FaLinkedinIn className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium text-muted-foreground">
                      LinkedIn
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-charcoal transition-colors group-hover:text-teal">
                      Connect professionally
                    </span>
                  </span>
                </a>

                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal shadow-sm">
                    <MapPin className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium text-muted-foreground">
                      Location
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-charcoal">
                      {contact.location}
                    </span>
                  </span>
                </div>
              </div>
            </aside>

            <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-9 lg:p-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal">
                Send an enquiry
              </p>
              <h2 className="mt-3 font-display text-3xl text-charcoal">
                Tell me what you have in mind.
              </h2>
              <p className="mt-3 mb-8 text-sm leading-7 text-muted-foreground">
                Share a few details below. Your message will be delivered
                directly to the portfolio inbox.
              </p>

              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <>
          <SiteHeader />
          <main className="min-h-screen bg-[#F7F7F4]" />
          <SiteFooter />
        </>
      }
    >
      <ContactContent />
    </Suspense>
  );
}
