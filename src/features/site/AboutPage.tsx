import { homeCopy, liveProducts, tools } from "../../content/home";
import type { V2Locale } from "../../i18n/v2";
import { newTabLabel, toolIcon } from "./WorkCards";

type Props = { locale: V2Locale };

/** One photograph per chapter, none used elsewhere on the page (moments.md, photo-chapters). */
const chapterPhotos = [
  { file: "selfie-estudio", w: 960, h: 1280, pos: "50% 28%", alt: { "pt-BR": "Amaro de camiseta escura num estúdio com parede acolchoada", "en-GB": "Amaro in a dark T-shirt in a studio with a padded wall", es: "Amaro con camiseta oscura en un estudio de pared acolchada" } },
  { file: "mongodb-workshop", w: 1200, h: 1600, pos: "50% 30%", alt: { "pt-BR": "Amaro de óculos e crachá num workshop do MongoDB.local", "en-GB": "Amaro with glasses and a badge at a MongoDB.local workshop", es: "Amaro con gafas y credencial en un taller de MongoDB.local" } },
  { file: "meetup", w: 1600, h: 900, pos: "50% 55%", alt: { "pt-BR": "Plateia cheia num encontro de desenvolvedores", "en-GB": "A full room at a developer meetup", es: "Sala llena en un encuentro de desarrolladores" } },
  { file: "google-cloud", w: 900, h: 1600, pos: "50% 32%", alt: { "pt-BR": "Amaro diante do logotipo do Google Cloud num evento", "en-GB": "Amaro in front of the Google Cloud logo at an event", es: "Amaro frente al logotipo de Google Cloud en un evento" } },
  { file: "paulista-mirante", w: 1200, h: 1600, pos: "50% 52%", alt: { "pt-BR": "Amaro de moletom vinho no mirante da Avenida Paulista", "en-GB": "Amaro in a burgundy hoodie at a lookout over Avenida Paulista", es: "Amaro con sudadera granate en un mirador de la Avenida Paulista" } },
] as const;

const copy = {
  "pt-BR": { journeyLead: "Do primeiro código ao agente que entrega PRs: cinco passos, um de cada vez.", products: "Produtos no ar.", productsMuted: "Abra e use.", toolsLabel: "Ferramentas do dia a dia" },
  "en-GB": { journeyLead: "From the first line of code to the agent that ships PRs: five steps, one at a time.", products: "Products live.", productsMuted: "Open them and use them.", toolsLabel: "Everyday tools" },
  es: { journeyLead: "Del primer código al agente que entrega PRs: cinco pasos, uno a la vez.", products: "Productos en línea.", productsMuted: "Ábrelos y úsalos.", toolsLabel: "Herramientas del día a día" },
} as const;

const srcSet = (file: string) => `/img/a/${file}-800.webp 800w, /img/a/${file}-1600.webp 1600w`;

export default function AboutPage({ locale }: Props) {
  const t = homeCopy[locale];
  const c = copy[locale];
  const newTab = newTabLabel(locale);

  return (
    <>
      <section className="section" id="sobre" aria-labelledby="sobre-h" data-enter>
        <div className="wrap grid grid--middle">
          <div className="span-6 stack-6">
            <div className="section-head">
              <p className="t-label">{t.about.eyebrow}</p>
              <h1 id="sobre-h">{t.about.title}</h1>
            </div>
            {t.about.body.map((paragraph) => (
              <p key={paragraph} className="about-body">{paragraph}</p>
            ))}
          </div>
          <div className="frame frame--photo span-5 start-8 about-photo">
            <img
              className="frame__img"
              src="/img/a/escada-1600.webp"
              srcSet={srcSet("escada")}
              sizes="(min-width: 1024px) 40vw, 100vw"
              width={1200}
              height={1600}
              alt={locale === "pt-BR" ? "Amaro de moletom vinho sentado numa escada de madeira iluminada" : locale === "es" ? "Amaro con sudadera granate sentado en una escalera de madera iluminada" : "Amaro in a burgundy hoodie sitting on a lit wooden staircase"}
              data-source="client"
              data-subject="Amaro Júnior"
            />
          </div>
        </div>
      </section>

      <section className="section" id="trajetoria" data-moment="photo-chapters" aria-labelledby="trajetoria-h">
        <div className="wrap mo-ph">
          <div className="mo-ph__head">
            <h2 id="trajetoria-h">{t.journey.title}</h2>
            <p>{c.journeyLead}</p>
          </div>
          <ol className="mo-ph__list">
            {t.journey.items.map((item, i) => {
              const photo = chapterPhotos[i % chapterPhotos.length];
              return (
                <li key={`${item.year}-${item.title}`} className="mo-ph__ch">
                  <figure className="mo-ph__pic">
                    <img src={`/img/a/${photo.file}-1600.webp`} srcSet={srcSet(photo.file)} sizes="100vw" alt={photo.alt[locale]} width={photo.w} height={photo.h} loading="lazy" style={{ objectPosition: photo.pos }} />
                  </figure>
                  <h3>
                    {item.year}: {item.title}
                  </h3>
                  <p>{item.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="section" id="processo" aria-labelledby="processo-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="processo-h">{t.about.processTitle}</h2>
          </div>
          <ol className="rows process-rows">
            {t.about.process.map((step, i) => (
              <li key={step.title}>
                <span className="rows__name">
                  <span className="process-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  {step.title}
                  <small>{step.text}</small>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="no-ar" aria-labelledby="no-ar-h">
        <div className="wrap grid grid--top">
          <div className="span-6 stack-6">
            <div className="section-head">
              <h2 id="no-ar-h">
                {c.products} <span className="muted">{c.productsMuted}</span>
              </h2>
            </div>
            <ul className="rows">
              {liveProducts.map((product) => (
                <li key={product.name}>
                  <a className="rows__name live-link" href={product.href} target="_blank" rel="noopener noreferrer">
                    {product.name}
                    <span className="sr-only"> ({newTab})</span>
                  </a>
                  <span className="rows__value" aria-hidden="true">↗</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="span-5 start-8 stack-6">
            <p className="t-label">{c.toolsLabel}</p>
            <ul className="tool-list">
              {tools.map((tool) => {
                const icon = toolIcon(tool);
                return (
                  <li key={tool}>
                    {icon && (
                      <span className="ic-tile ic-tile--40" aria-hidden="true">
                        <img className={`ic${tool === "GitHub" ? " ic-ink" : ""}`} src={icon} alt="" width={24} height={24} />
                      </span>
                    )}
                    {tool}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
