import { educationData } from "@/data/experience";
import type { EducationItem } from "@/types/portfolio";

export default function EducationSection() {
  return (
    <section id="education" className="border-b border-slate-200 py-14 dark:border-slate-800 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Education &amp; Certifications
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          Academic background and focused courses that shaped my foundations.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {educationData.map((entry: EducationItem) => (
            <div
              key={entry.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900/50"
            >
              <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                {entry.period}
              </p>
              <h3 className="mt-1.5 text-base font-semibold text-slate-900 dark:text-white">
                {entry.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                {entry.institution}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {entry.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
