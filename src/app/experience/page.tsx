import type { Metadata } from "next";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

import { ExperienceHero } from "@/components/experience/experience-hero";
import { ProfessionalExperience } from "@/components/experience/professional-experience";
import { TechnologyProjects } from "@/components/experience/technology-projects";
import { ProfessionalCapabilities } from "@/components/experience/professional-capabilities";
import { ExperienceCta } from "@/components/experience/experience-cta";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Explore Oyindamola Alagbe's professional experience in public-sector planning, budgeting, monitoring, reporting and technology project management.",
};

export default function ExperiencePage() {
  return (
    <>
      <SiteHeader />

      <main>
        <ExperienceHero />
        <ProfessionalExperience />
        <TechnologyProjects />
        <ProfessionalCapabilities />
        <ExperienceCta />
      </main>

      <SiteFooter />
    </>
  );
}
