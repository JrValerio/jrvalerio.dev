import {
  DEFAULT_V2_LOCALE,
  LOCALE_COOKIE_NAME,
  V2_LOCALE_SEGMENTS,
  getLanguageAlternates,
  getLocaleFromSegment,
  getSegmentFromLocale,
  isLocaleSegment,
  resolveLocale,
  resolveLocaleFromAcceptLanguage,
  type V2Locale,
  type V2LocaleSegment,
} from "./routing";

export {
  DEFAULT_V2_LOCALE,
  LOCALE_COOKIE_NAME,
  V2_LOCALE_SEGMENTS,
  getLanguageAlternates,
  getLocaleFromSegment,
  getSegmentFromLocale,
  isLocaleSegment,
  resolveLocale,
  resolveLocaleFromAcceptLanguage,
};
export type { V2Locale, V2LocaleSegment };

export function toLocalePath(path: string, locale: V2Locale, prefixed: boolean) {
  if (!prefixed) return path;
  const segment = getSegmentFromLocale(locale);
  return `/${segment}${path}`;
}

export function stripLocalePrefix(pathname: string) {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const chunks = normalized.split("/").filter(Boolean);
  if (!chunks.length) return "/";

  const [first, ...rest] = chunks;
  if (!first || !isLocaleSegment(first)) return normalized;

  return `/${rest.join("/") || ""}`.replace(/\/$/, "") || "/";
}

export function localizePathname(pathname: string, locale: V2Locale) {
  const basePath = stripLocalePrefix(pathname);
  if (locale === "pt-BR") return basePath;
  return `/${getSegmentFromLocale(locale)}${basePath === "/" ? "" : basePath}`;
}

export type V2Messages = {
  locale: {
    label: string;
    options: Record<V2Locale, string>;
  };
  common: {
    homeHeroAriaLabel: string;
    lateralControlsAriaLabel: string;
  };
  nav: {
    brand: string;
    ariaLabel: string;
    openMenu: string;
    closeMenu: string;
    search: string;
    items: {
      home: string;
      projects: string;
      archive: string;
      architecture: string;
      engineering: string;
      metrics: string;
      principles: string;
      about: string;
      contact: string;
    };
    searchHint: string;
  };
  commandPalette: {
    dialogLabel: string;
    placeholder: string;
    empty: string;
    groups: {
      page: string;
      project: string;
    };
  };
  themeSwitcher: {
    light: string;
    dark: string;
    monospaced: string;
    switcher: string;
  };
  hero: {
    ariaLabel: string;
    role: string;
    summary: string;
    ctaWork: string;
    ctaGithub: string;
    ctaLinkedIn: string;
  };
  work: {
    selectedTitle: string;
    selectedSubtitle: string;
    allTitle: string;
    allSubtitle: string;
    viewAll: string;
    readTime: string;
    caseStudy: string;
    live: string;
    source: string;
    archiveLead: string;
    archiveLink: string;
  };
  engineeringLinks: {
    title: string;
    subtitle: string;
    open: string;
    docs: Array<{ key: "architecture" | "engineering" | "metrics" | "principles"; title: string; description: string }>;
  };
  engineering: {
    title: string;
    subtitle: string;
    publishedLabel: string;
    statusLabel: string;
    tagsLabel: string;
    readAdr: string;
    backToHub: string;
    readingProgressAria: string;
    sectionAnchorLabel: string;
    tableOfContents: string;
    paginationLabel: string;
    previousAdr: string;
    nextAdr: string;
    status: Record<"proposed" | "accepted" | "deprecated", string>;
    relatedTitle: string;
    relatedSubtitle: string;
    relatedLinks: {
      architecture: string;
      metrics: string;
      principles: string;
    };
  };
  architecture: {
    title: string;
    subtitle: string;
    roleLabel: string;
    rationaleLabel: string;
    layers: Array<{
      name: string;
      role: string;
      modules: string[];
      rationale: string;
    }>;
    c4Title: string;
    c4Subtitle: string;
    requestFlowTitle: string;
    requestFlowSubtitle: string;
    requestFlow: string[];
    relatedTitle: string;
    relatedSubtitle: string;
    relatedLinks: {
      engineering: string;
      caseStudies: string;
    };
  };
  principles: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
    }>;
    influenceTitle: string;
    influenceSubtitle: string;
    influences: string[];
    relatedLinks: {
      engineering: string;
      metrics: string;
      caseStudies: string;
    };
  };
  metrics: {
    title: string;
    subtitle: string;
    lastVerifiedLabel: string;
    lastVerifiedValue: string;
    summaryCards: Array<{
      name: string;
      value: string;
      note: string;
    }>;
    bundleEvolutionTitle: string;
    bundleEvolutionSubtitle: string;
    bundleReductionPrefix: string;
    bundleReductionSuffix: string;
    bundleHistory: Array<{
      milestone: string;
      note: string;
    }>;
    bundleBudgetsTitle: string;
    bundleBudgetsSubtitle: string;
    limitLabel: string;
    measuredLabel: string;
    pipelineTitle: string;
    pipelineSubtitle: string;
    pipelineSteps: Array<{
      step: string;
      purpose: string;
    }>;
    relatedTitle: string;
    relatedSubtitle: string;
    relatedLinks: {
      architecture: string;
      engineering: string;
    };
  };
  contactCta: {
    title: string;
    subtitle: string;
    body: string;
    viewContact: string;
    sendEmail: string;
  };
  about: {
    title: string;
    subtitle: string;
    paragraphs: string[];
  };
  stack: {
    title: string;
    subtitle: string;
  };
  contact: {
    title: string;
    subtitle: string;
    lead: string;
    body: string;
    sendEmail: string;
    connectLinkedIn: string;
    viewGithub: string;
    availability: string;
    availabilityValue: string;
    response: string;
    responseValue: string;
    location: string;
    locationValue: string;
  };
  archive: {
    title: string;
    subtitle: string;
    backToMain: string;
    live: string;
    source: string;
  };
  caseStudy: {
    notFoundTitle: string;
    titleSuffix: string;
    back: string;
    minRead: string;
    sectionNavigation: string;
    overview: string;
    challenge: string;
    challengeSubtitle: string;
    solution: string;
    solutionSubtitle: string;
    timeline: string;
    timelineSubtitle: string;
    architecture: string;
    architectureSubtitle: string;
    features: string;
    featuresSubtitle: string;
    technicalChallenges: string;
    technicalChallengesSubtitle: string;
    techStack: string;
    techStackSubtitle: string;
    impact: string;
    impactSubtitle: string;
    nextIteration: string;
    nextIterationSubtitle: string;
    lessons: string;
    lessonsSubtitle: string;
    links: string;
    linksSubtitle: string;
    labels: {
      stack: string;
      year: string;
      role: string;
      status: string;
    };
    status: Record<"active" | "completed" | "experimental", string>;
    liveProduct: string;
    viewSource: string;
    readingProgressAria: string;
    coverAltPrefix: string;
    architectureDiagramAltPrefix: string;
    metricLabels: {
      accessibilityScore: string;
      avgLatency: string;
      completionRate: string;
      stackSize: string;
    };
  };
};

