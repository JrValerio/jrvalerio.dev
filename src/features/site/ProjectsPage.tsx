import { homeCopy } from "../../content/home";
import { getV2Messages, toLocalePath, type V2Locale } from "../../i18n/v2";
import WorkCards, { orderedProjects } from "./WorkCards";

type Props = { locale: V2Locale; prefixed: boolean };

const copy = {
  "pt-BR": {
    h1: "Projetos no ar e agentes em uso",
    lead: "Sete trabalhos: quatro produtos que pessoas usam e três agentes que trabalham comigo todos os dias.",
    products: "Produtos.",
    productsMuted: "Web, mobile e o próprio portfólio.",
    agents: "Agentes.",
    agentsMuted: "Automação que opera repositórios, som e transmissão.",
  },
  "en-GB": {
    h1: "Live projects and agents in use",
    lead: "Seven pieces of work: four products people use and three agents that work with me every day.",
    products: "Products.",
    productsMuted: "Web, mobile and this portfolio.",
    agents: "Agents.",
    agentsMuted: "Automation that runs repositories, sound and live streams.",
  },
  es: {
    h1: "Proyectos en línea y agentes en uso",
    lead: "Siete trabajos: cuatro productos que la gente usa y tres agentes que trabajan conmigo todos los días.",
    products: "Productos.",
    productsMuted: "Web, mobile y este portafolio.",
    agents: "Agentes.",
    agentsMuted: "Automatización que opera repositorios, sonido y transmisiones.",
  },
} as const;

/** No tabs on a service page (taste-skill sections.md): the two kinds are two sections. */
export default function ProjectsPage({ locale, prefixed }: Props) {
  const c = copy[locale];
  const t = homeCopy[locale];
  const messages = getV2Messages(locale);
  const products = orderedProjects.filter((p) => p.kind === "produto");
  const agents = orderedProjects.filter((p) => p.kind === "agente");

  return (
    <>
      <section className="section" id="projetos" aria-labelledby="projetos-h" data-enter>
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">{t.projects.eyebrow}</p>
            <h1 id="projetos-h">{c.h1}</h1>
            <p className="t-lead">{c.lead}</p>
          </div>
          <h2 className="work-group">
            {c.products} <span className="muted">{c.productsMuted}</span>
          </h2>
          <WorkCards locale={locale} prefixed={prefixed} projects={products} />
        </div>
      </section>
      <section className="section" id="agentes" aria-labelledby="agentes-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="agentes-h">
              {c.agents} <span className="muted">{c.agentsMuted}</span>
            </h2>
          </div>
          <WorkCards locale={locale} prefixed={prefixed} projects={agents} />
          <p className="work-more">
            {messages.work.archiveLead}{" "}
            <a className="link" href={toLocalePath("/v2/archive", locale, prefixed)}>
              {messages.work.archiveLink}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
