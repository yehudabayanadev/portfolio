import { experienceData } from "@/data/experience";
import type { ExperienceItem } from "@/types/portfolio";

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-slate-200 py-14 dark:border-slate-800 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Experience
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          Roles where I built features, worked with databases, and learned alongside teammates.
        </p>

        <div className="mt-8 space-y-6">
          {experienceData.map((item: ExperienceItem) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900/50"
            >
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                    {item.company} · {item.location}
                  </p>
                </div>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
                  {item.period}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.summary}
              </p>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Key Responsibilities
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                    {item.responsibilities.map((resp: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Highlights
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                    {item.highlights.map((hl: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
