import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EngineeringContent from "../../../../features/v2/engineering-content";
import { getLocaleFromSegment, getV2Messages, type V2LocaleSegment } from "../../../../i18n/v2";

export const dynamic = "force-static";

type LocalizedEngineeringPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: LocalizedEngineeringPageProps): Promise<Metadata> {
  const { locale: segment } = await params;
  const locale = getLocaleFromSegment(segment as V2LocaleSegment);
  if (!locale) return {};

  return {
    title: getV2Messages(locale).engineering.title,
    description: getV2Messages(locale).engineering.subtitle,
    alternates: {
      canonical: `/${segment}/v2/engineering`,
    },
  };
}

export default async function LocalizedEngineeringPage({
  params,
}: LocalizedEngineeringPageProps) {
  const { locale: segment } = await params;
  const locale = getLocaleFromSegment(segment as V2LocaleSegment);
  if (!locale) notFound();

  return <EngineeringContent locale={locale} prefixed />;
}
