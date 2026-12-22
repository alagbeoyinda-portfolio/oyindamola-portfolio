import type { Metadata } from "next";
import { Suspense } from "react";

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
        <Suspense
          fallback={
            <section className="bg-white section-padding">
              <div className="container-main">
                <p className="text-sm text-muted-foreground">
                  Loading employment history...
                </p>
              </div>
            </section>
          }
        >
          <ProfessionalExperience />
        </Suspense>
        <Suspense
          fallback={
            <section className="section-padding bg-background">
              <div className="container-main">
                <p className="text-sm text-muted-foreground">
                  Loading technology projects...
                </p>
              </div>
            </section>
          }
        >
          <TechnologyProjects />
        </Suspense>
        <ProfessionalCapabilities />
        <Suspense fallback={null}>
          <ExperienceCta />
        </Suspense>
      </main>

      <SiteFooter />
    </>
  );
}
