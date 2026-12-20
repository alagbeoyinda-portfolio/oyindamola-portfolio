import { BriefcaseBusiness } from "lucide-react";
import { io } from "next/cache";
import { prisma } from "@/lib/prisma";

function formatEmploymentDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export async function ProfessionalExperience() {
  await io();

  const professionalRoles = await prisma.experience.findMany({
    where: { isPublished: true },
    orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
  });

  return (
    <section id="professional-experience" className="bg-white section-padding">
      <div className="container-main">
        <div className="max-w-2xl">
          <span className="mb-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-teal">
            <span className="h-px w-8 bg-teal" />
            Employment History
          </span>

          <h2 className="font-heading text-4xl leading-tight text-charcoal sm:text-5xl">
            Professional experience
          </h2>

          <p className="mt-5 text-base leading-8 text-muted-foreground">
            A professional foundation in public-sector planning, financial
            oversight, stakeholder coordination and customer service.
          </p>
        </div>

        {professionalRoles.length > 0 ? (
          <div className="relative mt-14 space-y-12 before:absolute before:bottom-3 before:left-[19px] before:top-3 before:w-px before:bg-border md:mt-20 md:space-y-16 md:before:left-[215px]">
            {professionalRoles.map((item) => {
              const period = `${formatEmploymentDate(item.startDate)} – ${
                item.endDate
                  ? formatEmploymentDate(item.endDate)
                  : "Present"
              }`;

              return (
                <article
                  key={item.id}
                  className="relative grid gap-6 pl-14 md:grid-cols-[220px_1fr] md:gap-12 md:pl-0"
                >
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-teal/20 bg-background text-teal md:left-[195px]">
                    <BriefcaseBusiness size={17} />
                  </div>

                  <div className="md:pt-1">
                    <p className="text-sm font-semibold text-teal">{period}</p>
                    {item.location && (
                      <p className="mt-2 text-sm text-muted-foreground">
                        {item.location}
                      </p>
                    )}
                  </div>

                  <div className="border-b border-border pb-12 last:border-b-0">
                    <h3 className="font-heading text-2xl text-charcoal sm:text-3xl">
                      {item.jobTitle}
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-charcoal/75">
                      {item.organisation}
                    </p>

                    {item.description && (
                      <p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                        {item.description}
                      </p>
                    )}

                    {item.responsibilities.length > 0 && (
                      <div className="mt-7">
                        <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-charcoal">
                          Key Responsibilities
                        </h4>

                        <ul className="space-y-3">
                          {item.responsibilities.map((responsibility, index) => (
                            <li
                              key={`${item.id}-responsibility-${index}`}
                              className="flex gap-3 text-sm leading-7 text-muted-foreground"
                            >
                              <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                              <span>{responsibility}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {item.achievements.length > 0 && (
                      <div className="mt-7">
                        <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-charcoal">
                          Key Achievements
                        </h4>

                        <ul className="space-y-3">
                          {item.achievements.map((achievement, index) => (
                            <li
                              key={`${item.id}-achievement-${index}`}
                              className="flex gap-3 text-sm leading-7 text-muted-foreground"
                            >
                              <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="mt-10 text-sm text-muted-foreground">
            Professional experience will be updated soon.
          </p>
        )}
      </div>
    </section>
  );
}
