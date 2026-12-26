import type { V2Locale } from "../i18n/v2";
import type { Project } from "./projects";

type Copy = Pick<Project, "category" | "summary" | "challenge" | "solution" | "architecture" | "keyFeatures" | "technicalChallenges" | "nextIteration" | "impact" | "highlights">;
type CopyInput = [string, string, string, string, [string, string][], string[], string[], string[], string, string[]];
const copy = ([category, summary, challenge, solution, layers, keyFeatures, technicalChallenges, nextIteration, impact, highlights]: CopyInput): Copy => ({
  category, summary, challenge, solution, architecture: layers.map(([layer, detail]) => ({ layer, detail })), keyFeatures, technicalChallenges, nextIteration, impact, highlights,
});

export const projectCopy: Record<string, Record<V2Locale, Copy>> = {
  ecovoz: {
    "pt-BR": copy([
      "Acessibilidade", "Plataforma multimodal de comunicação assistiva, iniciada em equipe no Hackathon Autismo Tech 2024 e em desenvolvimento ativo.",
      "Interfaces tradicionais podem limitar a autonomia de pessoas com dificuldades de fala, linguagem, audição ou coordenação motora.",
      "Integração de entradas de comunicação alternativa e aumentativa (CAA), gestos e teclado em um modelo de comunicação compartilhado, com sugestões e retorno acessível.",
      [["Frontend", "React, TypeScript e Vite para o painel de CAA, composição de frases e interface inclusiva."], ["API", "Node.js e Express para autenticação, consentimento, validação e APIs de comunicação."], ["Motor de IA", "Python, FastAPI e MediaPipe para reconhecimento de gestos; reconhecimento de voz ainda parcial."], ["Dados", "MongoDB para perfis, sessões e eventos de comunicação."]],
      ["Painel CAA e composição de frases","Histórico de comunicação e sugestões contextuais","Reconhecimento de gestos e retorno acessível"],
      ["Reduzir o esforço cognitivo na interface","Manter a integração entre modalidades e sugestões","Reforçar privacidade, autorização e confiabilidade"],
      ["Estabilizar o motor multimodal e a inferência de gestos","Aprimorar sugestões e memória de frases","Evoluir fluxos para cuidadores e terapeutas"],
      "Protótipo de hackathon evoluído para uma plataforma estruturada de comunicação assistiva, com funcionalidades em desenvolvimento. Resultados clínicos ainda não foram demonstrados.",
      ["Comunicação assistiva multimodal","Arquitetura extensível em monorepo","Trabalho colaborativo desde o hackathon"]
    ]),
    "en-GB": copy([
      "Accessibility", "Multimodal assistive communication platform, started as a team at Hackathon Autismo Tech 2024 and under active development.",
      "Traditional interfaces can limit the independence of people with speech, language, hearing or motor communication difficulties.",
      "Bring augmentative and alternative communication (AAC), gestures and keyboard input into a shared communication model with suggestions and accessible feedback.",
      [["Frontend","React, TypeScript and Vite for the AAC board, phrase composition and inclusive interface."],["API","Node.js and Express for authentication, consent, validation and communication APIs."],["AI engine","Python, FastAPI and MediaPipe for gesture recognition; voice recognition remains partial."],["Data","MongoDB for profiles, sessions and communication events."]],
      ["AAC board and phrase composition","Communication history and contextual suggestions","Gesture recognition and accessible feedback"],
      ["Reduce cognitive effort in the interface","Keep modalities and suggestions integrated","Strengthen privacy, authorisation and reliability"],
      ["Stabilise the multimodal engine and gesture inference","Improve suggestions and phrase memory","Develop caregiver and therapist workflows"],
      "A hackathon prototype has evolved into a structured assistive communication platform with features under development. Clinical outcomes have not been demonstrated.",
      ["Multimodal assistive communication","Extensible monorepo architecture","Collaborative work since the hackathon"]
    ]),
    es: copy([
      "Accesibilidad","Plataforma multimodal de comunicación asistida, iniciada en equipo en el Hackathon Autismo Tech 2024 y en desarrollo activo.",
      "Las interfaces tradicionales pueden limitar la autonomía de personas con dificultades de habla, lenguaje, audición o comunicación motora.",
      "Integrar la comunicación aumentativa y alternativa (CAA), los gestos y el teclado en un modelo compartido, con sugerencias y respuesta accesible.",
      [["Frontend","React, TypeScript y Vite para el tablero de CAA, la composición de frases y la interfaz inclusiva."],["API","Node.js y Express para autenticación, consentimiento, validación y API de comunicación."],["Motor de IA","Python, FastAPI y MediaPipe para reconocer gestos; el reconocimiento de voz sigue siendo parcial."],["Datos","MongoDB para perfiles, sesiones y eventos de comunicación."]],
      ["Tablero CAA y composición de frases","Historial de comunicación y sugerencias contextuales","Reconocimiento de gestos y respuesta accesible"],
      ["Reducir el esfuerzo cognitivo en la interfaz","Mantener integradas las modalidades y sugerencias","Reforzar privacidad, autorización y fiabilidad"],
      ["Estabilizar el motor multimodal y la inferencia de gestos","Mejorar las sugerencias y la memoria de frases","Desarrollar flujos para cuidadores y terapeutas"],
      "Un prototipo de hackathon evolucionó a una plataforma estructurada de comunicación asistida, con funciones en desarrollo. No se han demostrado resultados clínicos.",
      ["Comunicación asistida multimodal","Arquitectura extensible en monorepo","Trabajo colaborativo desde el hackathon"]
    ])
  },
  "control-finance": {
    "pt-BR": copy([
      "Fintech","Aplicativo de gestão financeira pessoal com interface web, API própria e aplicativo mobile em desenvolvimento.",
      "Organizar receitas, despesas e categorias de forma clara, mantendo consistência e proteção de dados.",
      "Interface centrada nas tarefas, com filtros, visão de saldo e uma API responsável pelas regras financeiras e autenticação.",
      [["Web","React, TypeScript, Vite e Tailwind CSS para lançamentos e visualizações."],["API","Node.js, Express e PostgreSQL para autenticação, regras de negócio e persistência."],["Mobile","Expo e React Native para o aplicativo em desenvolvimento."]],
      ["Lançamentos de receitas e despesas","Filtros por transação e categoria","Resumo financeiro e visualizações"],
      ["Manter consistência de valores e categorias","Proteger autenticação, sessões e dados financeiros","Validar integrações e fluxos de cobrança"],
      ["Homologar login e acesso mobile","Revalidar disponibilidade e recuperação da API","Preparar publicação nas lojas após testes"],
      "O projeto evoluiu de uma interface financeira para uma arquitetura full-stack. A publicação mobile e a homologação de produção continuam em andamento.",
      ["Interface web e API própria","Regras financeiras e testes automatizados","Aplicativo mobile em preparação"]
    ]),
    "en-GB": copy([
      "Fintech","Personal finance application with a web interface, its own API and a mobile app in development.",
      "Organise income, expenses and categories clearly while maintaining data consistency and protection.",
      "Task-centred interface with filters, balance overview and an API responsible for financial rules and authentication.",
      [["Web","React, TypeScript, Vite and Tailwind CSS for transactions and visualisations."],["API","Node.js, Express and PostgreSQL for authentication, business rules and persistence."],["Mobile","Expo and React Native for the app in development."]],
      ["Income and expense transactions","Filters by transaction and category","Financial overview and visualisations"],
      ["Maintain consistency of amounts and categories","Protect authentication, sessions and financial data","Validate integrations and billing flows"],
      ["Validate login and mobile access","Revalidate API availability and recovery","Prepare store publication after testing"],
      "The project evolved from a financial interface into a full-stack architecture. Mobile publication and production validation are still in progress.",
      ["Web interface and own API","Financial rules and automated tests","Mobile app in preparation"]
    ]),
    es: copy([
      "Fintech","Aplicación de finanzas personales con interfaz web, API propia y aplicación móvil en desarrollo.",
      "Organizar ingresos, gastos y categorías de forma clara, manteniendo la coherencia y protección de los datos.",
      "Interfaz centrada en tareas, con filtros, visión del saldo y una API que gestiona las reglas financieras y la autenticación.",
      [["Web","React, TypeScript, Vite y Tailwind CSS para transacciones y visualizaciones."],["API","Node.js, Express y PostgreSQL para autenticación, reglas de negocio y persistencia."],["Móvil","Expo y React Native para la aplicación en desarrollo."]],
      ["Registro de ingresos y gastos","Filtros por transacción y categoría","Resumen financiero y visualizaciones"],
      ["Mantener la coherencia de importes y categorías","Proteger la autenticación, sesiones y datos financieros","Validar integraciones y procesos de cobro"],
      ["Validar el inicio de sesión y acceso móvil","Revalidar la disponibilidad y recuperación de la API","Preparar la publicación en tiendas tras las pruebas"],
      "El proyecto evolucionó de una interfaz financiera a una arquitectura full-stack. La publicación móvil y la validación de producción siguen en curso.",
      ["Interfaz web y API propia","Reglas financieras y pruebas automatizadas","Aplicación móvil en preparación"]
    ])
  },
  "jr-minimal-portfolio": {
    "pt-BR": copy([
      "Ferramentas de desenvolvimento","Portfólio de engenharia orientado à documentação, com estudos de caso, C4, ADRs e telemetria de leitura.",
      "Portfólios tradicionais mostram interfaces, mas nem sempre comunicam arquitetura, decisões técnicas ou evidências de qualidade.",
      "Estrutura de estudos de caso, página de arquitetura, registro de decisões e verificações de qualidade.",
      [["Frontend","Next.js e React para roteamento, SEO técnico e interface modular."],["Domínio","Dados tipados de projetos para manter a narrativa consistente."],["Observabilidade","Eventos de interação e leitura para acompanhar engajamento."],["Governança","CI com verificações de qualidade e limites de bundle."]],
      ["Estudos de caso estruturados","Documentação C4 e decisões ADR","Busca global com paleta de comandos","Pipeline de tipagem, lint, testes e limite de bundle"],
      ["Preservar páginas legadas durante a evolução do App Router","Manter desempenho com fundo procedural","Sincronizar traduções das rotas e conteúdo técnico"],
      ["Ampliar estudos de caso com decisões e alternativas","Aprimorar observabilidade agregada","Manter paridade entre idiomas e acessibilidade"],
      "Portfólio transformado em artefato técnico de engenharia e produto.",
      ["Narrativa técnica","Documentação para recrutadores técnicos","Base para evolução dos projetos"]
    ]),
    "en-GB": copy([
      "Developer tools","Engineering portfolio focused on documentation, with case studies, C4, ADRs and reading telemetry.",
      "Traditional portfolios show interfaces but do not always communicate architecture, technical decisions or evidence of quality.",
      "Structured case studies, an architecture page, decision log and quality checks.",
      [["Frontend","Next.js and React for routing, technical SEO and modular UI."],["Domain","Typed project data to maintain a consistent narrative."],["Observability","Interaction and reading events to track engagement."],["Governance","CI with quality checks and bundle budgets."]],
      ["Structured case studies","C4 documentation and ADR decision records","Global search with command palette","Type checking, linting, tests and bundle budgets"],
      ["Preserve legacy pages as the App Router evolves","Maintain performance with a procedural background","Synchronise translations across routes and technical content"],
      ["Expand case studies with decisions and alternatives","Improve aggregate observability","Maintain language parity and accessibility"],
      "The portfolio became an engineering and product artifact, rather than just a visual showcase.",
      ["Technical narrative","Documentation for technical recruiters","Foundation for project evolution"]
    ]),
    es: copy([
      "Herramientas de desarrollo","Portafolio de ingeniería centrado en documentación, con estudios de caso, C4, ADR y telemetría de lectura.",
      "Los portafolios tradicionales muestran interfaces, pero no siempre comunican arquitectura, decisiones técnicas o evidencia de calidad.",
      "Estudios de caso estructurados, página de arquitectura, registro de decisiones y controles de calidad.",
      [["Frontend","Next.js y React para enrutamiento, SEO técnico e interfaz modular."],["Dominio","Datos tipados de proyectos para mantener una narrativa coherente."],["Observabilidad","Eventos de interacción y lectura para seguir la participación."],["Gobernanza","CI con controles de calidad y límites de tamaño de los paquetes."]],
      ["Estudios de caso estructurados","Documentación C4 y registro de decisiones ADR","Búsqueda global con paleta de comandos","Comprobación de tipos, lint, pruebas y límites de tamaño"],
      ["Preservar páginas heredadas al evolucionar App Router","Mantener el rendimiento con un fondo procedural","Sincronizar traducciones de rutas y contenido técnico"],
      ["Ampliar los estudios de caso con decisiones y alternativas","Mejorar la observabilidad agregada","Mantener la paridad entre idiomas y la accesibilidad"],
      "El portafolio se convirtió en un artefacto técnico de ingeniería y producto, no solo en una muestra visual.",
      ["Narrativa técnica","Documentación para reclutadores técnicos","Base para evolucionar los proyectos"]
    ])
  },
  "kenzie-hub": {
    "pt-BR": copy([
      "Educação","Evolução de um projeto acadêmico para uma aplicação com API própria, autenticação e maior previsibilidade de entrega.",
      "O projeto inicial dependia de uma API externa, limitando a evolução das regras de negócio e a previsibilidade de deploy.",
      "Refatoração para reduzir a dependência externa e melhorar a confiabilidade do fluxo.",
      [["Frontend","React e TypeScript para o painel de tecnologias, formulários e interface objetiva."],["API","Node.js e Express para autenticação e operações de domínio."],["Dados","Persistência relacional de usuários e tecnologias."],["Confiabilidade","Testes de integração e verificações automatizadas para fluxos críticos."]],
      ["Gestão de tecnologias por usuário","Autenticação e sessão","Painel de progresso técnico com CRUD"],
      ["Reduzir acoplamento com API de terceiros","Evitar divergências entre tela e persistência","Melhorar confiabilidade de entrega"],
      ["Expandir testes de autenticação e CRUD","Evoluir observabilidade","Refinar contrato e versionamento da API"],
      "Projeto reposicionado como caso de evolução técnica e autonomia de arquitetura.",
      ["Refatoração de projeto acadêmico","Confiabilidade e previsibilidade de entrega","Evolução de código legado"]
    ]),
    "en-GB": copy([
      "Education","Evolution of an academic project into an application with its own API, authentication and more predictable delivery.",
      "The initial project depended on an external API, limiting the evolution of business rules and deployment predictability.",
      "Refactor to reduce external dependency and improve workflow reliability.",
      [["Frontend","React and TypeScript for the technology dashboard, forms and straightforward UI."],["API","Node.js and Express for authentication and domain operations."],["Data","Relational persistence for users and technologies."],["Reliability","Integration tests and automated checks for critical flows."]],
      ["Technology management per user","Authentication and session flows","Technical progress dashboard with CRUD"],
      ["Reduce coupling to a third-party API","Avoid inconsistencies between UI and persistence","Improve delivery reliability"],
      ["Expand authentication and CRUD tests","Develop observability","Refine the API contract and versioning"],
      "The project became a case study in technical evolution and architectural independence.",
      ["Refactoring an academic project","Delivery reliability and predictability","Evolution of legacy code"]
    ]),
    es: copy([
      "Educación","Evolución de un proyecto académico a una aplicación con API propia, autenticación y entrega más predecible.",
      "El proyecto inicial dependía de una API externa, lo que limitaba la evolución de las reglas de negocio y la previsibilidad del despliegue.",
      "Refactorización para reducir la dependencia externa y mejorar la fiabilidad del flujo.",
      [["Frontend","React y TypeScript para el panel de tecnologías, formularios e interfaz clara."],["API","Node.js y Express para autenticación y operaciones del dominio."],["Datos","Persistencia relacional de usuarios y tecnologías."],["Fiabilidad","Pruebas de integración y controles automatizados para flujos críticos."]],
      ["Gestión de tecnologías por usuario","Autenticación y sesión","Panel de progreso técnico con CRUD"],
      ["Reducir el acoplamiento con una API externa","Evitar divergencias entre interfaz y persistencia","Mejorar la fiabilidad de entrega"],
      ["Ampliar las pruebas de autenticación y CRUD","Desarrollar la observabilidad","Refinar el contrato y versionado de la API"],
      "El proyecto se convirtió en un caso de evolución técnica e independencia arquitectónica.",
      ["Refactorización de un proyecto académico","Fiabilidad y previsibilidad de entrega","Evolución del código heredado"]
    ])
  }
};

