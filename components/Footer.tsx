import { profileData } from "@/data/profile";
import type { NavLinkItem } from "@/types/portfolio";

export default function Footer() {
  const year: string = profileData.footer.copyrightYear;

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50 py-8 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
            © {year} {profileData.footer.copyrightName}. All rights reserved.
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {profileData.footer.note}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
          {profileData.footer.links.map((link: NavLinkItem) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
