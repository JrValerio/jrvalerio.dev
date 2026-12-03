import { heroStats, homeCopy, homeProjects } from "../../content/home";
import { toLocalePath, type V2Locale } from "../../i18n/v2";
import WorkCards from "../site/WorkCards";

type Props = { locale: V2Locale; prefixed: boolean };

const copy = {
  "pt-BR": {
    notice: "Disponível para novos projetos",
    h1: "Desenvolvedor full-stack para pôr seu produto no ar",
    lead: `Construo o produto web de ponta a ponta e o agente que testa, corrige e publica cada mudança. ${heroStats.productsLive} produtos em produção hoje.`,
    primary: "Ver os projetos",
    secondary: "Pedir um orçamento",
    floatLabel: "Agente DEV",
    floatWhen: "desde nov/2026",
    floatTitle: `${heroStats.agentPullRequests} PRs entregues e revisadas`,
    workH2: "Três produtos no ar.",
    workMuted: "Cada um com usuários reais e deploy acompanhado.",
    seeAll: "Ver os sete projetos",
    statementLabel: "Como eu trabalho",
    statementAlt: "Amaro ao lado de uma desenvolvedora num evento de comunidade, segurando um mascote de pelúcia",
    statement: ["Cada mudança passa por um diagnóstico, vira um lote aprovado e chega como PR testada.", "Nada vai para produção", "sem a minha aprovação, nem o que o Agente DEV escreve."],
  },
  "en-GB": {
    notice: "Available for new projects",
    h1: "Full-stack developer to get your product live",
    lead: `I build the web product end to end and the agent that tests, fixes and ships each change. ${heroStats.productsLive} products in production today.`,
    primary: "See the projects",
    secondary: "Ask for a quote",
    floatLabel: "Agente DEV",
    floatWhen: "since Nov 2026",
    floatTitle: `${heroStats.agentPullRequests} PRs shipped and reviewed`,
    workH2: "Three products live.",
    workMuted: "Each with real users and a monitored deploy.",
    seeAll: "See all seven projects",
    statementLabel: "How I work",
    statementAlt: "Amaro beside a developer at a community event, holding a plush mascot",
    statement: ["Every change starts with a diagnosis, becomes an approved batch and arrives as a tested PR.", "Nothing reaches production", "without my approval, not even what Agente DEV writes."],
  },
  es: {
    notice: "Disponible para nuevos proyectos",
    h1: "Desarrollador full-stack para lanzar tu producto",
    lead: `Construyo el producto web de punta a punta y el agente que prueba, corrige y publica cada cambio. ${heroStats.productsLive} productos en producción hoy.`,
    primary: "Ver los proyectos",
    secondary: "Pedir un presupuesto",
    floatLabel: "Agente DEV",
    floatWhen: "desde nov. 2026",
    floatTitle: `${heroStats.agentPullRequests} PRs entregadas y revisadas`,
    workH2: "Tres productos en línea.",
    workMuted: "Cada uno con usuarios reales y deploy acompañado.",
    seeAll: "Ver los siete proyectos",
    statementLabel: "Cómo trabajo",
    statementAlt: "Amaro junto a una desarrolladora en un evento de comunidad, con una mascota de peluche",
    statement: ["Cada cambio pasa por un diagnóstico, se vuelve un lote aprobado y llega como PR probada.", "Nada llega a producción", "sin mi aprobación, ni lo que escribe el Agente DEV."],
  },
} as const;

export default function HomePage({ locale, prefixed }: Props) {
  const t = homeCopy[locale];
  const c = copy[locale];
  const path = (p: string) => toLocalePath(p, locale, prefixed);
  const featured = homeProjects.filter((p) => p.featured);

  return (
    <>
      <section className="hero hero--split" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <p className="hero__kicker">
                <span className="dot" aria-hidden="true" />
                {c.notice}
              </p>
              <h1 id="hero-h">{c.h1}</h1>
              <p className="hero__lead">{c.lead}</p>
              <div className="btn-row">
                <a className="btn btn--primary" href={path("/v2/projetos")}>
                  {c.primary}
                  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                    <path className="m-arrow__stem" d="M1 6h8" />
                    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                  </svg>
                </a>
                <a className="btn btn--secondary" href={path("/v2/contato")}>{c.secondary}</a>
              </div>
            </div>
            <div className="hero__media span-6 start-7">
              <img
                src="/img/amaro-portrait.webp"
                alt={t.hero.portraitAlt}
                width={1200}
                height={1500}
                style={{ ["--ly-pos" as string]: "50% 30%" }}
                fetchPriority="high"
                data-source="client"
                data-subject="Amaro Júnior"
              />
              <div className="ly-float">
                <div className="ly-float__row">
                  <span className="ly-live">{c.floatLabel}</span>
                  <span>{c.floatWhen}</span>
                </div>
                <div className="ly-float__title">{c.floatTitle}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section statement" id="como-trabalho" data-moment="word-highlight" aria-label={c.statementLabel}>
        <div className="wrap grid grid--middle">
          <div className="span-7 stack-4">
            <p className="t-label">{c.statementLabel}</p>
            {/* The statement is the section's heading: word-highlight labels it, and a heading may carry a label (a <p> may not). */}
            <h2 className="mo-wh__text">
              {c.statement[0]} <strong>{c.statement[1]}</strong> {c.statement[2]}
            </h2>
          </div>
          <div className="frame frame--photo span-4 start-9 statement-photo">
            <img
              className="frame__img"
              src="/img/a/evento-gopher-1600.webp"
              srcSet="/img/a/evento-gopher-800.webp 800w, /img/a/evento-gopher-1600.webp 1600w"
              sizes="(min-width: 640px) 100vw, 200vw"
              width={1600}
              height={900}
              alt={c.statementAlt}
              loading="lazy"
              data-source="client"
              data-subject="Amaro Júnior"
            />
          </div>
        </div>
      </section>

      <section className="section" id="trabalho" aria-labelledby="trabalho-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="trabalho-h">
              {c.workH2} <span className="muted">{c.workMuted}</span>
            </h2>
          </div>
          <WorkCards locale={locale} prefixed={prefixed} projects={featured} />
          <p className="work-more">
            <a className="link" href={path("/v2/projetos")}>{c.seeAll}</a>
          </p>
        </div>
      </section>
    </>
  );
}
