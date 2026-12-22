import {
  Activity,
  BarChart3,
  BriefcaseBusiness,
  ClipboardList,
  Handshake,
  Layers3,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type PublicSkillCategory = {
  id: string;
  name: string;
  description: string | null;
  skills: {
    id: string;
    name: string;
  }[];
};

const categoryIcons: Record<string, LucideIcon> = {
  "project delivery": BriefcaseBusiness,
  "governance & risk": ShieldCheck,
  "planning & finance": ClipboardList,
  "analysis & reporting": BarChart3,
  "stakeholder collaboration": Handshake,
  "monitoring & evaluation": Activity,
};

function normaliseCategoryName(name: string) {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

export function CoreCompetencies({
  categories,
}: {
  categories: PublicSkillCategory[];
}) {
  const toolsCategory = categories.find(
    (category) =>
      normaliseCategoryName(category.name) === "tools & applications",
  );

  const competencies = categories.filter(
    (category) =>
      normaliseCategoryName(category.name) !== "tools & applications",
  );

  if (categories.length === 0) return null;

  return (
    <section className="section-padding bg-background">
      <div className="container-main">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-teal">
            <span className="h-px w-8 bg-teal" />
            What I bring
            <span className="h-px w-8 bg-teal" />
          </span>

          <h2 className="mt-6 font-display text-4xl leading-tight tracking-tight text-charcoal sm:text-5xl">
            Capabilities built around purposeful delivery.
          </h2>

          <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
            A combination of planning, coordination, analysis and project
            management capabilities developed across professional environments.
          </p>
        </div>

        {competencies.length > 0 && (
          <div className="mt-16 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {competencies.map((item, index) => {
              const Icon =
                categoryIcons[normaliseCategoryName(item.name)] ?? Layers3;

              return (
                <article
                  key={item.id}
                  className="group rounded-2xl border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-lg hover:shadow-charcoal/5 sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-teal/10 text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                      <Icon className="size-5" />
                    </span>

                    <span className="text-xs font-semibold tracking-widest text-muted-foreground/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-2xl text-charcoal">
                    {item.name}
                  </h3>

                  {item.description && (
                    <p className="mt-3 min-h-20 text-sm leading-7 text-muted-foreground">
                      {item.description}
                    </p>
                  )}

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill.id}
                        className="rounded-full bg-[#F7F7F4] px-3 py-1.5 text-[11px] font-medium text-charcoal"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {toolsCategory && toolsCategory.skills.length > 0 && (
          <div className="mt-14 rounded-2xl bg-charcoal px-7 py-9 sm:px-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-champagne">
                  Tools & applications
                </span>
                <h3 className="mt-3 font-display text-2xl text-white sm:text-3xl">
                  Tools that support the work.
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {toolsCategory.skills.map((tool) => (
                  <span
                    key={tool.id}
                    className="rounded-full border border-white/20 px-4 py-2.5 text-xs font-medium text-white/80"
                  >
                    {tool.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
