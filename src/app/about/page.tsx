import { Suspense } from "react";
import type { Metadata } from "next";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

import { AboutHero } from "@/components/about/about-hero";
import { ProfessionalStory } from "@/components/about/professional-story";
import { CoreCompetenciesData } from "@/components/about/core-competencies-data";
import { EducationSectionData } from "@/components/about/education-section-data";
import { ProfessionalFocus } from "@/components/about/professional-focus";
import { AboutCta } from "@/components/about/about-cta";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Oyindamola Alagbe's professional journey, academic background, project management capabilities and experience in strategic planning and technology project delivery.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <AboutHero />
        <ProfessionalStory />
        <Suspense fallback={null}>
          <CoreCompetenciesData />
        </Suspense>

        <Suspense fallback={null}>
          <EducationSectionData />
        </Suspense>

        <Suspense fallback={null}>
          <ProfessionalFocus />
        </Suspense>
        <AboutCta />
      </main>

      <SiteFooter />
    </>
  );
}
