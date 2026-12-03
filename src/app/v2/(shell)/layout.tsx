import type { ReactNode } from "react";
import SiteShell from "../../../features/site/SiteShell";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <SiteShell locale="pt-BR" prefixed={false}>
      {children}
    </SiteShell>
  );
}
