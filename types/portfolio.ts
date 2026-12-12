export interface SocialLink {
  name: string;
  url: string;
  handle: string;
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface AboutSectionData {
  heading: string;
  paragraphs: string[];
  highlights: string[];
}

export interface FooterData {
  copyrightName: string;
  copyrightYear: string;
  note: string;
  links: NavLinkItem[];
}

export interface ProfileData {
  name: string;
  role: string;
  tagline: string;
  location: string;
  availability: string;
  email: string;
  social: SocialLink[];
  heroCtas: {
    primary: CtaLink;
    secondary: CtaLink;
  };
  about: AboutSectionData;
  footer: FooterData;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export type ProjectCategory = "Backend" | "Full-Stack" | "Frontend";
export type ProjectFilterCategory = "All" | ProjectCategory;

export interface ProjectItem {
  id: string;
  name: string;
  category: ProjectCategory;
  summary: string;
  problem: string;
  solution: string;
  techStack: string[];
  liveDemoUrl: string;
  repoUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
  highlights: string[];
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  period: string;
  details: string;
}
