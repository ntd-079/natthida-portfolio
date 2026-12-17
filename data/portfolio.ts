export type TechIconId =
  | "html"
  | "css"
  | "javascript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "sql"
  | "nodejs"
  | "docker"
  | "mysql"
  | "postgresql"
  | "supabase"
  | "mongodb"
  | "git"
  | "github";

export interface NavItem {
  label: string;
  href?: string;
  action?: "resume";
}

export interface FooterContactItem {
  label: string;
  value: string;
  icon: string;
  href?: string;
}

export interface FooterSocialItem {
  name: "Facebook" | "LinkedIn" | "GitHub";
  href: string;
}

export interface ProjectItem {
  stage: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  imageBg?: string;
  tags: string[];
  githubUrl: string;
}

export const RESUME_URL = "/images/natthida-resume.pdf?v=2";

export interface SkillItem {
  id: TechIconId;
  name: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Resume", action: "resume" },
  { label: "Portfolios", href: "#stages" },
  { label: "Contact", href: "#contact" },
];

export const FOOTER_CONTACTS: FooterContactItem[] = [
  {
    label: "Find us",
    value: "Chumphon, Thailand",
    icon: "location_on",
  },
  {
    label: "Call us",
    value: "0801585306",
    icon: "call",
    href: "tel:0801585306",
  },
  {
    label: "Mail us",
    value: "natthida45869@gmail.com",
    icon: "mail",
    href: "mailto:natthida45869@gmail.com",
  },
];

export const FOOTER_SOCIALS: FooterSocialItem[] = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/natthida.kueaprajong.2025?locale=th_TH",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/natthida-kueaprajong-082a3b456",
  },
  { name: "GitHub", href: "https://github.com/ntd-079" },
];

export const HERO_PROFILE = {
  consoleLabel: "NATTHIDA KUEAPRAJONG",
  badge: "ABOUT ME",
  avatarSrc: "/images/profile-aunda.jpg",
  avatarAlt: "Natthida Kueaprajong",
  headline: "HI, I'M AUNDA",
  headlineRole: "Frontend Developer",
  introEn:
    "I am currently studying in my 3rd year at King Mongkut's Institute of Technology Ladkrabang, Chumphon Campus, majoring in Computer Engineering.",
  introTh: "",
  highlights: ["Computer Engineering", "3rd Year Student", "KMITL Chumphon"],
};

export const PROJECTS: ProjectItem[] = [
  {
    stage: "STAGE 1-1",
    badge: "STAGE COMPLETED ★★★",
    title:
      "Project DormHub: Dormitory Comparison and Booking Platform (KMITL Prince of Chumphon)",
    description:
      "Developed a web application for discovering, comparing, and booking university dormitories, complete with a landlord dashboard for managing listings, room availability, and booking requests.",
    image: "/images/dormhub.png",
    imageAlt: "Project DormHub Screenshot",
    imageFit: "contain",
    imageBg: "bg-[#F4F8FA]",
    tags: ["HTML/CSS", "Next.js 14", "Node.js", "JavaScript", "PostgreSQL"],
    githubUrl: "https://github.com/ntd-079/dormhub-project",
  },
  {
    stage: "STAGE 1-2",
    badge: "STAGE COMPLETED ★★★",
    title: "Project To-Do List",
    description:
      "Developed a full-stack To-Do List web application that enables users to create and prioritize tasks, set due dates, track daily completion progress, and review task history, complete with JWT authentication and cloud database storage.",
    image: "/images/todolist.png",
    imageAlt: "Project To-Do List Screenshot",
    imageFit: "contain",
    imageBg: "bg-[#556832]",
    tags: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Supabase",
    ],
    githubUrl: "https://github.com/ntd-079/todolist-project",
  },
  {
    stage: "STAGE 1-3",
    badge: "STAGE COMPLETED ★★★",
    title: "Project CE04 Cashflow (Class Fund Management Web App)",
    description:
      "Developed a web application for tracking income/expenses with slip uploads, per-student payment tracking, Excel import/export, and automated payment sync via Google Forms.",
    image: "/images/cecashflow.png",
    imageAlt: "CE04 Cashflow Screenshot",
    imageFit: "contain",
    imageBg: "bg-[#F8FAFC]",
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Supabase (PostgreSQL & Storage)",
      "SheetJS (xlsx)",
      "Google Apps Script",
    ],
    githubUrl: "https://github.com/ntd-079/CE04-CashFlow",
  },
];

export const SKILLS: SkillItem[] = [
  { id: "html", name: "HTML" },
  { id: "css", name: "CSS" },
  { id: "javascript", name: "JavaScript" },
  { id: "react", name: "React" },
  { id: "nextjs", name: "Next.js" },
  { id: "tailwind", name: "Tailwind CSS" },
  { id: "sql", name: "SQL" },
  { id: "nodejs", name: "Node.js" },
  { id: "docker", name: "Docker" },
  { id: "mysql", name: "MySQL" },
  { id: "postgresql", name: "PostgreSQL" },
  { id: "supabase", name: "Supabase" },
  { id: "mongodb", name: "MongoDB" },
  { id: "git", name: "Git" },
  { id: "github", name: "GitHub" },
];

export const RESUME_SUMMARY = {
  title: "CLASSIC RESUME // ANCHISA",
  headline: "Anchisa — Full-Stack Web Developer (Level 25)",
  tagline: "สร้างประสบการณ์เว็บแบบ Interactive ที่ทั้งสนุก ใช้งานง่าย และประสิทธิภาพสูง",
  highlights: [
    {
      label: "Tech Corp (2024 - ปัจจุบัน):",
      detail: "Senior Frontend Developer — Design System & Interactive Web",
    },
    {
      label: "GameStudio (2022 - 2024):",
      detail: "Web Developer — Game Portals, React, Next.js, Node.js",
    },
    {
      label: "การศึกษา (2020 - 2022):",
      detail: "วิทยาศาสตรบัณฑิต สาขาวิทยาการคอมพิวเตอร์",
    },
  ],
};
