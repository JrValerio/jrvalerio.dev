import type { getShowcaseProjects } from "../data/showcase-projects";
import { statusLabels } from "../data/project-status";
import { getV2Messages, type V2Locale } from "../i18n/v2";

export default function ShowcaseCard({ project, locale }: { project: ReturnType<typeof getShowcaseProjects>[number]; locale: V2Locale }) {
  const { work } = getV2Messages(locale);
  return (
    <article id={project.slug} className="jr-surface-card flex h-full min-w-0 flex-col p-5 scroll-mt-20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="jr-meta">{project.category}</p>
        <span className="jr-meta rounded-full border border-[var(--jr-border)] px-2 py-1">{statusLabels[locale][project.status]}</span>
      </div>
      <h2 className="mt-3 text-xl font-semibold tracking-tight text-[var(--jr-text)]">{project.title}</h2>
      <p className="jr-body mt-3 text-[var(--jr-muted)]">{project.summary}</p>
      <p className="mt-3 text-xs leading-relaxed text-[var(--jr-muted)]">{project.stage}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={getV2Messages(locale).stack.title}>
        {project.stack.map(tech => <li key={tech} className="rounded-full border border-[var(--jr-border)] px-2 py-1 text-xs text-[var(--jr-muted)]">{tech}</li>)}
      </ul>
      <div className="mt-auto flex flex-wrap gap-4 pt-5">
        {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" className="jr-link">{work.live}</a>}
        {project.repo && <a href={project.repo} target="_blank" rel="noopener noreferrer" className="jr-link">{work.source}</a>}
      </div>
    </article>
  );
}
