import type { V2Locale } from "../i18n/v2";

type Status = "development" | "demo" | "published" | "private";
type Copy = { category: string; summary: string; stage: string };
type ShowcaseProject = { slug: string; title: string; stack: string[]; status: Status; url?: string; repo?: string; copy: Record<V2Locale, Copy> };
const text = (category: string, summary: string, stage: string): Copy => ({category, summary, stage});

const entries: ShowcaseProject[] = [
  { slug: "sessao-aberta", title: "Sessão Aberta", status: "demo", stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"], url: "https://jrvalerio.github.io/sessao-aberta/", repo: "https://github.com/JrValerio/sessao-aberta", copy: {
    "pt-BR": text("Streaming", "Demonstração de catálogo audiovisual com busca, filtros, páginas de títulos, lista pessoal e retomada de vídeo no navegador.", "Demonstração pública; sem autenticação, cobrança ou servidor de dados."),
    "en-GB": text("Streaming", "Audiovisual catalogue demo with search, filters, title pages, a personal list and browser-based video resume.", "Public demo; no authentication, billing or data server."),
    es: text("Streaming", "Demostración de catálogo audiovisual con búsqueda, filtros, fichas de títulos, lista personal y reanudación de vídeo en el navegador.", "Demostración pública; sin autenticación, cobros ni servidor de datos.")
  }},
  { slug: "admadureira-atibaia", title: "AD Madureira Atibaia", status: "published", stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vitest"], url: "https://www.admadureiraatibaia.com.br", repo: "https://github.com/JrValerio/admadureira-atibaia", copy: {
    "pt-BR": text("Web institucional", "Site responsivo com programação, eventos, estudo bíblico, conteúdo editorial e integração de vídeos do YouTube.", "Site público em produção."),
    "en-GB": text("Institutional website", "Responsive website with schedules, events, Bible study, editorial content and YouTube video integration.", "Public production website."),
    es: text("Web institucional", "Sitio adaptable con programación, eventos, estudio bíblico, contenido editorial e integración de vídeos de YouTube.", "Sitio público en producción.")
  }},
  { slug: "zion", title: "Zion", status: "private", stack: ["Python", "IA conversacional", "Windows"], copy: {
    "pt-BR": text("IA e automação", "Assistente pessoal de voz com interface visual, pesquisa e fluxos de automação sob controle do usuário.", "Protótipo privado em evolução; validação física em andamento."),
    "en-GB": text("AI and automation", "Personal voice assistant with a visual interface, research and user-controlled automation workflows.", "Private prototype in development; physical validation ongoing."),
    es: text("IA y automatización", "Asistente personal de voz con interfaz visual, búsqueda y flujos de automatización bajo control del usuario.", "Prototipo privado en desarrollo; validación física en curso.")
  }},
  { slug: "agente-obs", title: "Agente OBS", status: "private", stack: ["Python", "OBS Studio", "WebSocket"], copy: {
    "pt-BR": text("Automação audiovisual", "Painel de operação de transmissões com sequência de abertura, controle manual de cenas e acompanhamento de vídeo e áudio.", "Projeto privado; novas integrações em homologação."),
    "en-GB": text("Broadcast automation", "Live production dashboard with opening sequence, manual scene control and video and audio monitoring.", "Private project; new integrations under validation."),
    es: text("Automatización audiovisual", "Panel de producción en directo con secuencia de apertura, control manual de escenas y seguimiento de vídeo y audio.", "Proyecto privado; nuevas integraciones en validación.")
  }},
  { slug: "agente-dev", title: "Agente DEV / Time DEV", status: "private", stack: ["Python", "Git", "GitHub", "CI"], copy: {
    "pt-BR": text("Engenharia de software", "Experimento de coordenação de agentes especializados para análise, planejamento, revisão de código e verificações de qualidade.", "Projeto privado em desenvolvimento; orquestração autônoma em validação."),
    "en-GB": text("Software engineering", "Experiment coordinating specialist agents for analysis, planning, code review and quality checks.", "Private project in development; autonomous orchestration under validation."),
    es: text("Ingeniería de software", "Experimento de coordinación de agentes especializados para análisis, planificación, revisión de código y controles de calidad.", "Proyecto privado en desarrollo; orquestación autónoma en validación.")
  }},
  { slug: "agente-live", title: "Agente Live", status: "private", stack: ["Python", "OBS Studio", "vMix"], copy: {
    "pt-BR": text("Produto audiovisual", "Proposta de ferramenta local para equipes de mídia prepararem transmissões, validarem equipamentos e manterem intervenção manual.", "Protótipo privado; piloto e instalador ainda em validação."),
    "en-GB": text("Broadcast product", "Local tool concept for media teams to prepare broadcasts, validate equipment and retain manual intervention.", "Private prototype; pilot and installer still under validation."),
    es: text("Producto audiovisual", "Propuesta de herramienta local para equipos de medios que preparan emisiones, validan equipos y conservan intervención manual.", "Prototipo privado; piloto e instalador aún en validación.")
  }},
  { slug: "ui24r", title: "Agente Ui24R", status: "private", stack: ["Node.js", "TypeScript", "MCP", "WebSocket"], copy: {
    "pt-BR": text("Integração de áudio", "Servidor de integração para uma mesa digital, com modos de leitura e simulação e mecanismos de proteção para operação ao vivo.", "Projeto privado; operação real sujeita a ensaio."),
    "en-GB": text("Audio integration", "Integration server for a digital mixer, with read and simulation modes and safeguards for live operation.", "Private project; real operation subject to rehearsal."),
    es: text("Integración de audio", "Servidor de integración para una mesa digital, con modos de lectura y simulación y protecciones para operación en directo.", "Proyecto privado; operación real sujeta a ensayo.")
  }},
  { slug: "fio-e-forma", title: "Fio & Forma", status: "demo", stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"], url: "https://jrvalerio.github.io/fio-e-forma/", repo: "https://github.com/JrValerio/fio-e-forma", copy: {
    "pt-BR": text("Interface e design", "Página demonstrativa para um estúdio de cabelo fictício, com composição visual responsiva e apresentação de serviços.", "Demonstração pública; não representa um cliente real."),
    "en-GB": text("UI and design", "Demo landing page for a fictional hair studio, with responsive visual composition and service presentation.", "Public demo; not a real client."),
    es: text("Interfaz y diseño", "Página de demostración para un estudio de cabello ficticio, con composición visual adaptable y presentación de servicios.", "Demostración pública; no representa a un cliente real.")
  }},
];

export const getShowcaseProjects = (locale: V2Locale) => entries.map(({copy, ...entry}) => ({...entry, ...copy[locale]}));
