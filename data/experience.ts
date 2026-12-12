import type { EducationItem, ExperienceItem } from "@/types/portfolio";

export const experienceData: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Junior Backend Developer",
    company: "BrightLeaf Commerce",
    period: "Jan 2025 – Present",
    location: "Tel Aviv, Israel",
    summary: "Working with a small product team to build and maintain order, inventory, and notification endpoints.",
    responsibilities: [
      "Built and updated REST endpoints in Node.js and Express for order history, search filters, and webhook handling.",
      "Wrote PostgreSQL queries and schema updates with clear migration steps and test data.",
      "Fixed production bugs by reading logs, reproducing edge cases, and adding clear validation messages.",
    ],
    highlights: [
      "Cut average order-search query time from ~420 ms to under 90 ms with proper indexes.",
      "Helped write onboarding docs that cut new-developer local setup time in half.",
    ],
  },
  {
    id: "exp-2",
    role: "Backend & Web Development Intern",
    company: "HarborDesk Tools",
    period: "Apr 2024 – Dec 2024",
    location: "Hybrid",
    summary: "Learned day-to-day team workflows while building internal tools and supporting customer-facing web features.",
    responsibilities: [
      "Implemented CRUD endpoints, pagination, and basic role checks for an internal support-ticket dashboard.",
      "Connected React UI components to backend APIs and handled loading, empty, and error states cleanly.",
      "Participated in code reviews and learned how to write small, easy-to-review pull requests.",
    ],
    highlights: [
      "Shipped an automated CSV export tool used weekly by the support team.",
      "Earned a return offer for a junior backend role after completing the internship.",
    ],
  },
];

export const educationData: EducationItem[] = [
  {
    id: "edu-1",
    title: "B.Sc. in Computer Science",
    institution: "Open University / Academic Track (Placeholder)",
    period: "2021 – 2024",
    details: "Covered data structures, algorithms, operating systems, databases, and object-oriented programming.",
  },
  {
    id: "cert-1",
    title: "Relational Databases & SQL Fundamentals Certificate",
    institution: "Online Technical Coursework (Placeholder)",
    period: "2024",
    details: "Hands-on practice with table design, joins, transactions, and query optimization.",
  },
  {
    id: "cert-2",
    title: "Backend Node.js & REST API Design Workshop",
    institution: "Developer Bootcamp Track (Placeholder)",
    period: "2023",
    details: "Focused on clean route structure, error handling, authentication basics, and API testing.",
  },
];
