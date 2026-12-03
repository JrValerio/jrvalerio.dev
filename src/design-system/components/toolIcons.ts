/**
 * Real tool marks (gilbarbara/logos, CC0) and lucide glyphs (ISC), served from public/icons/tools;
 * provenance in public/icons/tools/credits.json.
 */
const ICONS: Record<string, string> = {
  React: "react",
  "Node.js": "nodejs",
  PostgreSQL: "postgres",
  "Cloud Run": "google-cloud",
  TypeScript: "typescript",
  Acessibilidade: "ui-accessibility",
  Claude: "claude",
  MCP: "mcp",
  GitHub: "github",
  Vercel: "vercel",
  "Next.js": "nextjs",
  "Next.js 16": "nextjs",
  Playwright: "playwright",
  "Tailwind CSS": "tailwindcss",
  Neon: "neon",
  Vitest: "vitest",
  "Claude + MCP": "claude",
  Voz: "ui-mic",
  "Áudio": "ui-audio-lines",
  "Automação": "ui-workflow",
};

export function toolIcon(tool: string): string | undefined {
  const name = ICONS[tool];
  return name ? `/icons/tools/${name}.svg` : undefined;
}
