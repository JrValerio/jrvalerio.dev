import Tag from "./Tag";
import { toolIcon } from "./toolIcons";

export type ProjectCardProps = {
  index: number;
  title: string;
  summary: string;
  /** Omit for private work: the card renders without a link. */
  href?: string;
  external?: boolean;
  tags: string[];
  status?: string;
  /** Shown instead of a link when there is no href. */
  note?: string;
  /** Screen-reader suffix for external links. */
  newTabLabel?: string;
};

/** Numbered project card; the whole card is one link labelled by the title. */
export default function ProjectCard({ index, title, summary, href, external, tags, status, note, newTabLabel = "abre em nova aba" }: ProjectCardProps) {
  const number = String(index).padStart(2, "0");
  return (
    <article className="group relative flex h-full flex-col gap-4 border border-[var(--jv-border)] p-6 transition-[border-color,transform] duration-200 has-[a]:hover:-translate-y-0.5 has-[a]:hover:border-[var(--jv-accent)] motion-reduce:has-[a]:hover:translate-y-0">
      <div className="flex items-start justify-between gap-4">
        <span aria-hidden="true" className="font-[family-name:var(--jv-font-mono)] text-sm leading-none text-[var(--jv-accent)]">
          {number}
        </span>
        {status && <Tag tone="accent">{status}</Tag>}
      </div>
      <h3 className="font-[family-name:var(--jv-font-display)] text-2xl leading-tight font-semibold tracking-[-0.02em] text-[var(--jv-fg)]">
        {href ? (
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:outline-2 after:focus-visible:outline-offset-2 after:focus-visible:outline-[var(--jv-accent)]"
          >
            {title}
            {external && <span className="sr-only"> ({newTabLabel})</span>}
          </a>
        ) : (
          title
        )}
      </h3>
      <p className="text-[15px] leading-relaxed text-[var(--jv-muted)]">{summary}</p>
      {!href && note && (
        <p className="font-[family-name:var(--jv-font-mono)] text-xs text-[var(--jv-muted)]">{note}</p>
      )}
      <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-2 border-t border-[var(--jv-border)] pt-4" aria-label={`Stack de ${title}`}>
        {tags.map((tag) => {
          const icon = toolIcon(tag);
          return (
            <li key={tag} className="inline-flex items-center gap-2 text-sm text-[var(--jv-muted)]">
              {icon && (
                <span aria-hidden="true" className="inline-flex size-7 items-center justify-center bg-white/90 ring-1 ring-[var(--jv-border)]">
                  {/* eslint-disable-next-line @next/next/no-img-element -- 18px SVG marks, no optimisation to gain */}
                  <img src={icon} alt="" width={18} height={18} className="size-[18px]" />
                </span>
              )}
              {tag}
            </li>
          );
        })}
      </ul>
    </article>
  );
}
