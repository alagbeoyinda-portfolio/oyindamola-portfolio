import { SiteHeader } from "@/components/layout/site-header";
import { HeroSection } from "@/components/home/hero-section";
import { AboutPreview } from "@/components/home/about-preview";
import { ProjectsPreview } from "@/components/home/projects-preview";
import { ExperiencePreview } from "@/components/home/experience-preview";
import { ContactPreview } from "@/components/home/contact-preview";
import { SiteFooter } from "@/components/layout/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutPreview />
        <ProjectsPreview />
        <ExperiencePreview />
        <ContactPreview />
      </main>
        <SiteFooter />
    </>
  );
}
