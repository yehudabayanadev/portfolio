import { profileData } from "@/data/profile";
import type { SocialLink } from "@/types/portfolio";

export default function Hero() {
  return (
    <section className="border-b border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/40 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="inline-block rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/70 dark:text-indigo-300">
          {profileData.availability}
        </p>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          {profileData.name}
        </h1>

        <p className="mt-2 text-lg font-medium text-indigo-600 dark:text-indigo-400 sm:text-xl">
          {profileData.role}
        </p>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          {profileData.tagline}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={profileData.heroCtas.primary.href}
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700"
          >
            {profileData.heroCtas.primary.label}
          </a>
          <a
            href={profileData.heroCtas.secondary.href}
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {profileData.heroCtas.secondary.label}
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
          {profileData.social.map((link: SocialLink) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline decoration-slate-300 underline-offset-4 hover:text-slate-950 dark:decoration-slate-700 dark:hover:text-white"
            >
              {link.name}
            </a>
          ))}
          <a
            href={`mailto:${profileData.email}`}
            className="font-medium underline decoration-slate-300 underline-offset-4 hover:text-slate-950 dark:decoration-slate-700 dark:hover:text-white"
          >
            {profileData.email}
          </a>
          <span>{profileData.location}</span>
        </div>
      </div>
    </section>
  );
}
