import { GraduationCap } from "lucide-react";

type EducationRecord = {
  id: string;
  qualification: string;
  institution: string;
  course: string | null;
  description: string | null;
  startDate: Date | null;
  endDate: Date | null;
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function formatPeriod(startDate: Date | null, endDate: Date | null) {
  if (startDate && endDate) {
    return `${formatDate(startDate)} – ${formatDate(endDate)}`;
  }

  if (startDate) return `From ${formatDate(startDate)}`;
  if (endDate) return `Until ${formatDate(endDate)}`;

  return null;
}

export function EducationSection({
  educationRecords,
}: {
  educationRecords: EducationRecord[];
}) {
  if (educationRecords.length === 0) return null;

  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-20">
          {/* Section introduction */}
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-teal">
              <span className="h-px w-8 bg-teal" />
              Academic background
            </span>

            <h2 className="mt-6 font-display text-4xl leading-tight tracking-tight text-charcoal sm:text-5xl">
              An academic foundation for informed decisions.
            </h2>

            <p className="mt-6 text-sm leading-8 text-muted-foreground sm:text-base">
              Academic learning provides a foundation for professional growth,
              critical thinking and informed decision-making.
            </p>
          </div>

          {/* Published education records */}
          <div className="relative overflow-hidden rounded-3xl bg-charcoal p-8 text-white sm:p-10 lg:p-12">
            <div className="absolute -right-12 -top-12 size-48 rounded-full border border-white/10" />
            <div className="absolute -right-5 -top-5 size-32 rounded-full border border-champagne/20" />

            <div className="relative space-y-10">
              {educationRecords.map((record, index) => {
                const period = formatPeriod(record.startDate, record.endDate);

                return (
                  <article key={record.id}>
                    {index > 0 && (
                      <div className="mb-10 h-px bg-white/15" />
                    )}

                    <div className="flex items-center justify-between gap-4">
                      <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-champagne">
                        <GraduationCap className="size-7" />
                      </span>

                      {period && (
                        <span className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/70">
                          {period}
                        </span>
                      )}
                    </div>

                    <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.2em] text-champagne">
                      Academic qualification
                    </p>

                    <h3 className="mt-4 font-display text-3xl leading-tight text-white sm:text-4xl">
                      {record.qualification}
                    </h3>

                    <p className="mt-5 text-base font-medium text-white/85">
                      {record.institution}
                    </p>

                    {record.course && (
                      <p className="mt-2 text-sm text-white/65">
                        {record.course}
                      </p>
                    )}

                    {record.description && (
                      <p className="mt-6 max-w-lg text-sm leading-7 text-white/60">
                        {record.description}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
