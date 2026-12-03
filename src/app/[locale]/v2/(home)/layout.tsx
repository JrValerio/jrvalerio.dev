import type { ReactNode } from "react";
import SiteShell from "../../../../features/site/SiteShell";
import { getLocaleFromSegment, type V2LocaleSegment } from "../../../../i18n/v2";

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export default async function LocalizedSiteLayout({ children, params }: Props) {
  const { locale: segment } = await params;
  const locale = getLocaleFromSegment(segment as V2LocaleSegment) ?? "pt-BR";

  return (
    <SiteShell locale={locale} prefixed>
      {children}
    </SiteShell>
  );
}
