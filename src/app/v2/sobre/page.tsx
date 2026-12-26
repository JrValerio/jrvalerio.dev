import { getV2Messages } from "../../../i18n/v2";
import type { Metadata } from "next";
import About from "../../../components/About";
import Stack from "../../../components/Stack";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: getV2Messages("pt-BR").about.title,
  description: getV2Messages("pt-BR").about.subtitle,
  alternates: {
    canonical: "/v2/sobre",
  },
};

export default function V2AboutPage() {
  return (
    <>
      <About locale="pt-BR" />
      <Stack locale="pt-BR" />
    </>
  );
}
