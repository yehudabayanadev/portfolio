import type { ProfileData } from "@/types/portfolio";

export const profileData: ProfileData = {
  name: "Daniel Cohen",
  role: "Junior Backend & Full-Stack Developer",
  tagline: "I build clean APIs, reliable databases, and simple web apps that solve real everyday problems.",
  location: "Tel Aviv, Israel",
  availability: "Open to junior backend & full-stack roles",
  email: "daniel.cohen.dev@example.com",
  social: [
    {
      name: "GitHub",
      url: "https://github.com/danielcohen-dev",
      handle: "@danielcohen-dev",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/danielcohen-dev",
      handle: "linkedin.com/in/danielcohen-dev",
    },
  ],
  heroCtas: {
    primary: { label: "View Projects", href: "#projects" },
    secondary: { label: "Contact Me", href: "#contact" },
  },
  about: {
    heading: "About Me",
    paragraphs: [
      "I started coding by building small scripts to automate boring tasks and organize my own notes. Over time, I fell in love with how backend systems move data safely from a user request to a database and back.",
      "Today I focus on writing clear JavaScript and Node.js code, designing tidy database tables, and pairing them with simple, responsive React and Next.js interfaces. I like tools that are fast, easy to read, and easy for a team to maintain.",
    ],
    highlights: [
      "Clear REST APIs with good error handling and input checks",
      "Simple, easy-to-follow database schemas and queries",
      "Clean UI components that work well on phone and desktop",
    ],
  },
  footer: {
    copyrightName: "Daniel Cohen",
    copyrightYear: "2026",
    note: "Built with Next.js App Router and Tailwind CSS.",
    links: [
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      { label: "Experience", href: "#experience" },
      { label: "Education", href: "#education" },
      { label: "Contact", href: "#contact" },
    ],
  },
};
