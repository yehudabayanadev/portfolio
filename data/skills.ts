import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Building clean, responsive interfaces with clear state and layout.",
    items: ["JavaScript (ES6+)", "React", "Next.js", "Tailwind CSS", "HTML5 & CSS3"],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Creating endpoints, auth flows, background jobs, and business logic.",
    items: ["Node.js", "Express", "REST APIs", "JSON Web Tokens (JWT)", "Input Validation"],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Storing, querying, and updating structured records reliably.",
    items: ["PostgreSQL", "SQLite", "Prisma", "Basic Indexing", "Data Modeling"],
  },
  {
    id: "devops",
    title: "Tools & DevOps",
    description: "Version control, local testing, and shipping small apps smoothly.",
    items: ["Git & GitHub", "Docker Basics", "Environment Variables", "Postman / Curl", "Cloud Hosting"],
  },
];
