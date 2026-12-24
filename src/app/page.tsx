import { Suspense } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { HeroSection } from "@/components/home/hero-section";
import { AboutPreview } from "@/components/home/about-preview";
import { ProjectsPreview } from "@/components/home/projects-preview";
import { ExperiencePreview } from "@/components/home/experience-preview";
import { ContactPreview } from "@/components/home/contact-preview";
import { SiteFooter } from "@/components/layout/site-footer";
import { FloatingWhatsApp } from "@/components/home/floating-whatsapp";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Suspense fallback={null}>
          <HeroSection />
        </Suspense>
        <AboutPreview />
        <Suspense fallback={null}>
          <ProjectsPreview />
        </Suspense>
        <Suspense fallback={null}>
          <ExperiencePreview />
        </Suspense>
        <Suspense fallback={null}>
          <ContactPreview />
        </Suspense>
      </main>
      <SiteFooter />
      <Suspense fallback={null}>
        <FloatingWhatsApp />
      </Suspense>
    </>
  );
}
