import Link from "next/link";
import { SectionTitle, Tabs } from "../../design-system";
import { homeCopy } from "../../content/home";
import { getV2Messages, toLocalePath, type V2Locale } from "../../i18n/v2";
import ProjectGrid, { orderedProjects } from "./ProjectGrid";

type Props = { locale: V2Locale; prefixed: boolean };

const container = "mx-auto w-full max-w-[1280px] px-5 md:px-10";

export default function ProjectsPage({ locale, prefixed }: Props) {
  const t = homeCopy[locale];
  const messages = getV2Messages(locale);
  const grid = (kind?: "produto" | "agente") => (
    <ProjectGrid
      locale={locale}
      prefixed={prefixed}
      projects={kind ? orderedProjects.filter((p) => p.kind === kind) : orderedProjects}
    />
  );

  return (
    <div id="projetos" className={`${container} flex flex-col gap-12 py-14 md:py-20`}>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <SectionTitle as="h1" eyebrow={t.projects.eyebrow}>{t.projects.title}</SectionTitle>
        <p className="max-w-sm text-[var(--jv-muted)]">{t.projects.lead}</p>
      </div>
      <Tabs
        label={t.projects.filters.label}
        items={[
          { id: "todos", label: t.projects.filters.all, panel: grid() },
          { id: "produtos", label: t.projects.filters.products, panel: grid("produto") },
          { id: "agentes", label: t.projects.filters.agents, panel: grid("agente") },
        ]}
      />
      <p className="max-w-2xl border-t border-[var(--jv-border)] pt-8 text-[var(--jv-muted)]">
        {messages.work.archiveLead}{" "}
        <Link
          href={toLocalePath("/v2/archive", locale, prefixed)}
          className="font-bold text-[var(--jv-fg)] underline decoration-[var(--jv-accent)] underline-offset-4 hover:text-[var(--jv-accent)]"
        >
          {messages.work.archiveLink}
        </Link>
        .
      </p>
    </div>
  );
}
