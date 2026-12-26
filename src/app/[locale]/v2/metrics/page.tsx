import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MetricsContent from "../../../../features/v2/metrics-content";
import { getLocaleFromSegment, getV2Messages, type V2LocaleSegment } from "../../../../i18n/v2";

export const dynamic = "force-static";

type LocalizedMetricsPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: LocalizedMetricsPageProps): Promise<Metadata> {
  const { locale: segment } = await params;
  const locale = getLocaleFromSegment(segment as V2LocaleSegment);
  if (!locale) return {};

  return {
    title: getV2Messages(locale).metrics.title,
    description: getV2Messages(locale).metrics.subtitle,
    alternates: {
      canonical: `/${segment}/v2/metrics`,
    },
  };
}

export default async function LocalizedMetricsPage({
  params,
}: LocalizedMetricsPageProps) {
  const { locale: segment } = await params;
  const locale = getLocaleFromSegment(segment as V2LocaleSegment);
  if (!locale) notFound();

  return <MetricsContent locale={locale} prefixed />;
}
