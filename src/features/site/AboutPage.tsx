import { SectionTitle } from "../../design-system";
import { homeCopy, liveProducts, tools } from "../../content/home";
import type { V2Locale } from "../../i18n/v2";
import { toolIcon } from "../../design-system/components/toolIcons";
import { newTabLabel } from "./ProjectGrid";

const portraitAlt = {
  "pt-BR": "Amaro de moletom vinho sentado numa escada de madeira iluminada",
  "en-GB": "Amaro in a burgundy hoodie sitting on a lit wooden staircase",
  es: "Amaro con sudadera granate sentado en una escalera de madera iluminada",
} as const;

const workshopAlt = {
  "pt-BR": "Amaro de óculos e crachá num workshop do MongoDB.local",
  "en-GB": "Amaro with glasses and a badge at a MongoDB.local workshop",
  es: "Amaro con gafas y credencial en un taller de MongoDB.local",
} as const;

type Props = { locale: V2Locale };

const container = "mx-auto w-full max-w-[1280px] px-5 md:px-10";
const block = "border-t border-[var(--jv-border)] py-14 md:py-20";

/** Bio, delivery process, journey, live products and tools: everything that used to sit below the fold of the one-page home. */
export default function AboutPage({ locale }: Props) {
  const t = homeCopy[locale];
  const newTab = newTabLabel(locale);

  return (
    <>
      <section aria-labelledby="sobre-title" className={`${container} grid items-start gap-10 py-14 md:py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]`}>
        <div className="flex flex-col gap-6">
          <SectionTitle as="h1" id="sobre-title" eyebrow={t.about.eyebrow}>{t.about.title}</SectionTitle>
          {t.about.body.map((paragraph) => (
            <p key={paragraph} className="max-w-xl text-lg leading-relaxed text-[var(--jv-muted)]">{paragraph}</p>
          ))}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized srcset, below the fold on phones */}
        <img
          src="/img/b/escada-1600.webp"
          srcSet="/img/b/escada-800.webp 800w, /img/b/escada-1600.webp 1600w"
          sizes="(min-width: 1024px) 36vw, 100vw"
          width={1200}
          height={1600}
          alt={portraitAlt[locale]}
          className="aspect-[4/5] w-full border border-[var(--jv-border)] object-cover object-[50%_35%]"
        />
      </section>

      <section aria-labelledby="processo-title" className={`${container} grid gap-14 border-t border-[var(--jv-border)] py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized srcset */}
        <img
          src="/img/b/mongodb-workshop-1600.webp"
          srcSet="/img/b/mongodb-workshop-800.webp 800w, /img/b/mongodb-workshop-1600.webp 1600w"
          sizes="(min-width: 1024px) 40vw, 100vw"
          width={1200}
          height={1600}
          loading="lazy"
          alt={workshopAlt[locale]}
          className="hidden aspect-[4/5] w-full border border-[var(--jv-border)] object-cover lg:block"
        />
        <div id="processo" className="flex scroll-mt-24 flex-col gap-6">
          <h2 id="processo-title" className="font-[family-name:var(--jv-font-display)] text-3xl font-semibold tracking-[-0.03em]">{t.about.processTitle}</h2>
          <ol className="flex flex-col">
            {t.about.process.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-[var(--jv-border)] py-5 last:border-b">
                <span aria-hidden="true" className="font-[family-name:var(--jv-font-mono)] text-sm leading-6 text-[var(--jv-accent)]">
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
          <div className="jv flex flex-col gap-6 bg-[var(--jv-raised)] p-8 text-[var(--jv-fg)] lg:self-start" data-jv-theme="dark">
            <h2 className="font-[family-name:var(--jv-font-display)] text-2xl font-semibold tracking-[-0.02em]">{t.journey.liveTitle}</h2>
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
            <h2 id="ferramentas-title" className="font-[family-name:var(--jv-font-display)] text-2xl font-semibold tracking-[-0.02em]">{t.tools.title}</h2>
          </div>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3 lg:grid-cols-4">
            {tools.map((tool) => {
              const icon = toolIcon(tool);
              return (
                <li key={tool} className="inline-flex items-center gap-3 text-[var(--jv-fg)]">
                  {icon && (
                    <span aria-hidden="true" className="inline-flex size-9 items-center justify-center bg-white/90 ring-1 ring-[var(--jv-border)]">
                      {/* eslint-disable-next-line @next/next/no-img-element -- 20px SVG marks */}
                      <img src={icon} alt="" width={20} height={20} className="size-5" />
                    </span>
                  )}
                  {tool}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
