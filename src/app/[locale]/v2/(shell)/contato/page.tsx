import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContactPage from "../../../../../features/site/ContactPage";
import { homeCopy } from "../../../../../content/home";
import {
  getLanguageAlternates,
  getLocaleFromSegment,
  type V2LocaleSegment,
} from "../../../../../i18n/v2";

export const dynamic = "force-static";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: segment } = await params;
  const locale = getLocaleFromSegment(segment as V2LocaleSegment);
  if (!locale) return {};

  const page = homeCopy[locale].pages.contact;
  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: `/${segment}/v2/contato`,
      languages: getLanguageAlternates("/v2/contato"),
    },
  };
}

export default async function LocalizedContactPage({ params }: Props) {
  const { locale: segment } = await params;
  const locale = getLocaleFromSegment(segment as V2LocaleSegment);
  if (!locale) notFound();

  return <ContactPage locale={locale} />;
}
