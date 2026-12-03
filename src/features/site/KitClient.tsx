"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { LOCALE_COOKIE_NAME, V2_LOCALES, type V2Locale } from "../../i18n/routing";
import { localizePathname, stripLocalePrefix } from "../../i18n/v2";

/** True when `href` is the current page or a page below it (home matches only itself). */
export function isCurrent(pathname: string, href: string): boolean {
  const current = stripLocalePrefix(pathname).replace(/\/$/, "") || "/";
  const target = stripLocalePrefix(href).replace(/\/$/, "") || "/";
  if (target === "/v2") return current === "/v2";
  return current === target || current.startsWith(`${target}/`);
}

/**
 * Marks the current page's word in the kit nav. The kit's system.js owns the nav's DOM
 * (sheet, toggle), so this sets the attribute instead of re-rendering the links.
 */
export function KitCurrent() {
  const pathname = usePathname() ?? "/v2";
  useEffect(() => {
    document.querySelectorAll<HTMLAnchorElement>(".nav .nav__link, .nav .nav__actions .btn").forEach((link) => {
      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("/") && isCurrent(pathname, href)) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }, [pathname]);
  return null;
}

export function SearchButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="nav__link"
      onClick={() => window.dispatchEvent(new CustomEvent("jr:open-command-palette"))}
    >
      {label}
    </button>
  );
}

const LABELS: Record<V2Locale, string> = { "pt-BR": "PT-BR", "en-GB": "EN-GB", es: "ES" };

export function KitLocaleSwitch({ locale, label }: { locale: V2Locale; label: string }) {
  const router = useRouter();
  const pathname = usePathname() ?? "/v2";
  return (
    <div role="group" aria-label={label} className="kit-locale">
      {V2_LOCALES.map((value) => (
        <button
          key={value}
          type="button"
          className="nav__link"
          aria-pressed={value === locale}
          onClick={() => {
            if (value === locale) return;
            document.cookie = `${LOCALE_COOKIE_NAME}=${value}; path=/; max-age=31536000; samesite=lax`;
            router.push(localizePathname(pathname, value));
          }}
        >
          {LABELS[value]}
        </button>
      ))}
    </div>
  );
}

type CloseCopy = { title: string; lead: string; action: string };

/** The dealt close (close-type): the main action set large; on the contact page it offers e-mail instead. */
export function KitClosing({
  contactPath,
  general,
  onContact,
}: {
  contactPath: string;
  general: CloseCopy;
  onContact: CloseCopy & { href: string };
}) {
  const pathname = usePathname() ?? "/v2";
  const contact = isCurrent(pathname, contactPath);
  const copy = contact ? onContact : general;
  const href = contact ? onContact.href : contactPath;
  return (
    <div className="closing__cta close--type">
      <div className="section-head">
        <h2 id="close-h">{copy.title}</h2>
        <p className="t-lead">{copy.lead}</p>
      </div>
      <a className="btn btn--primary" href={href}>
        {copy.action}
        <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
          <path className="m-arrow__stem" d="M1 6h8" />
          <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
        </svg>
      </a>
    </div>
  );
}
