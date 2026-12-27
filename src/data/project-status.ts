import type { V2Locale } from "../i18n/v2";

export const statusLabels: Record<V2Locale, Record<"private" | "development" | "demo" | "published" | "study", string>> = {
  "pt-BR": { private: "Projeto privado", development: "Em desenvolvimento", demo: "Demonstração", published: "Publicado", study: "Projeto de estudo" },
  "en-GB": { private: "Private project", development: "In development", demo: "Demo", published: "Published", study: "Study project" },
  es: { private: "Proyecto privado", development: "En desarrollo", demo: "Demostración", published: "Publicado", study: "Proyecto de estudio" },
};
