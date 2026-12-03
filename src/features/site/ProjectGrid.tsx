import { ProjectCard } from "../../design-system";
import { homeCopy, homeProjects, type HomeProject } from "../../content/home";
import { toLocalePath, type V2Locale } from "../../i18n/v2";

type Props = { locale: V2Locale; prefixed: boolean; projects: HomeProject[] };

/** Featured projects first; a project keeps the same number on every page. */
export const orderedProjects = [...homeProjects].sort((a, b) => Number(b.featured) - Number(a.featured));
const numbers = new Map(orderedProjects.map((p, i) => [p.id, i + 1]));

export function newTabLabel(locale: V2Locale) {
  if (locale === "pt-BR") return "abre em nova aba";
  if (locale === "es") return "se abre en una pestaña nueva";
  return "opens in a new tab";
}

export default function ProjectGrid({ locale, prefixed, projects }: Props) {
  const t = homeCopy[locale];
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <li key={project.id} className="h-full">
          <ProjectCard
            index={numbers.get(project.id) ?? 0}
            title={project.title}
            summary={project.summary[locale]}
            href={project.href?.startsWith("/") ? toLocalePath(project.href, locale, prefixed) : project.href}
            external={project.external}
            tags={project.tags}
            status={project.status ? t.projects.status[project.status] : undefined}
            note={project.href ? undefined : t.projects.private}
            newTabLabel={newTabLabel(locale)}
          />
        </li>
      ))}
    </ul>
  );
}
