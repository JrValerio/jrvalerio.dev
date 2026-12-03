# ADR-005 - Multi-page site under one shell

Status: Accepted  
Date: 2026-12-03

## Context

PR #35 put the whole site on one page: hero, projects, tools, about,
delivery process, journey, live products and contact. On a 375 px phone the
home measured 8,873 px. Sections had no address of their own, so "About" or
"Journey" could not be linked or shared.

The internal pages (projects, engineering, architecture, metrics,
principles, archive, case studies) still ran in the legacy framed shell:
WebGL particle background, side controls, a nine-item menu and the `--jr-*`
tokens. The site had two visual languages.

## Decision

- One `SiteShell` for every v2 route: header with five primary links
  (Início, Projetos, Sobre, Engenharia, Contato), a mobile menu, search and a
  footer carrying Arquitetura, Métricas, Princípios and Arquivo.
- The home only introduces and routes: hero, three featured projects and a
  contact call. Projects, about (bio, process, journey, live products,
  tools) and contact get their own pages.
- Inside the shell the legacy `--jr-*` tokens resolve to the `--jv-*` design
  system, so legacy pages adopt the palette without being rewritten.
- The legacy shell, WebGL background and page transitions are removed, with
  `three`, `@react-three/*` and `motion`.
- The command palette loads on first open instead of on every page.

## Consequences

- Home on a phone: 8,873 px -> about 3,300 px; name and main CTA in the first
  screen.
- Home JS: 160.5 kB -> 153.0 kB gzip (budget 165 kB).
- Every page has a URL that can be linked; the old `/v2#sobre`-style anchors
  no longer exist on the home.
- e2e runs axe with colour contrast on six pages in both themes, so a token
  bridge regression fails CI.
- Legacy pages keep their own layout inside the new shell; rewriting them on
  design-system components is follow-up work, not part of this decision.

## Alternatives considered

### Keep the one-page home, shorten it
Pros:
- Smallest change

Cons:
- Content still has no address; the mobile scroll stays long

### Rewrite every legacy page on the design system now
Pros:
- One component vocabulary across the site

Cons:
- Large diff on pages that already pass accessibility checks; the token
  bridge gets the visual consistency at a fraction of the risk
