import type { V2Locale } from "../i18n/v2";
import { projectCopy, archiveCopy } from "./project-copy";

export type ProjectMetrics = {
  accessibilityScore?: string;
  avgLatency?: string;
  completionRate?: string;
  stackSize?: string;
};

export type Tech =
  | "Accessibility"
  | "Vite"
  | "Python"
  | "FastAPI"
  | "MongoDB"
  | "PostgreSQL"
  | "React Native"
  | "Expo"
  | "MediaPipe"
  | "Express"
  | "HTMX"
  | "JavaScript"
  | "Next.js"
  | "Node.js"
  | "React"
  | "SASS"
  | "SQLite"
  | "Tailwind CSS"
  | "TypeScript";

export type Project = {
  slug: string;
  title: string;
  year: string;
  updatedAt: Date;
  category: string;
  analyticsCategory: string;
  cover: string;
  summary: string;
  stack: Tech[];
  metrics?: ProjectMetrics;
  challenge: string;
  solution: string;
  architecture: {
    layer: string;
    detail: string;
  }[];
  architectureDiagram?: string;
  keyFeatures: string[];
  technicalChallenges: string[];
  nextIteration: string[];
  impact: string;
  highlights: string[];
  url?: string;
  repo?: string;
};

export type ArchivedProject = {
  slug: string;
  title: string;
  year: string;
  category: string;
  summary: string;
  stack: string[];
  url?: string;
  repo?: string;
};

type ProjectIdentity = Omit<Project, "category" | "summary" | "challenge" | "solution" | "architecture" | "keyFeatures" | "technicalChallenges" | "nextIteration" | "impact" | "highlights">;

const projectEntries: ProjectIdentity[] = [
  {
    slug: "ecovoz",
    analyticsCategory: "Accessibility",
    title: "EcoVoz",
    year: "2026",
    updatedAt: new Date("2026-03-05"),
    cover: "/diagrams/ecovoz-architecture-pt-br.svg",
    architectureDiagram: "/diagrams/ecovoz-architecture-pt-br.svg",
    stack: ["React", "TypeScript", "Vite", "Node.js", "Express", "Python", "FastAPI", "MediaPipe", "MongoDB"],
    repo: "https://github.com/JrValerio/EcoVoz",
  },
  {
    slug: "control-finance",
    analyticsCategory: "Fintech",
    title: "Control Finance",
    year: "2025",
    updatedAt: new Date("2025-11-10"),
    cover: "/projects/control-finance.jpg",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Expo", "React Native"],
    repo: "https://github.com/JrValerio/Control-Finance",
  },
  {
    slug: "jr-minimal-portfolio",
    analyticsCategory: "Developer Tools",
    title: "JR Minimal Portfolio",
    year: "2026",
    updatedAt: new Date("2026-03-04"),
    cover: "/img/perfil.png",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"],
    url: "https://jrvalerio-dev.vercel.app/v2",
    repo: "https://github.com/JrValerio/jrvalerio.dev",
  },
  {
    slug: "kenzie-hub",
    analyticsCategory: "Education",
    title: "Kenzie Hub",
    year: "2024",
    updatedAt: new Date("2024-10-05"),
    cover: "/projects/kenzie-hub.jpg",
    stack: ["React", "TypeScript", "Node.js", "Express", "SASS"],
    url: "https://kenzie-hub-seven-blue.vercel.app/",
    repo: "https://github.com/JrValerio/Kenzie-Hub",
  },
];

export const projects: Project[] = projectEntries.map((project) => ({ ...project, ...projectCopy[project.slug]["pt-BR"] })).sort((a, b) =>
  b.updatedAt.getTime() - a.updatedAt.getTime()
);

export function getLocalizedProjects(locale: V2Locale = "pt-BR") {
  return projects.map((project) => {
    const localized = { ...project, ...projectCopy[project.slug][locale] };
    if (project.slug !== "ecovoz") return localized;
    const diagram = locale === "en-GB" ? "/diagrams/ecovoz-architecture.svg" : "/diagrams/ecovoz-architecture-" + (locale === "es" ? "es-intl" : "pt-br") + ".svg";
    return { ...localized, cover: diagram, architectureDiagram: diagram };
  });
}

export function getProjectBySlug(slug: string, locale: V2Locale = "pt-BR") {
  return getLocalizedProjects(locale).find((project) => project.slug === slug);
}

export const archivedProjects: ArchivedProject[] = [
  {
    slug: "postit",
    title: "Post-it Share App",
    year: "2025",
    category: "Productivity",
    summary: "Aplicacao minimalista para criacao e compartilhamento de notas com links curtos.",
    stack: ["Node.js", "Express", "HTMX", "SQLite"],
    url: "https://postit-8nii.onrender.com/",
    repo: "https://github.com/JrValerio/postit",
  },
  {
    slug: "portfolio-template-jrvalerio",
    title: "Portfolio Template",
    year: "2025",
    category: "Template",
    summary: "Template de portfolio com foco em deploy rapido e customizacao.",
    stack: ["React", "CSS", "Vercel"],
    url: "https://portfolio-template-jr-valerio.vercel.app/",
    repo: "https://github.com/JrValerio/portfolio-template-JrValerio",
  },
  {
    slug: "template-hamburgueria",
    title: "Hamburgueria Kenzie",
    year: "2025",
    category: "E-commerce",
    summary: "Projeto de estudo para fluxo de carrinho e catalogo de produtos.",
    stack: ["React", "Axios", "SASS"],
    url: "https://template-hamburgueria.vercel.app/",
    repo: "https://github.com/JrValerio/template-hamburgueria",
  },
  {
    slug: "buscadorcep",
    title: "Buscador de CEP",
    year: "2024",
    category: "Utility",
    summary: "Consulta de CEP com integracao de API e validacao de entrada.",
    stack: ["React", "JavaScript", "Axios"],
    url: "https://buscadorcep-3qzvzd239-amaro-juniors-projects.vercel.app/",
    repo: "https://github.com/JrValerio/buscadorcep",
  },
  {
    slug: "gitsearchbase",
    title: "Git Search",
    year: "2024",
    category: "Frontend",
    summary: "Busca de perfis e repositorios com API do GitHub.",
    stack: ["HTML", "CSS", "JavaScript"],
    url: "https://jrvalerio.github.io/gitSearchBase/index.html",
    repo: "https://github.com/JrValerio/gitSearchBase",
  },
  {
    slug: "newsportal",
    title: "News Portal",
    year: "2024",
    category: "Frontend",
    summary: "Layout editorial responsivo para estudo de composicao visual.",
    stack: ["HTML", "CSS"],
    url: "https://jrvalerio.github.io/newsportal/",
    repo: "https://github.com/JrValerio/newsportal",
  },
  {
    slug: "travelgram",
    title: "Travelgram",
    year: "2024",
    category: "Frontend",
    summary: "Landing page para conteudo de viagens com foco em UI responsiva.",
    stack: ["HTML", "CSS"],
    url: "https://jrvalerio.github.io/travelgram/",
    repo: "https://github.com/JrValerio/travelgram",
  },
];

export function getLocalizedArchivedProjects(locale: V2Locale = "pt-BR") {
  return archivedProjects.map((project) => {
    const [category, summary] = archiveCopy[project.slug][locale];
    return { ...project, category, summary };
  });
}
