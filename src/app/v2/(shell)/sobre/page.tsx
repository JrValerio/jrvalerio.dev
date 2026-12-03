import type { Metadata } from "next";
import AboutPage from "../../../../features/site/AboutPage";
import { homeCopy } from "../../../../content/home";
import { getLanguageAlternates } from "../../../../i18n/v2";

export const dynamic = "force-static";

const page = homeCopy["pt-BR"].pages.about;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: {
    canonical: "/v2/sobre",
    languages: getLanguageAlternates("/v2/sobre"),
  },
};

export default function V2AboutPage() {
  return <AboutPage locale="pt-BR" />;
}
