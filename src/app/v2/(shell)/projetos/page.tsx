import type { Metadata } from "next";
import ProjectsPage from "../../../../features/site/ProjectsPage";
import { homeCopy } from "../../../../content/home";
import { getLanguageAlternates } from "../../../../i18n/v2";

export const dynamic = "force-static";

const page = homeCopy["pt-BR"].pages.projects;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: {
    canonical: "/v2/projetos",
    languages: getLanguageAlternates("/v2/projetos"),
  },
};

export default function V2ProjectsPage() {
  return <ProjectsPage locale="pt-BR" prefixed={false} />;
}