export const archiveCopy: Record<string, Record<V2Locale, [string, string]>> = {
  postit: {"pt-BR":["Produtividade","Aplicação minimalista para criar e compartilhar notas com links curtos."],"en-GB":["Productivity","Minimal application for creating and sharing notes with short links."],es:["Productividad","Aplicación minimalista para crear y compartir notas con enlaces cortos."]},
  "portfolio-template-jrvalerio":{"pt-BR":["Modelo","Modelo de portfólio com foco em publicação rápida e personalização."],"en-GB":["Template","Portfolio template focused on quick deployment and customisation."],es:["Plantilla","Plantilla de portafolio centrada en despliegue rápido y personalización."]},
  "template-hamburgueria":{"pt-BR":["Comércio eletrônico","Projeto de estudo para fluxo de carrinho e catálogo de produtos."],"en-GB":["E-commerce","Study project for shopping cart flows and product catalogue."],es:["Comercio electrónico","Proyecto de estudio para el carrito y catálogo de productos."]},
  buscadorcep:{"pt-BR":["Utilitário","Consulta de CEP com integração de API e validação de entrada."],"en-GB":["Utility","Brazilian postcode lookup with API integration and input validation."],es:["Utilidad","Consulta de códigos postales brasileños con integración de API y validación de entrada."]},
  gitsearchbase:{"pt-BR":["Frontend","Busca de perfis e repositórios com a API do GitHub."],"en-GB":["Frontend","Profile and repository search using the GitHub API."],es:["Frontend","Búsqueda de perfiles y repositorios con la API de GitHub."]},
  newsportal:{"pt-BR":["Frontend","Layout editorial responsivo para estudo de composição visual."],"en-GB":["Frontend","Responsive editorial layout for studying visual composition."],es:["Frontend","Diseño editorial adaptable para estudiar composición visual."]},
  travelgram:{"pt-BR":["Frontend","Landing page de viagens com foco em interface responsiva."],"en-GB":["Frontend","Travel landing page focused on responsive UI."],es:["Frontend","Página de viajes centrada en una interfaz adaptable."]}
};
