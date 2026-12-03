"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { stripLocalePrefix, type V2Locale } from "../../i18n/v2";
import LocaleSwitch from "../home/LocaleSwitch";
import ThemeSwitch from "../home/ThemeSwitch";

export type SiteNavLink = { href: string; label: string };

type Props = {
  locale: V2Locale;
  homeHref: string;
  links: SiteNavLink[];
  contactHref: string;
  copy: {
    navLabel: string;
    talk: string;
    openMenu: string;
    closeMenu: string;
    search: string;
    localeLabel: string;
    themeLabel: string;
    light: string;
    dark: string;
  };
};

/** True when `href` is the current page or a section below it (home only matches itself). */
export function isCurrent(pathname: string, href: string): boolean {
  const current = stripLocalePrefix(pathname).replace(/\/$/, "") || "/";
  const target = stripLocalePrefix(href).replace(/\/$/, "") || "/";
  if (target === "/v2") return current === "/v2";
  return current === target || current.startsWith(`${target}/`);
}

function openSearch() {
  window.dispatchEvent(new CustomEvent("jr:open-command-palette"));
}

const linkBase =
  "inline-flex min-h-[44px] items-center rounded-md px-1 text-sm font-bold transition-colors hover:text-[var(--jv-accent)] focus-visible:outline-2 focus-visible:outline-[var(--jv-accent)] aria-[current=page]:text-[var(--jv-fg)] aria-[current=page]:underline aria-[current=page]:decoration-[var(--jv-accent)] aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8";

const iconButton =
  "inline-flex size-11 items-center justify-center rounded-full border border-[var(--jv-border)] text-[var(--jv-fg)] hover:border-[var(--jv-accent)] focus-visible:outline-2 focus-visible:outline-[var(--jv-accent)]";

export default function SiteHeader({ locale, homeHref, links, contactHref, copy }: Props) {
  const pathname = usePathname() ?? "/v2";
  const [open, setOpen] = useState(false);
  const panelId = useId();

  // Close the mobile panel whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const navList = (className: string, itemClass: string) => (
    <ul className={className}>
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
            className={`${linkBase} ${itemClass}`}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--jv-border)] bg-[var(--jv-bg)]/95 backdrop-blur">
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1280px] items-center justify-between gap-6 px-5 md:px-10">
        <Link
          href={homeHref}
          className="inline-flex min-h-[44px] min-w-[44px] items-center font-[family-name:var(--jv-font-display)] text-2xl font-bold tracking-[-0.04em] leading-none text-[var(--jv-fg)] focus-visible:outline-2 focus-visible:outline-[var(--jv-accent)]"
        >
          JR<span className="text-[var(--jv-accent)]">.</span>
          <span className="sr-only"> Amaro Júnior</span>
        </Link>

        <nav aria-label={copy.navLabel} className="hidden lg:block">
          {navList("flex items-center gap-6 text-[var(--jv-muted)]", "")}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button type="button" onClick={openSearch} className={iconButton} aria-label={copy.search}>
            <SearchIcon />
          </button>
          <LocaleSwitch locale={locale} label={copy.localeLabel} />
          <ThemeSwitch label={copy.themeLabel} light={copy.light} dark={copy.dark} />
          <Link href={contactHref} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--jv-border)] px-5 text-[15px] font-extrabold text-[var(--jv-fg)] hover:border-[var(--jv-accent)] focus-visible:outline-2 focus-visible:outline-[var(--jv-accent)]">
            {copy.talk} <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button type="button" onClick={openSearch} className={iconButton} aria-label={copy.search}>
            <SearchIcon />
          </button>
          <button
            type="button"
            className={iconButton}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? copy.closeMenu : copy.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div id={panelId} hidden={!open} className="border-t border-[var(--jv-border)] lg:hidden">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-6 px-5 py-6 md:px-10">
          <nav aria-label={copy.navLabel}>
            {navList(
              "flex flex-col divide-y divide-[var(--jv-border)] text-[var(--jv-muted)]",
              "w-full py-2 font-[family-name:var(--jv-font-display)] text-2xl font-semibold tracking-[-0.02em]",
            )}
          </nav>
          {/* Rendered only while open: the desktop copies would otherwise share the radio group name. */}
          {open && (
            <div className="flex flex-wrap items-center gap-3">
              <LocaleSwitch locale={locale} label={copy.localeLabel} />
              <ThemeSwitch label={copy.themeLabel} light={copy.light} dark={copy.dark} />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}
