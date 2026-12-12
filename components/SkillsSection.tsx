import { skillGroups } from "@/data/skills";
import type { SkillGroup } from "@/types/portfolio";

export default function SkillsSection() {
  return (
    <section id="skills" className="border-b border-slate-200 py-14 dark:border-slate-800 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Skills &amp; Tech Stack
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Core tools I use day-to-day across frontend views, backend APIs, databases, and developer workflows.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group: SkillGroup) => (
            <div
              key={group.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900/50"
            >
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {group.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {group.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill: string) => (
                  <span
                    key={skill}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
