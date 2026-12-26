import { getV2Messages } from "../../../i18n/v2";
import type { Metadata } from "next";
import PrinciplesContent from "../../../features/v2/principles-content";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: getV2Messages("pt-BR").principles.title,
  description:
    "Principios de engenharia usados para projetar sistemas, manter qualidade e orientar evolucao de produto.",
  alternates: {
    canonical: "/v2/principles",
  },
};

export default function V2PrinciplesPage() {
  return <PrinciplesContent locale="pt-BR" prefixed={false} />;
}

