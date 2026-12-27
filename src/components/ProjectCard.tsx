"use client";

import Link from "next/link";
import { statusLabels } from "../data/project-status";
import type { Project } from "../data/projects";
import { trackEvent } from "../lib/analytics";
import { getProjectReadingTime } from "../lib/project-reading-time";
import { getV2Messages, toLocalePath, type V2Locale } from "../i18n/v2";

type ProjectCardProps = {
  project: Project;
  locale?: V2Locale;
  prefixed?: boolean;
};

export default function ProjectCard({
  project,
  locale = "pt-BR",
  prefixed = false,
}: ProjectCardProps) {
  const messages = getV2Messages(locale);
  const readingTime = getProjectReadingTime(project);
  const status = project.slug === "ecovoz" || project.slug === "control-finance" ? "private" : project.slug === "kenzie-hub" ? "study" : "published";

  return (
    <article className="jr-surface-card group flex h-full min-w-0 flex-col p-5">
      <div className="flex flex-col gap-2">
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><p className="jr-meta">{project.category}</p><span className="jr-meta rounded-full border border-[var(--jr-border)] px-2 py-1">{statusLabels[locale][status]}</span></div>
          <h2 className="text-xl font-semibold tracking-tight text-(--jr-text)">
            {project.title}
          </h2>
          <p className="jr-body mt-4 text-(--jr-muted)">{project.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={messages.stack.title}>{project.stack.map(tech => <li key={tech} className="rounded-full border border-[var(--jr-border)] px-2 py-1 text-xs text-[var(--jr-muted)]">{tech}</li>)}</ul>
          <p className="jr-meta mt-3">{project.year} · {readingTime} {messages.work.readTime}</p>
        </div>
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
        <Link
          href={toLocalePath(`/v2/projetos/${project.slug}`, locale, prefixed)}
          prefetch
          className="jr-link"
          onClick={() =>
            trackEvent("case_study_open", {
              project_slug: project.slug,
              project_category: project.analyticsCategory,
              source: "list",
              locale,
            })
          }
        >
          {messages.work.caseStudy}
        </Link>

        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="jr-link"
            onClick={() =>
              trackEvent("project_live_click", {
                project_slug: project.slug,
                project_category: project.analyticsCategory,
                source: "list",
                locale,
              })
            }
          >
            {messages.work.live}
          </a>
        ) : null}

        {project.repo ? (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="jr-link"
            onClick={() =>
              trackEvent("project_source_click", {
                project_slug: project.slug,
                project_category: project.analyticsCategory,
                source: "list",
                locale,
              })
            }
          >
            {messages.work.source}
          </a>
        ) : null}
      </div>
    </article>
  );
}