export const techStack = {
  "pt-BR": ["TypeScript", "React / Next.js", "Tailwind CSS / Vite", "Node.js / Express", "PostgreSQL / MongoDB", "Docker", "Acessibilidade web", "Testes (Vitest, Playwright)", "CI/CD"],
  "en-GB": ["TypeScript", "React / Next.js", "Tailwind CSS / Vite", "Node.js / Express", "PostgreSQL / MongoDB", "Docker", "Web accessibility", "Testing (Vitest, Playwright)", "CI/CD"],
  es: ["TypeScript", "React / Next.js", "Tailwind CSS / Vite", "Node.js / Express", "PostgreSQL / MongoDB", "Docker", "Accesibilidad web", "Pruebas (Vitest, Playwright)", "CI/CD"],
} satisfies Record<V2Locale, string[]>;

const baseMessages = {
  locale: {
    label: "Language",
    options: {
      "pt-BR": "PT-BR",
      "en-GB": "EN-GB",
      es: "ES",
    },
  },
} as const;

export const v2Messages: Record<V2Locale, V2Messages> = {
  "en-GB": {
    ...baseMessages,
    locale: {
      ...baseMessages.locale,
      label: "Language",
    },
    common: {
      homeHeroAriaLabel: "Home hero",
      lateralControlsAriaLabel: "Lateral controls",
    },
    nav: {
      brand: "JR Minimal",
      ariaLabel: "Primary navigation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      search: "Search",
      items: {
        home: "Home",
        projects: "Projects",
        archive: "Studies",
        architecture: "Architecture",
        engineering: "Engineering",
        metrics: "Metrics",
        principles: "Principles",
        about: "About",
        contact: "Contact",
      },
      searchHint: "Search - Ctrl + K",
    },
    commandPalette: {
      dialogLabel: "Command Menu",
      placeholder: "Search projects and docs...",
      empty: "No results found.",
      groups: {
        page: "Page",
        project: "Project",
      },
    },
    themeSwitcher: {
      light: "Light",
      dark: "Dark",
      monospaced: "Monospaced",
      switcher: "Theme switcher",
    },
    hero: {
      ariaLabel: "Home hero",
      role: "Full-Stack Developer",
      summary: "Full-stack developer focused on web applications, accessibility and AI-powered automation. Co-creator of EcoVoz.",
      ctaWork: "View Work",
      ctaGithub: "GitHub",
      ctaLinkedIn: "LinkedIn",
    },
    work: {
      selectedTitle: "Selected Work",
      selectedSubtitle: "Projects focused on product, user experience and software engineering.",
      allTitle: "All Projects",
      allSubtitle: "Case studies, public demonstrations and private projects in development. Each card indicates its stage.",
      viewAll: "View all projects",
      readTime: "min read",
      caseStudy: "Case Study",
      live: "Live",
      source: "Source",
      archiveLead: "Explore learning projects and early experiments in",
      archiveLink: "Studies & experiments",
    },
    engineeringLinks: {
      title: "Engineering Docs",
      subtitle: "Public technical documentation for the portfolio.",
      open: "Open",
      docs: [
        {
          key: "architecture",
          title: "Architecture",
          description: "Layers, request flow and technical structure of the portfolio.",
        },
        {
          key: "engineering",
          title: "Engineering",
          description: "ADR hub with architecture decisions, trade-offs and technical notes.",
        },
        {
          key: "metrics",
          title: "Metrics",
          description: "Bundle budgets, quality pipeline and performance evolution.",
        },
        {
          key: "principles",
          title: "Principles",
          description: "Engineering principles guiding architecture, quality and delivery.",
        },
      ],
    },
    engineering: {
      title: "Engineering",
      subtitle: "Architecture decisions and technical notes from the evolution of the portfolio.",
      publishedLabel: "Published",
      statusLabel: "Status",
      tagsLabel: "Tags",
      readAdr: "Read ADR",
      backToHub: "Back to engineering",
      readingProgressAria: "ADR reading progress",
      sectionAnchorLabel: "Section link",
      tableOfContents: "Table of contents",
      paginationLabel: "ADR navigation",
      previousAdr: "Previous ADR",
      nextAdr: "Next ADR",
      status: {
        proposed: "Proposed",
        accepted: "Accepted",
        deprecated: "Deprecated",
      },
      relatedTitle: "Related Docs",
      relatedSubtitle: "Complementary pages that document architecture, metrics and engineering principles.",
      relatedLinks: {
        architecture: "Architecture",
        metrics: "Metrics",
        principles: "Principles",
      },
    },
    architecture: {
      title: "Architecture",
      subtitle: "How portfolio v2 organizes layers, data flow and technical governance.",
      roleLabel: "Role",
      rationaleLabel: "Rationale",
      layers: [
        {
          name: "Presentation Layer",
          role: "Define routes and page composition with the App Router.",
          modules: ["/src/app/v2/page.tsx", "/src/app/v2/projetos/[slug]/page.tsx", "/src/app/v2/layout.tsx"],
          rationale:
            "Keeps navigation and SEO centralized without coupling implementation details of components.",
        },
        {
          name: "Component Layer",
          role: "Encapsulate reusable UI and experience building blocks.",
          modules: ["/src/components/Hero.tsx", "/src/components/Work.tsx", "/src/components/ProjectCard.tsx"],
          rationale:
            "Allows sections to evolve without duplicating logic across home, project list and case studies.",
        },
        {
          name: "Domain/Data Layer",
          role: "Model projects and ordering rules.",
          modules: ["/src/data/projects.ts", "/src/data/projects.test.ts"],
          rationale: "Acts as a single source for portfolio v2 and keeps behavior aligned with tests.",
        },
        {
          name: "Infrastructure Layer",
          role: "Support observability, technical SEO and performance governance.",
          modules: [
            "/src/lib/analytics.ts",
            "/src/app/api/og/route.tsx",
            "/scripts/check-bundle.js",
            "/.github/workflows/ci.yml",
          ],
          rationale:
            "Reduces silent regressions with CI, bundle budgets and product-oriented telemetry.",
        },
      ],
      c4Title: "EcoVoz C4 Diagram",
      c4Subtitle: "The C4 model describes context, containers, components and code. Here we show EcoVoz context and containers, separate from the portfolio. Select a block to see its responsibilities.",
      requestFlowTitle: "Portfolio request flow",
      requestFlowSubtitle: "From visitor access to case study rendering. Continuous integration (CI) checks quality before publication.",
      requestFlow: [
        "User enters /v2 and navigates to a case study",
        "App Router resolves the route and canonical/OG metadata",
        "Domain layer returns typed project data",
        "Component layer renders narrative sections and outbound links",
        "Infrastructure layer records events and enforces the CI budget gate",
      ],
      relatedTitle: "Related Docs",
      relatedSubtitle: "Complementary technical pages for portfolio v2.",
      relatedLinks: {
        engineering: "Engineering",
        caseStudies: "Case Studies",
      },
    },
    principles: {
      title: "Engineering Principles",
      subtitle: "Guidelines used when designing and building software systems and products.",
      items: [
        {
          title: "Performance budgets first",
          description:
            "Define clear limits for bundle size, latency and rendering cost before adding new features.",
        },
        {
          title: "Accessibility by default",
          description:
            "Accessibility should exist from the start with semantic HTML, keyboard navigation and proper contrast.",
        },
        {
          title: "Observability before scale",
          description:
            "Before scaling, the system needs observability through events, metrics and error monitoring.",
        },
        {
          title: "Simplicity over abstraction",
          description:
            "Prefer simple and explicit solutions before introducing extra layers of abstraction.",
        },
        {
          title: "Product thinking over framework thinking",
          description:
            "Engineering decisions should maximize product value and user experience, not just follow trends.",
        },
      ],
      influenceTitle: "How They Influence Projects",
      influenceSubtitle: "Practical application of these principles in case studies and the delivery pipeline.",
      influences: [
        "Performance budgets are defined and monitored in CI with regression blocking.",
        "Analytics and web vitals instrumentation guide evolution through data.",
        "Layered architecture with a typed domain keeps clarity and maintainability high.",
      ],
      relatedLinks: {
        engineering: "Engineering",
        metrics: "Metrics",
        caseStudies: "Case Studies",
      },
    },
    metrics: {
      title: "Metrics",
      subtitle: "Verified snapshot of the 26 December 2026 release, measured from the production build; not live visitor analytics.",
      lastVerifiedLabel: "Last verified",
      lastVerifiedValue: "26 December 2026",
      summaryCards: [{"name": "Home JS bundle", "value": "230.51 kB", "note": "Compressed chunks measured by the repository CI."}, {"name": "EcoVoz JS bundle", "value": "237.07 kB", "note": "Measured by the same CI run and method."}, {"name": "Quality pipeline", "value": "Passed", "note": "Quality, E2E and Lighthouse jobs passed for 4f83dd1b."}],
      bundleEvolutionTitle: "Bundle measurements",
      bundleEvolutionSubtitle: "Measured JavaScript size compared with the route budget.",
      bundleReductionPrefix: "Source:",
      bundleReductionSuffix: "— static snapshot, not live telemetry.",
      bundleHistory: [{"milestone": "Home /v2", "note": "Budget 233 kB gzip."}, {"milestone": "EcoVoz /v2/projetos/ecovoz", "note": "Budget 240 kB gzip."}],
      bundleBudgetsTitle: "Bundle budgets",
      bundleBudgetsSubtitle: "Thresholds checked in CI.",
      limitLabel: "Limit",
      measuredLabel: "Measured",
      pipelineTitle: "CI Pipeline",
      pipelineSubtitle: "Validation stages executed before every merge to main.",
      pipelineSteps: [
        {
          step: "Type Safety",
          purpose: "Guarantee type consistency across the domain and routes.",
        },
        {
          step: "Lint",
          purpose: "Keep code quality consistent and avoid style regressions.",
        },
        {
          step: "Domain Tests",
          purpose: "Validate domain rules such as slugs, ordering and minimum schema.",
        },
        {
          step: "Production Build",
          purpose: "Ensure compilation and static generation succeed without failures.",
        },
        {
          step: "Bundle Gate",
          purpose: "Block merges when payload exceeds the defined budget.",
        },
      ],
      relatedTitle: "Related Docs",
      relatedSubtitle: "Technical documentation connected to these indicators.",
      relatedLinks: {
        architecture: "Architecture",
        engineering: "Engineering",
      },
    },
    contactCta: {
      title: "Contact",
      subtitle: "Open to remote opportunities, freelance work and product collaborations.",
      body:
        "I can contribute from understanding the problem through implementation and deployment, with a focus on product, performance and accessibility.",
      viewContact: "View contact page",
      sendEmail: "Send email",
    },
    about: {
      title: "About",
      subtitle: "Building software focused on accessibility, real impact and code quality.",
      paragraphs: [
        "I am a full-stack developer focused on React frontend and accessible web applications. I work with Next.js, TypeScript, Node.js, APIs and databases, prioritising maintainability, testing and user experience.",
        "Co-creator of EcoVoz, an assistive communication platform started as a team at Hackathon Autismo Tech. I also develop Control Finance, broadcast automation tools and AI agent experiments.",
        "My background combines full-stack training, learning projects and digital product practice. I live in Atibaia, São Paulo, and seek to contribute to product teams and remote opportunities.",
      ],
    },
    stack: {
      title: "Tech Stack",
      subtitle: "Technical foundation for building modern, scalable and observable web products.",
    },
    contact: {
      title: "Contact",
      subtitle: "Open to projects, product teams and remote opportunities.",
      lead: "Let's build something valuable",
      body:
        "I can contribute from understanding the problem through implementation and deployment, with a focus on product, performance and user experience.",
      sendEmail: "Send email",
      connectLinkedIn: "Connect on LinkedIn",
      viewGithub: "View GitHub",
      availability: "Availability",
      availabilityValue: "Freelance and remote opportunities",
      response: "Response time",
      responseValue: "Usually within 24 hours",
      location: "Location",
      locationValue: "Atibaia, Sao Paulo, Brazil",
    },
    archive: {
      title: "Studies & experiments",
      subtitle: "Academic projects and interface and development experiments documenting my technical growth.",
      backToMain: "Back to main projects",
      live: "Live",
      source: "Source",
    },
    caseStudy: {
      notFoundTitle: "Project not found",
      titleSuffix: "Case Study",
      back: "Back to projects",
      minRead: "min read",
      sectionNavigation: "Section Navigation",
      overview: "Overview",
      challenge: "Challenge",
      challengeSubtitle: "Main product problem context.",
      solution: "Solution",
      solutionSubtitle: "Applied engineering and experience direction.",
      timeline: "Project Timeline",
      timelineSubtitle: "Project evolution from discovery to the current stage.",
      architecture: "Architecture",
      architectureSubtitle: "Main solution layers in production.",
      features: "Key Features",
      featuresSubtitle: "Core capabilities delivered in the product.",
      technicalChallenges: "Technical Challenges",
      technicalChallengesSubtitle:
        "Technical decisions to balance quality, delivery and scalability.",
      techStack: "Tech Stack",
      techStackSubtitle: "Main tools used in implementation.",
      impact: "Impact",
      impactSubtitle: "Outcome and perceived business value.",
      nextIteration: "Next Iteration",
      nextIterationSubtitle: "Planned evolution for the next cycles.",
      lessons: "What I Learned",
      lessonsSubtitle: "Technical learnings applied in the next cycles.",
      links: "Links",
      linksSubtitle: "Direct access to product and source code.",
      labels: {
        stack: "STACK",
        year: "YEAR",
        role: "ROLE",
        status: "STATUS",
      },
      status: {
        active: "Active Development",
        completed: "Completed",
        experimental: "Experimental",
      },
      liveProduct: "View product",
      viewSource: "View source",
      readingProgressAria: "Case study reading progress",
      coverAltPrefix: "Project cover",
      architectureDiagramAltPrefix: "Architecture diagram for project",
      metricLabels: {
        accessibilityScore: "Accessibility Score",
        avgLatency: "Avg Response Latency",
        completionRate: "Interaction Success",
        stackSize: "Tech Stack",
      },
    },
  },
  "pt-BR": {
    ...baseMessages,
    locale: {
      ...baseMessages.locale,
      label: "Idioma",
    },
    common: {
      homeHeroAriaLabel: "Apresentação inicial",
      lateralControlsAriaLabel: "Controles laterais",
    },
    nav: {
      brand: "JR Minimal",
      ariaLabel: "Navegação principal",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      search: "Buscar",
      items: {
        home: "Início",
        projects: "Projetos",
        archive: "Estudos",
        architecture: "Arquitetura",
        engineering: "Engenharia",
        metrics: "Métricas",
        principles: "Princípios",
        about: "Sobre",
        contact: "Contato",
      },
      searchHint: "Buscar - Ctrl + K",
    },
    commandPalette: {
      dialogLabel: "Menu de comandos",
      placeholder: "Buscar projetos e docs...",
      empty: "Nenhum resultado encontrado.",
      groups: {
        page: "Página",
        project: "Projeto",
      },
    },
    themeSwitcher: {
      light: "Claro",
      dark: "Escuro",
      monospaced: "Monoespaçado",
      switcher: "Seletor de tema",
    },
    hero: {
      ariaLabel: "Apresentação inicial",
      role: "Desenvolvedor full-stack",
      summary: "Desenvolvedor full-stack com foco em aplicações web, acessibilidade e automação com IA. Cocriador do EcoVoz.",
      ctaWork: "Ver projetos",
      ctaGithub: "GitHub",
      ctaLinkedIn: "LinkedIn",
    },
    work: {
      selectedTitle: "Projetos em destaque",
      selectedSubtitle: "Projetos com foco em produto, experiencia do usuario e engenharia de software.",
      allTitle: "Todos os projetos",
      allSubtitle: "Estudos de caso, demonstrações públicas e projetos privados em desenvolvimento. Cada card indica seu estágio.",
      viewAll: "Ver todos os projetos",
      readTime: "min de leitura",
      caseStudy: "Estudo de caso",
      live: "Produto",
      source: "Código",
      archiveLead: "Conheça os projetos de aprendizado e protótipos anteriores em",
      archiveLink: "Estudos e experimentos",
    },
    engineeringLinks: {
      title: "Documentação de engenharia",
      subtitle: "Documentacao tecnica publica do portfolio.",
      open: "Abrir",
      docs: [
        {
          key: "architecture",
          title: "Arquitetura",
          description: "Camadas, fluxo de requisição e estrutura técnica do portfólio.",
        },
        {
          key: "engineering",
          title: "Engenharia",
          description: "Registros de decisões arquiteturais (ADRs), alternativas e notas técnicas.",
        },
        {
          key: "metrics",
          title: "Métricas",
          description: "Limites de JavaScript, verificações de qualidade e medições de desempenho.",
        },
        {
          key: "principles",
          title: "Princípios",
          description: "Princípios de engenharia que orientam arquitetura, qualidade e entrega.",
        },
      ],
    },
    engineering: {
      title: "Engenharia",
      subtitle: "Registros de decisões arquiteturais (ADRs) e notas técnicas que documentam a evolução do portfólio, incluindo contexto, alternativas e consequências.",
      publishedLabel: "Publicado",
      statusLabel: "Status",
      tagsLabel: "Tags",
      readAdr: "Ler ADR",
      backToHub: "Voltar para engenharia",
      readingProgressAria: "Progresso de leitura do ADR",
      sectionAnchorLabel: "Link da secao",
      tableOfContents: "Índice",
      paginationLabel: "Navegacao entre ADRs",
      previousAdr: "ADR anterior",
      nextAdr: "Proximo ADR",
      status: {
        proposed: "Proposto",
        accepted: "Aceito",
        deprecated: "Descontinuado",
      },
      relatedTitle: "Documentação relacionada",
      relatedSubtitle: "Paginas complementares com arquitetura, metricas e principios de engenharia.",
      relatedLinks: {
        architecture: "Arquitetura",
        metrics: "Métricas",
        principles: "Princípios",
      },
    },
    architecture: {
      title: "Arquitetura",
      subtitle: "Como o portfólio organiza suas camadas, dados, entrega e qualidade. O EcoVoz aparece separadamente como exemplo de arquitetura de outro produto.",
      roleLabel: "Papel",
      rationaleLabel: "Justificativa",
      layers: [
        {
          name: "Camada de apresentação",
          role: "Define rotas e composição de páginas com App Router.",
          modules: ["/src/app/v2/page.tsx", "/src/app/v2/projetos/[slug]/page.tsx", "/src/app/v2/layout.tsx"],
          rationale:
            "Mantém a navegação e a otimização para mecanismos de busca (SEO) centralizadas.",
        },
        {
          name: "Camada de componentes",
          role: "Encapsula elementos reutilizáveis da interface.",
          modules: ["/src/components/Hero.tsx", "/src/components/Work.tsx", "/src/components/ProjectCard.tsx"],
          rationale:
            "Permite evoluir seções sem duplicar lógica entre início, lista de projetos e estudos de caso.",
        },
        {
          name: "Camada de domínio e dados",
          role: "Modela projetos e regras de ordenação.",
          modules: ["/src/data/projects.ts", "/src/data/projects.test.ts"],
          rationale: "Funciona como fonte única dos dados do portfólio e garante consistência com testes.",
        },
        {
          name: "Camada de infraestrutura",
          role: "Suporta observabilidade, SEO técnico e controle de desempenho.",
          modules: [
            "/src/lib/analytics.ts",
            "/src/app/api/og/route.tsx",
            "/scripts/check-bundle.js",
            "/.github/workflows/ci.yml",
          ],
          rationale:
            "Reduz regressões com integração contínua (CI), limites de JavaScript e telemetria de produto.",
        },
      ],
      c4Title: "EcoVoz — diagrama de arquitetura (C4)",
      c4Subtitle: "Exemplo de arquitetura do EcoVoz, separado da estrutura do portfólio. O modelo C4 descreve contexto, contêineres, componentes e código; aqui mostramos contexto e contêineres. Selecione um bloco para entender suas responsabilidades.",
      requestFlowTitle: "Fluxo de requisição do portfólio",
      requestFlowSubtitle: "Do acesso do visitante à renderização do estudo de caso. O CI (integração contínua) verifica a qualidade antes da publicação.",
      requestFlow: [
        "O visitante acessa /v2 e abre um estudo de caso.",
        "O App Router do Next.js resolve a rota e os metadados da página (SEO e Open Graph).",
        "A camada de dados fornece as informações tipadas do projeto.",
        "Os componentes exibem o conteúdo e os links.",
        "A instrumentação registra eventos permitidos; separadamente, o CI verifica os limites de JavaScript antes da publicação.",
      ],
      relatedTitle: "Documentação relacionada",
      relatedSubtitle: "Paginas tecnicas complementares do portfolio v2.",
      relatedLinks: {
        engineering: "Engenharia",
        caseStudies: "Estudos de caso",
      },
    },
    principles: {
      title: "Princípios de engenharia",
      subtitle: "Diretrizes usadas ao desenhar e construir sistemas e produtos de software.",
      items: [
        {
          title: "Limites de desempenho primeiro",
          description:
            "Definir limites para o tamanho dos arquivos JavaScript, latência e custo de renderização antes de adicionar funcionalidades.",
        },
        {
          title: "Acessibilidade por padrão",
          description:
            "Construir com HTML semântico, navegação por teclado e contraste adequado desde o início.",
        },
        {
          title: "Observabilidade antes de escalar",
          description:
            "Antes de escalar, o sistema precisa ser observável com eventos, métricas e monitoramento de erros.",
        },
        {
          title: "Simplicidade antes da abstração",
          description:
            "Priorizar soluções simples e explícitas antes de introduzir camadas adicionais de abstração.",
        },
        {
          title: "Produto antes da ferramenta",
          description:
            "Decisões de engenharia devem priorizar o valor do produto e a experiência do usuário, não apenas seguir tendências.",
        },
      ],
      influenceTitle: "Como Influenciam os Projetos",
      influenceSubtitle: "Aplicacao pratica desses principios nos case studies e no pipeline.",
      influences: [
        "Limites de desempenho verificados na integração contínua (CI), com bloqueio de regressões.",
        "Instrumentação de eventos e Web Vitals para orientar melhorias com dados.",
        "Arquitetura em camadas com domínio tipado para manter clareza e facilidade de manutenção.",
      ],
      relatedLinks: {
        engineering: "Engenharia",
        metrics: "Métricas",
        caseStudies: "Estudos de caso",
      },
    },
    metrics: {
      title: "Métricas",
      subtitle: "Registro da revisão publicada em 26/12/2026, medido na compilação de produção; não é telemetria ao vivo dos visitantes.",
      lastVerifiedLabel: "Última verificação",
      lastVerifiedValue: "26 de dezembro de 2026",
      summaryCards: [{"name": "JavaScript da home", "value": "230,51 kB", "note": "Chunks comprimidos medidos pelo CI do repositório."}, {"name": "JavaScript do EcoVoz", "value": "237,07 kB", "note": "Medição do mesmo CI e método."}, {"name": "Pipeline de qualidade", "value": "Aprovado", "note": "Verificações de qualidade, testes ponta a ponta (E2E) e Lighthouse passaram na revisão 4f83dd1b."}],
      bundleEvolutionTitle: "Medições de bundle",
      bundleEvolutionSubtitle: "Tamanho medido de JavaScript em relação ao limite da rota.",
      bundleReductionPrefix: "Fonte:",
      bundleReductionSuffix: "— registro da versão de 26/12, não telemetria ao vivo.",
      bundleHistory: [{"milestone": "Home /v2", "note": "Limite de 233 kB gzip."}, {"milestone": "EcoVoz /v2/projetos/ecovoz", "note": "Limite de 240 kB gzip."}],
      bundleBudgetsTitle: "Limites de bundle",
      bundleBudgetsSubtitle: "Limites verificados em CI.",
      limitLabel: "Limite",
      measuredLabel: "Medido",
      pipelineTitle: "Pipeline de CI",
      pipelineSubtitle: "Etapas de validacao executadas antes de cada merge para main.",
      pipelineSteps: [
        {
          step: "Verificação de tipos",
          purpose: "Garantir consistencia de tipos no dominio e nas rotas.",
        },
        {
          step: "Lint",
          purpose: "Padronizar qualidade de codigo e evitar regressao de estilo.",
        },
        {
          step: "Testes de domínio",
          purpose: "Validar regras de dominio como slugs, ordenacao e schema minimo.",
        },
        {
          step: "Build de produção",
          purpose: "Assegurar compilacao e geracao estatica sem falhas.",
        },
        {
          step: "Limite de bundle",
          purpose: "Bloquear merge se o payload ultrapassar o budget definido.",
        },
      ],
      relatedTitle: "Documentação relacionada",
      relatedSubtitle: "Documentacao tecnica conectada a estes indicadores.",
      relatedLinks: {
        architecture: "Arquitetura",
        engineering: "Engenharia",
      },
    },
    contactCta: {
      title: "Contato",
      subtitle: "Aberto para oportunidades remotas, freelance e colaboracoes em produto.",
      body:
        "Posso contribuir da identificação do problema à implementação e publicação, com foco em produto, desempenho e acessibilidade.",
      viewContact: "Ver pagina de contato",
      sendEmail: "Enviar email",
    },
    about: {
      title: "Sobre",
      subtitle: "Construindo software com foco em acessibilidade, impacto real e qualidade de codigo.",
      paragraphs: [
        "Sou desenvolvedor full-stack, com foco em frontend React e aplicações web acessíveis. Trabalho com Next.js, TypeScript, Node.js, APIs e bancos de dados, priorizando manutenção, testes e experiência do usuário.",
        "Cocriador do EcoVoz, uma plataforma de comunicação assistiva iniciada em equipe no Hackathon Autismo Tech. Também desenvolvo o Control Finance, ferramentas de automação audiovisual e experimentos com agentes de IA.",
        "Minha trajetória combina formação em desenvolvimento full-stack, projetos de estudo e prática em produtos digitais. Moro em Atibaia, São Paulo, e busco contribuir com equipes de produto e oportunidades remotas.",
      ],
    },
    stack: {
      title: "Tecnologias e competências",
      subtitle: "Base técnica para construir produtos web modernos, escaláveis e observáveis.",
    },
    contact: {
      title: "Contato",
      subtitle: "Aberto para projetos, times de produto e oportunidades remotas.",
      lead: "Vamos construir algo valioso",
      body:
        "Posso contribuir da identificação do problema à implementação e publicação, com foco em produto, desempenho e experiência do usuário.",
      sendEmail: "Enviar email",
      connectLinkedIn: "Conectar no LinkedIn",
      viewGithub: "Ver GitHub",
      availability: "Disponibilidade",
      availabilityValue: "Freelance e oportunidades remotas",
      response: "Resposta",
      responseValue: "Normalmente em até 24 horas",
      location: "Localização",
      locationValue: "Atibaia, São Paulo, Brasil",
    },
    archive: {
      title: "Estudos e experimentos",
      subtitle: "Projetos acadêmicos e experimentos de interface e desenvolvimento que documentam minha evolução técnica.",
      backToMain: "Voltar para projetos principais",
      live: "Produto",
      source: "Código",
    },
    caseStudy: {
      notFoundTitle: "Projeto nao encontrado",
      titleSuffix: "Estudo de caso",
      back: "Voltar para projetos",
      minRead: "min de leitura",
      sectionNavigation: "Navegacao de secoes",
      overview: "Visao geral",
      challenge: "Desafio",
      challengeSubtitle: "Contexto principal do problema de produto.",
      solution: "Solucao",
      solutionSubtitle: "Direcao de engenharia e experiencia aplicada.",
      timeline: "Timeline do Projeto",
      timelineSubtitle: "Evolução do projeto da identificação do problema à fase atual.",
      architecture: "Arquitetura",
      architectureSubtitle: "Camadas principais da solução no estágio atual.",
      features: "Funcionalidades-chave",
      featuresSubtitle: "Capacidades centrais entregues no produto.",
      technicalChallenges: "Desafios técnicos",
      technicalChallengesSubtitle:
        "Decisoes tecnicas para equilibrar qualidade, entrega e escalabilidade.",
      techStack: "Tecnologias",
      techStackSubtitle: "Ferramentas principais usadas na implementacao.",
      impact: "Impacto",
      impactSubtitle: "Resultado e valor de negocio percebido.",
      nextIteration: "Próxima iteração",
      nextIterationSubtitle: "Evolucoes previstas para os proximos ciclos.",
      lessons: "Aprendizados",
      lessonsSubtitle: "Aprendizados tecnicos aplicados nos proximos ciclos.",
      links: "Links",
      linksSubtitle: "Acesso direto ao produto e ao codigo fonte.",
      labels: {
        stack: "STACK",
        year: "ANO",
        role: "PAPEL",
        status: "STATUS",
      },
      status: {
        active: "Em desenvolvimento",
        completed: "Concluido",
        experimental: "Experimental",
      },
      liveProduct: "Ver produto",
      viewSource: "Ver repositorio",
      readingProgressAria: "Progresso de leitura do case study",
      coverAltPrefix: "Capa do projeto",
      architectureDiagramAltPrefix: "Diagrama de arquitetura do projeto",
      metricLabels: {
        accessibilityScore: "Pontuacao de acessibilidade",
        avgLatency: "Latencia media de resposta",
        completionRate: "Sucesso de interacao",
        stackSize: "Tecnologias e competências",
      },
    },
  },
  es: {
    ...baseMessages,
    locale: {
      ...baseMessages.locale,
      label: "Idioma",
    },
    common: {
      homeHeroAriaLabel: "Hero de inicio",
      lateralControlsAriaLabel: "Controles laterales",
    },
    nav: {
      brand: "JR Minimal",
      ariaLabel: "Navegación principal",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      search: "Buscar",
      items: {
        home: "Inicio",
        projects: "Proyectos",
        archive: "Estudios",
        architecture: "Arquitectura",
        engineering: "Ingeniería",
        metrics: "Métricas",
        principles: "Principios",
        about: "Sobre mí",
        contact: "Contacto",
      },
      searchHint: "Buscar - Ctrl + K",
    },
    commandPalette: {
      dialogLabel: "Menú de comandos",
      placeholder: "Buscar proyectos y documentacion...",
      empty: "No se encontraron resultados.",
      groups: {
        page: "Página",
        project: "Proyecto",
      },
    },
    themeSwitcher: {
      light: "Claro",
      dark: "Oscuro",
      monospaced: "Monoespaciado",
      switcher: "Selector de tema",
    },
    hero: {
      ariaLabel: "Hero de inicio",
      role: "Desarrollador Full-Stack",
      summary: "Desarrollador full-stack centrado en aplicaciones web, accesibilidad y automatización con IA. Cocreador de EcoVoz.",
      ctaWork: "Ver proyectos",
      ctaGithub: "GitHub",
      ctaLinkedIn: "LinkedIn",
    },
    work: {
      selectedTitle: "Proyectos Destacados",
      selectedSubtitle: "Proyectos enfocados en producto, experiencia de usuario e ingenieria de software.",
      allTitle: "Todos los Proyectos",
      allSubtitle: "Estudios de caso, demostraciones públicas y proyectos privados en desarrollo. Cada tarjeta indica su etapa.",
      viewAll: "Ver todos los proyectos",
      readTime: "min de lectura",
      caseStudy: "Estudio de caso",
      live: "Producto",
      source: "Código",
      archiveLead: "Explora los proyectos de aprendizaje y prototipos anteriores en",
      archiveLink: "Estudios y experimentos",
    },
    engineeringLinks: {
      title: "Documentacion de Ingenieria",
      subtitle: "Documentacion tecnica publica del portfolio.",
      open: "Abrir",
      docs: [
        {
          key: "architecture",
          title: "Arquitectura",
          description: "Capas, flujo de requests y estructura tecnica del portfolio.",
        },
        {
          key: "engineering",
          title: "Ingeniería",
          description: "Hub de ADRs con decisiones de arquitectura, trade-offs y notas tecnicas.",
        },
        {
          key: "metrics",
          title: "Métricas",
          description: "Presupuestos de bundle, pipeline de calidad y evolucion de performance.",
        },
        {
          key: "principles",
          title: "Principios",
          description: "Principios de ingenieria que guian arquitectura, calidad y entrega.",
        },
      ],
    },
    engineering: {
      title: "Ingeniería",
      subtitle: "Decisiones de arquitectura y notas tecnicas que documentan la evolucion del portfolio.",
      publishedLabel: "Publicado",
      statusLabel: "Estado",
      tagsLabel: "Tags",
      readAdr: "Leer ADR",
      backToHub: "Volver a ingenieria",
      readingProgressAria: "Progreso de lectura del ADR",
      sectionAnchorLabel: "Enlace de seccion",
      tableOfContents: "Índice",
      paginationLabel: "Navegacion entre ADRs",
      previousAdr: "ADR anterior",
      nextAdr: "ADR siguiente",
      status: {
        proposed: "Propuesto",
        accepted: "Aceptado",
        deprecated: "Descontinuado",
      },
      relatedTitle: "Documentación relacionada",
      relatedSubtitle: "Paginas complementarias con arquitectura, metricas y principios de ingenieria.",
      relatedLinks: {
        architecture: "Arquitectura",
        metrics: "Métricas",
        principles: "Principios",
      },
    },
    architecture: {
      title: "Arquitectura",
      subtitle: "Vision de como el portfolio v2 organiza capas, datos y gobernanza tecnica.",
      roleLabel: "Rol",
      rationaleLabel: "Justificacion",
      layers: [
        {
          name: "Capa de Presentacion",
          role: "Define rutas y composicion de paginas con App Router.",
          modules: ["/src/app/v2/page.tsx", "/src/app/v2/projetos/[slug]/page.tsx", "/src/app/v2/layout.tsx"],
          rationale:
            "Mantiene navegacion y SEO centralizados sin acoplar detalles de implementacion de componentes.",
        },
        {
          name: "Capa de Componentes",
          role: "Encapsula UI reutilizable y bloques de experiencia.",
          modules: ["/src/components/Hero.tsx", "/src/components/Work.tsx", "/src/components/ProjectCard.tsx"],
          rationale:
            "Permite evolucionar secciones sin duplicar logica entre home, lista de proyectos y case studies.",
        },
        {
          name: "Capa de Dominio y Datos",
          role: "Modela proyectos y reglas de ordenamiento.",
          modules: ["/src/data/projects.ts", "/src/data/projects.test.ts"],
          rationale: "Funciona como fuente unica del portfolio v2 y mantiene consistencia con pruebas.",
        },
        {
          name: "Capa de Infraestructura",
          role: "Soporta observabilidad, SEO tecnico y gobernanza de performance.",
          modules: [
            "/src/lib/analytics.ts",
            "/src/app/api/og/route.tsx",
            "/scripts/check-bundle.js",
            "/.github/workflows/ci.yml",
          ],
          rationale:
            "Reduce regresiones silenciosas con CI, budgets de bundle y telemetria orientada a producto.",
        },
      ],
      c4Title: "Diagrama C4 de EcoVoz",
      c4Subtitle: "El modelo C4 describe contexto, contenedores, componentes y código. Aquí se muestran el contexto y los contenedores de EcoVoz, separados del portafolio. Selecciona un bloque para conocer sus responsabilidades.",
      requestFlowTitle: "Flujo de solicitud del portafolio",
      requestFlowSubtitle: "Desde el acceso del visitante hasta la presentación del estudio de caso. La integración continua (CI) verifica la calidad antes de publicar.",
      requestFlow: [
        "El usuario entra en /v2 y navega hacia un case study",
        "App Router resuelve la ruta y la metadata canonica/OG",
        "La capa de dominio entrega datos tipados del proyecto",
        "La capa de componentes renderiza secciones narrativas y enlaces",
        "La infraestructura registra eventos y aplica el budget gate en CI",
      ],
      relatedTitle: "Documentación relacionada",
      relatedSubtitle: "Paginas tecnicas complementarias del portfolio v2.",
      relatedLinks: {
        engineering: "Ingeniería",
        caseStudies: "Estudios de caso",
      },
    },
    principles: {
      title: "Principios de Ingenieria",
      subtitle: "Directrices usadas para disenar y construir sistemas y productos de software.",
      items: [
        {
          title: "Límites de rendimiento primero",
          description:
            "Definir limites claros de bundle size, latencia y costo de renderizado antes de agregar nuevas features.",
        },
        {
          title: "Accesibilidad por defecto",
          description:
            "La accesibilidad debe existir desde el inicio con HTML semantico, navegacion por teclado y contraste adecuado.",
        },
        {
          title: "Observabilidad antes de escalar",
          description:
            "Antes de escalar, el sistema necesita observabilidad con eventos, metricas y monitoreo de errores.",
        },
        {
          title: "Simplicidad antes de la abstracción",
          description:
            "Priorizar soluciones simples y explicitas antes de introducir capas adicionales de abstraccion.",
        },
        {
          title: "Producto antes de la herramienta",
          description:
            "Las decisiones de ingenieria deben maximizar valor de producto y experiencia de usuario, no solo seguir tendencias.",
        },
      ],
      influenceTitle: "Como Influyen en los Proyectos",
      influenceSubtitle: "Aplicacion practica de estos principios en los case studies y el pipeline.",
      influences: [
        "Performance budgets definidos y monitoreados en CI con bloqueo de regresiones.",
        "Instrumentacion de analytics y web vitals para evolucion guiada por datos.",
        "Arquitectura en capas con dominio tipado para mantener claridad y mantenibilidad.",
      ],
      relatedLinks: {
        engineering: "Ingeniería",
        metrics: "Métricas",
        caseStudies: "Estudios de caso",
      },
    },
    metrics: {
      title: "Métricas",
      subtitle: "Registro de la versión publicada el 26/12/2026, medido en la compilación de producción; no es telemetría en vivo de visitantes.",
      lastVerifiedLabel: "Última verificación",
      lastVerifiedValue: "26 de diciembre de 2026",
      summaryCards: [{"name": "JavaScript del inicio", "value": "230,51 kB", "note": "Chunks comprimidos medidos por CI del repositorio."}, {"name": "JavaScript de EcoVoz", "value": "237,07 kB", "note": "Medición con el mismo CI y método."}, {"name": "Pipeline de calidad", "value": "Aprobado", "note": "Quality, E2E y Lighthouse aprobados en 4f83dd1b."}],
      bundleEvolutionTitle: "Mediciones del bundle",
      bundleEvolutionSubtitle: "Tamaño de JavaScript medido frente al límite de cada ruta.",
      bundleReductionPrefix: "Fuente:",
      bundleReductionSuffix: "— registro estático, no telemetría en vivo.",
      bundleHistory: [{"milestone": "Inicio /v2", "note": "Límite de 233 kB gzip."}, {"milestone": "EcoVoz /v2/projetos/ecovoz", "note": "Límite de 240 kB gzip."}],
      bundleBudgetsTitle: "Límites de bundle",
      bundleBudgetsSubtitle: "Límites comprobados en CI.",
      limitLabel: "Limite",
      measuredLabel: "Medido",
      pipelineTitle: "Pipeline de CI",
      pipelineSubtitle: "Etapas de validacion ejecutadas antes de cada merge a main.",
      pipelineSteps: [
        {
          step: "Comprobación de tipos",
          purpose: "Garantizar consistencia de tipos en dominio y rutas.",
        },
        {
          step: "Lint",
          purpose: "Estandarizar calidad de codigo y evitar regresiones de estilo.",
        },
        {
          step: "Pruebas de dominio",
          purpose: "Validar reglas de dominio como slugs, ordenamiento y schema minimo.",
        },
        {
          step: "Build de producción",
          purpose: "Asegurar compilacion y generacion estatica sin fallas.",
        },
        {
          step: "Límite del bundle",
          purpose: "Bloquear merges cuando el payload supera el budget definido.",
        },
      ],
      relatedTitle: "Documentación relacionada",
      relatedSubtitle: "Documentacion tecnica conectada con estos indicadores.",
      relatedLinks: {
        architecture: "Arquitectura",
        engineering: "Ingeniería",
      },
    },
    contactCta: {
      title: "Contacto",
      subtitle: "Disponible para oportunidades remotas, freelance y colaboraciones de producto.",
      body:
        "Puedo contribuir desde la identificación del problema hasta la implementación y publicación, con foco en producto, rendimiento y accesibilidad.",
      viewContact: "Ver pagina de contacto",
      sendEmail: "Enviar email",
    },
    about: {
      title: "Sobre mí",
      subtitle: "Construyendo software con foco en accesibilidad, impacto real y calidad de codigo.",
      paragraphs: [
        "Soy desarrollador full-stack, centrado en frontend React y aplicaciones web accesibles. Trabajo con Next.js, TypeScript, Node.js, API y bases de datos, priorizando el mantenimiento, las pruebas y la experiencia de usuario.",
        "Cocreador de EcoVoz, una plataforma de comunicación asistida iniciada en equipo en Hackathon Autismo Tech. También desarrollo Control Finance, herramientas de automatización audiovisual y experimentos con agentes de IA.",
        "Mi trayectoria combina formación full-stack, proyectos de aprendizaje y práctica en productos digitales. Vivo en Atibaia, São Paulo, y busco contribuir a equipos de producto y oportunidades remotas.",
      ],
    },
    stack: {
      title: "Tecnologías y competencias",
      subtitle: "Base técnica para construir productos web modernos, escalables y observables.",
    },
    contact: {
      title: "Contacto",
      subtitle: "Disponible para proyectos, equipos de producto y oportunidades remotas.",
      lead: "Construyamos algo valioso",
      body:
        "Puedo contribuir desde la identificación del problema hasta la implementación y publicación, con foco en producto, rendimiento y experiencia de usuario.",
      sendEmail: "Enviar email",
      connectLinkedIn: "Conectar en LinkedIn",
      viewGithub: "Ver GitHub",
      availability: "Disponibilidad",
      availabilityValue: "Freelance y oportunidades remotas",
      response: "Respuesta",
      responseValue: "Normalmente en hasta 24 horas",
      location: "Ubicacion",
      locationValue: "Atibaia, São Paulo, Brasil",
    },
    archive: {
      title: "Estudios y experimentos",
      subtitle: "Proyectos académicos y experimentos de interfaz y desarrollo que documentan mi evolución técnica.",
      backToMain: "Volver a proyectos principales",
      live: "Producto",
      source: "Código",
    },
    caseStudy: {
      notFoundTitle: "Proyecto no encontrado",
      titleSuffix: "Estudio de caso",
      back: "Volver a proyectos",
      minRead: "min de lectura",
      sectionNavigation: "Navegacion de secciones",
      overview: "Resumen",
      challenge: "Desafio",
      challengeSubtitle: "Contexto principal del problema de producto.",
      solution: "Solucion",
      solutionSubtitle: "Direccion aplicada de ingenieria y experiencia.",
      timeline: "Timeline del Proyecto",
      timelineSubtitle: "Evolucion del proyecto desde discovery hasta la fase actual.",
      architecture: "Arquitectura",
      architectureSubtitle: "Capas principales de la solucion en produccion.",
      features: "Funcionalidades Clave",
      featuresSubtitle: "Capacidades centrales entregadas en el producto.",
      technicalChallenges: "Desafíos técnicos",
      technicalChallengesSubtitle:
        "Decisiones tecnicas para equilibrar calidad, entrega y escalabilidad.",
      techStack: "Tecnologías y competencias",
      techStackSubtitle: "Herramientas principales usadas en la implementacion.",
      impact: "Impacto",
      impactSubtitle: "Resultado y valor de negocio percibido.",
      nextIteration: "Próxima iteración",
      nextIterationSubtitle: "Evoluciones previstas para los proximos ciclos.",
      lessons: "Aprendizajes",
      lessonsSubtitle: "Aprendizajes tecnicos aplicados en los siguientes ciclos.",
      links: "Enlaces",
      linksSubtitle: "Acceso directo al producto y al codigo fuente.",
      labels: {
        stack: "STACK",
        year: "ANO",
        role: "ROL",
        status: "ESTADO",
      },
      status: {
        active: "Desarrollo activo",
        completed: "Completado",
        experimental: "Experimental",
      },
      liveProduct: "Ver producto",
      viewSource: "Ver repositorio",
      readingProgressAria: "Progreso de lectura del case study",
      coverAltPrefix: "Portada del proyecto",
      architectureDiagramAltPrefix: "Diagrama de arquitectura del proyecto",
      metricLabels: {
        accessibilityScore: "Puntuacion de accesibilidad",
        avgLatency: "Latencia media de respuesta",
        completionRate: "Exito de interaccion",
        stackSize: "Stack tecnologico",
      },
    },
  },
};

export function getV2Messages(locale: V2Locale): V2Messages {
  return v2Messages[locale];
}
