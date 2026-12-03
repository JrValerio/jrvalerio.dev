import type { ReactNode } from "react";
import CommandPaletteLauncher from "../../components/UI/CommandPaletteLauncher";
import { ThemeTokens } from "../../design-system";
import { contactLinks, homeCopy } from "../../content/home";
import { getV2Messages, toLocalePath, type V2Locale } from "../../i18n/v2";
import { KitClosing, KitCurrent, KitLocaleSwitch, SearchButton } from "./KitClient";

/**
 * Version A (taste-skill 2.5, kind: service).
 * deal: hero split · nav-split · close-type · footer-columns · rhythm surface-pairs · buttons block · mark arc
 * moments: photo-chapters on /sobre (Trajetória); the hero's float card on the home
 * palette: the client's own six colours through start.mjs brand; type: schibsted. Light only (dark pages are tech only).
 */
const BRAND = `:root {
  --p-bg: #f3ece3; --p-surface: #e6d9c8; --p-ink: #1a120e; --p-muted: #4a3a2e;
  --p-accent: #6b4a2e; --p-accent-ink: #f3ece3; --p-action: #6b4a2e; --p-action-ink: #f3ece3;
  --p-inv-bg: #1a120e; --p-inv-surface: #261e1a; --p-inv-ink: #f3ece3; --p-inv-muted: #989089;
  --p-inv-accent: #f3ece3; --p-inv-accent-ink: #1a120e; --p-inv-action: #f3ece3; --p-inv-action-ink: #1a120e;
  --font-display: var(--font-schibsted), "Schibsted Grotesk", system-ui, sans-serif;
  --font-text: var(--font-schibsted), "Schibsted Grotesk", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.042em;
  --ly-scale: 0.98;
}`;

const KIT_CSS = ["system.css", "ui/cards.css", "motion/motion.css", "layout/layout.css", "icons/icon.css"];

type Props = { locale: V2Locale; prefixed: boolean; children: ReactNode };

export default function SiteShell({ locale, prefixed, children }: Props) {
  const t = homeCopy[locale];
  const path = (p: string) => toLocalePath(p, locale, prefixed);
  const messages = getV2Messages(locale);

  const links = [
    { href: path("/v2/projetos"), label: t.nav.projects },
    { href: path("/v2/sobre"), label: t.nav.about },
    { href: path("/v2/engineering"), label: t.nav.engineering },
  ];

  return (
    <>
      {KIT_CSS.map((file) => (
        <link key={file} rel="stylesheet" href={`/assets/${file}`} precedence="kit" />
      ))}
      <link rel="stylesheet" href="/assets/moments/photo-chapters/moment.css" precedence="kit" />
      <link rel="stylesheet" href="/assets/moments/word-highlight/moment.css" precedence="kit" />
      <style dangerouslySetInnerHTML={{ __html: BRAND }} />
      <ThemeTokens />

      <header className="nav nav--split" lang={locale}>
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">{t.skip}</a>
          <a className="nav__logo" href={path("/v2")}>
            <span className="mark" data-mark="arc" aria-hidden="true" />
            Amaro Júnior
          </a>
          <nav className="nav__links" aria-label={t.nav.label}>
            {links.map((link) => (
              <div key={link.href} className="nav__item">
                <a className="nav__link" href={link.href}>
                  {link.label}
                </a>
              </div>
            ))}
          </nav>
          <div className="nav__actions">
            <SearchButton label={t.nav.search} />
            <KitLocaleSwitch locale={locale} label={t.locale.label} />
            <a className="btn btn--primary" href={path("/v2/contato")}>
              {t.nav.talk}
            </a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <KitCurrent />
      <CommandPaletteLauncher locale={locale} prefixed={prefixed} messages={messages.commandPalette} />

      {/* .jv + data-jv-theme on main: the legacy pages inside read the light design tokens through the bridge */}
      <main id="top" className="jv jv-site kit-a" data-jv-theme="light" lang={locale}>
        {children}
      </main>

      <footer className="footer closing" id="contato-rodape" aria-labelledby="close-h" lang={locale}>
        <div className="wrap">
          <KitClosing
            contactPath={path("/v2/contato")}
            general={{ title: t.home.ctaTitle, lead: t.home.ctaText, action: t.home.ctaButton }}
            onContact={{ title: t.contact.channels, lead: contactLinks.email, action: "Escrever um e-mail", href: `mailto:${contactLinks.email}` }}
          />
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href={path("/v2")}>
                  <span className="mark" data-mark="arc" aria-hidden="true" />
                  Amaro Júnior
                </a>
                <p className="t-small muted">{t.hero.role}. Atibaia, São Paulo.</p>
              </div>
              <nav className="span-4 start-6 stack-4" aria-label={t.footer.more}>
                <h4>{t.footer.more}</h4>
                <ul className="stack-2">
                  <li><a className="link" href={path("/v2/projetos")}>{t.nav.projects}</a></li>
                  <li><a className="link" href={path("/v2/sobre")}>{t.nav.about}</a></li>
                  <li><a className="link" href={path("/v2/engineering")}>{t.nav.engineering}</a></li>
                  <li><a className="link" href={path("/v2/architecture")}>{t.footer.architecture}</a></li>
                  <li><a className="link" href={path("/v2/metrics")}>{t.footer.metrics}</a></li>
                  <li><a className="link" href={path("/v2/principles")}>{t.footer.principles}</a></li>
                  <li><a className="link" href={path("/v2/archive")}>{t.footer.archive}</a></li>
                </ul>
              </nav>
              <div className="span-3 start-10 stack-4">
                <h4>{t.nav.contact}</h4>
                <ul className="stack-2">
                  <li><a className="link" href={`mailto:${contactLinks.email}`}>E-mail</a></li>
                  <li><a className="link" href={contactLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                  <li><a className="link" href={contactLinks.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <KitLocaleSwitch locale={locale} label={t.locale.label} />
              <span>
                © {new Date().getFullYear()} {t.footer.rights}
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* The kit's own modules, as starter.html loads them (system.js mounts the moments). */}
      <script type="module" src="/assets/system.js" async />
      <script type="module" src="/assets/motion/motion.js" async />
      <script type="module" src="/assets/layout/layout.js" async />
    </>
  );
}
