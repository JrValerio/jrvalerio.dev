import { getV2Messages } from "../../../i18n/v2";
import type { Metadata } from "next";
import Contact from "../../../components/Contact";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: getV2Messages("pt-BR").contact.title,
  description: getV2Messages("pt-BR").contact.subtitle,
  alternates: {
    canonical: "/v2/contato",
  },
};

export default function V2ContactPage() {
  return <Contact locale="pt-BR" />;
}
