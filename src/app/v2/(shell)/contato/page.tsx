import type { Metadata } from "next";
import ContactPage from "../../../../features/site/ContactPage";
import { homeCopy } from "../../../../content/home";
import { getLanguageAlternates } from "../../../../i18n/v2";

export const dynamic = "force-static";

const page = homeCopy["pt-BR"].pages.contact;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: {
    canonical: "/v2/contato",
    languages: getLanguageAlternates("/v2/contato"),
  },
};

export default function V2ContactPage() {
  return <ContactPage locale="pt-BR" />;
}
