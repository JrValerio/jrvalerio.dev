import { SectionTitle } from "../../design-system";
import { homeCopy, liveProducts, tools } from "../../content/home";
import type { V2Locale } from "../../i18n/v2";
import { newTabLabel } from "./ProjectGrid";

type Props = { locale: V2Locale };

const container = "mx-auto w-full max-w-[1280px] px-5 md:px-10";
const block = "border-t border-[var(--jv-border)] py-14 md:py-20";

/** Bio, delivery process, journey, live products and tools: everything that used to sit below the fold of the one-page home. */
export default function AboutPage({ locale }: Props) {
  const t = homeCopy[locale];
  const newTab = newTabLabel(locale);

  return (
    <>
      <section aria-labelledby="sobre-title" className={`${container} grid gap-14 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]`}>
        <div className="flex flex-col gap-6">
          <SectionTitle as="h1" id="sobre-title" eyebrow={t.about.eyebrow}>{t.about.title}</SectionTitle>
          {t.about.body.map((paragraph) => (
            <p key={paragraph} className="max-w-xl text-lg leading-relaxed text-[var(--jv-muted)]">{paragraph}</p>
          ))}
        </div>
        <div id="processo" className="flex scroll-mt-24 flex-col gap-6">
          <h2 className="font-[family-name:var(--jv-font-display)] text-3xl uppercase">{t.about.processTitle}</h2>
          <ol className="flex flex-col">
            {t.about.process.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-[var(--jv-border)] py-5 last:border-b">
                <span aria-hidden="true" className="font-[family-name:var(--jv-font-display)] text-3xl leading-none text-[var(--jv-accent)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-bold text-[var(--jv-fg)]">{step.title}</p>
                  <p className="leading-relaxed text-[var(--jv-muted)]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="trajetoria" aria-labelledby="trajetoria-title" className={block}>
        <div className={`${container} grid gap-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]`}>
          <div className="flex flex-col gap-8">
            <SectionTitle id="trajetoria-title" eyebrow={t.journey.eyebrow}>{t.journey.title}</SectionTitle>
            <ol className="flex flex-col">
              {t.journey.items.map((item) => (
                <li key={`${item.year}-${item.title}`} className="grid gap-2 border-t border-[var(--jv-border)] py-5 last:border-b md:grid-cols-[8rem_1fr] md:gap-6">
                  <span className="font-[family-name:var(--jv-font-mono)] text-sm text-[var(--jv-accent)]">{item.year}</span>
                  <div className="flex flex-col gap-1">
                    <p className="font-bold">{item.title}</p>
                    <p className="leading-relaxed text-[var(--jv-muted)]">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="jv flex flex-col gap-6 rounded-lg bg-[var(--jv-raised)] p-8 text-[var(--jv-fg)] lg:self-start" data-jv-theme="dark">
            <h2 className="font-[family-name:var(--jv-font-display)] text-3xl uppercase">{t.journey.liveTitle}</h2>
            <ul className="flex flex-col">
              {liveProducts.map((product) => (
                <li key={product.name} className="border-t border-[var(--jv-border)] first:border-t-0">
                  <a href={product.href} target="_blank" rel="noopener noreferrer" className="flex min-h-[52px] items-center justify-between gap-4 font-bold hover:underline">
                    {product.name}
                    <span aria-hidden="true">↗</span>
                    <span className="sr-only"> ({newTab})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="ferramentas-title" className={block}>
        <div className={`${container} flex flex-col gap-6 md:flex-row md:items-center md:gap-12`}>
          <div className="shrink-0">
            <p className="font-[family-name:var(--jv-font-mono)] text-xs tracking-[0.18em] text-[var(--jv-muted)] uppercase">{t.tools.eyebrow}</p>
            <h2 id="ferramentas-title" className="font-[family-name:var(--jv-font-display)] text-2xl uppercase">{t.tools.title}</h2>
          </div>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 font-[family-name:var(--jv-font-display)] text-2xl text-[var(--jv-muted)] uppercase">
            {tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
