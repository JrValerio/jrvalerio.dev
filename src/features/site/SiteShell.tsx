import Link from "next/link";
import type { ReactNode } from "react";
import CommandPaletteLauncher from "../../components/UI/CommandPaletteLauncher";
import { ThemeTokens } from "../../design-system";
import { fontVariables } from "../../design-system/fonts";
import { homeCopy } from "../../content/home";
import { getV2Messages, toLocalePath, type V2Locale } from "../../i18n/v2";
import SiteHeader from "./SiteHeader";

type Props = { locale: V2Locale; prefixed: boolean; children: ReactNode };

/**
 * One shell for every v2 page: header with five primary links, the page,
 * and a footer that carries the secondary pages. `jv-site` also bridges the
 * legacy `--jr-*` tokens to the design system (see globals.css).
 */
export default function SiteShell({ locale, prefixed, children }: Props) {
  const t = homeCopy[locale];
  const path = (p: string) => toLocalePath(p, locale, prefixed);
  const messages = getV2Messages(locale);

  const links = [
    { href: path("/v2"), label: t.nav.home },
    { href: path("/v2/projetos"), label: t.nav.projects },
    { href: path("/v2/sobre"), label: t.nav.about },
    { href: path("/v2/engineering"), label: t.nav.engineering },
    { href: path("/v2/contato"), label: t.nav.contact },
  ];

  const secondary = [
    { href: path("/v2/architecture"), label: t.footer.architecture },
    { href: path("/v2/metrics"), label: t.footer.metrics },
    { href: path("/v2/principles"), label: t.footer.principles },
    { href: path("/v2/archive"), label: t.footer.archive },
  ];

  return (
    <div className={`jv jv-site jv-page ${fontVariables} flex min-h-screen flex-col bg-[var(--jv-bg)] font-[family-name:var(--jv-font-body)] text-[var(--jv-fg)]`}>
      <ThemeTokens />
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--jv-cta-bg)] focus:px-4 focus:py-2 focus:text-[var(--jv-cta-fg)]"
      >
        {t.skip}
      </a>

      <SiteHeader
        locale={locale}
        homeHref={path("/v2")}
        links={links}
        contactHref={path("/v2/contato")}
        copy={{
          navLabel: t.nav.label,
          talk: t.nav.talk,
          openMenu: t.nav.openMenu,
          closeMenu: t.nav.closeMenu,
          search: t.nav.search,
          localeLabel: t.locale.label,
          themeLabel: t.theme.label,
          light: t.theme.light,
          dark: t.theme.dark,
        }}
      />

      <CommandPaletteLauncher locale={locale} prefixed={prefixed} messages={messages.commandPalette} />

      <main id="conteudo" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>

      <footer className="border-t border-[var(--jv-border)] py-10">
        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 text-sm text-[var(--jv-muted)] md:px-10">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <nav aria-label={t.footer.more}>
            <ul className="flex flex-wrap gap-x-6">
              {secondary.map((link) => (
                <li key={link.href}>
                  <Link className="inline-flex min-h-[44px] items-center hover:text-[var(--jv-fg)]" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  );
}
