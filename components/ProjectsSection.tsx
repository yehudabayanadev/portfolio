"use client";

import { useState } from "react";
import { projectsData } from "@/data/projects";
import type { ProjectFilterCategory, ProjectItem } from "@/types/portfolio";

const categories: ProjectFilterCategory[] = ["All", "Backend", "Full-Stack", "Frontend"];

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilterCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects: ProjectItem[] =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((project: ProjectItem) => project.category === selectedCategory);

  return (
    <section id="projects" className="border-b border-slate-200 py-14 dark:border-slate-800 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Projects
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              Sample projects showing how I approach problems, data flow, and clean UI.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {categories.map((category: ProjectFilterCategory) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-indigo-600 text-white"
                      : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project: ProjectItem) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900/50"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {project.name}
                  </h3>
                  <span className="shrink-0 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {project.category}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary}
                </p>

                <div className="mt-4 space-y-2 rounded-lg bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">Problem: </span>
                    {project.problem}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 dark:text-white">Solution: </span>
                    {project.solution}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech: string) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 px-2 py-0.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs font-medium dark:border-slate-800">
                <div className="flex items-center gap-4">
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-700 hover:underline dark:text-slate-300"
                  >
                    GitHub Repo
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="rounded-md border border-slate-300 px-2.5 py-1 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Details
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/60 p-4"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  {selectedProject.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-0.5 text-xl font-bold text-slate-900 dark:text-white"
                >
                  {selectedProject.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Close
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {selectedProject.summary}
            </p>

            <div className="mt-4 space-y-3 rounded-xl bg-slate-50 p-4 text-sm dark:bg-slate-950/60">
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white">Problem</h4>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{selectedProject.problem}</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white">Solution</h4>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{selectedProject.solution}</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {selectedProject.techStack.map((tech: string) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                View Repo
              </a>
              <a
                href={selectedProject.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-700"
              >
                Open Live Demo
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
