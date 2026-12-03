import { homeCopy, homeProjects, type HomeProject } from "../../content/home";
import { toLocalePath, type V2Locale } from "../../i18n/v2";

type Props = { locale: V2Locale; prefixed: boolean; projects: HomeProject[] };

/** Featured first; a project keeps its number on every page. */
export const orderedProjects = [...homeProjects].sort((a, b) => Number(b.featured) - Number(a.featured));
const numbers = new Map(orderedProjects.map((p, i) => [p.id, i + 1]));

/** Real tool marks (gilbarbara/logos, CC0) and lucide glyphs, copied from the taste-skill kit; see public/assets/icons/icons-credits.json. */
const ICONS: Record<string, string> = {
  React: "react",
  "Node.js": "nodejs",
  PostgreSQL: "postgres",
  "Cloud Run": "google-cloud",
  TypeScript: "typescript",
  Acessibilidade: "ui-accessibility",
  Claude: "claude",
  MCP: "mcp",
  GitHub: "github",
  Vercel: "vercel",
  "Next.js": "nextjs",
  "Next.js 16": "nextjs",
  Playwright: "playwright",
  "Tailwind CSS": "tailwindcss",
  Neon: "neon",
  Vitest: "vitest",
  "Claude + MCP": "claude",
  Voz: "ui-mic",
  "Áudio": "ui-audio-lines",
  "Automação": "ui-workflow",
};

export function toolIcon(tool: string) {
  const name = ICONS[tool] ?? ICONS[tool.replace(/ \+ .*/, "")];
  return name ? `/assets/icons/${name}.svg` : undefined;
}

export function newTabLabel(locale: V2Locale) {
  if (locale === "pt-BR") return "abre em nova aba";
  if (locale === "es") return "se abre en una pestaña nueva";
  return "opens in a new tab";
}

/** Kit cards (system.css .card): a linked card lifts 2px on hover (motion.css); one card style on the site. */
export default function WorkCards({ locale, prefixed, projects }: Props) {
  const t = homeCopy[locale];
  return (
    <ul className="grid work-grid">
      {projects.map((project) => {
        const href = project.href?.startsWith("/") ? toLocalePath(project.href, locale, prefixed) : project.href;
        const status = project.status ? t.projects.status[project.status] : undefined;
        return (
          <li key={project.id} className="span-4 work-cell">
            <article className="card work-card">
              <div className="work-card__top">
                <span className="work-card__num" aria-hidden="true">{String(numbers.get(project.id) ?? 0).padStart(2, "0")}</span>
                {status && <span className="badge">{status}</span>}
              </div>
              <h3>
                {href ? (
                  <a className="work-card__link" href={href} {...(project.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {project.title}
                    {project.external && <span className="sr-only"> ({newTabLabel(locale)})</span>}
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <p>{project.summary[locale]}</p>
              {!href && <p className="work-card__note">{t.projects.private}</p>}
              <ul className="work-card__stack" aria-label={`Stack: ${project.title}`}>
                {project.tags.map((tag) => {
                  const icon = toolIcon(tag);
                  return (
                    <li key={tag}>
                      {icon && (
                        <span className="ic-tile ic-tile--32" aria-hidden="true">
                          <img className={`ic${tag === "GitHub" ? " ic-ink" : ""}`} src={icon} alt="" width={24} height={24} />
                        </span>
                      )}
                      <span>{tag}</span>
                    </li>
                  );
                })}
              </ul>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
