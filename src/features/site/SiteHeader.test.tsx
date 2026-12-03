// @vitest-environment happy-dom
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import SiteHeader, { isCurrent } from "./SiteHeader";

let pathname = "/v2/projetos";

vi.mock("next/navigation", () => ({
  usePathname: () => pathname,
  useRouter: () => ({ push: vi.fn() }),
}));

vi.mock("next-themes", () => ({ useTheme: () => ({ resolvedTheme: "light", setTheme: vi.fn() }) }));

const copy = {
  navLabel: "Principal",
  talk: "Vamos conversar",
  openMenu: "Abrir menu",
  closeMenu: "Fechar menu",
  search: "Buscar",
  localeLabel: "Idioma",
  themeLabel: "Tema",
  light: "Claro",
  dark: "Escuro",
};

const links = [
  { href: "/v2", label: "Início" },
  { href: "/v2/projetos", label: "Projetos" },
  { href: "/v2/sobre", label: "Sobre" },
];

describe("isCurrent", () => {
  it("matches home only on itself", () => {
    expect(isCurrent("/v2", "/v2")).toBe(true);
    expect(isCurrent("/v2/projetos", "/v2")).toBe(false);
  });

  it("matches a section and its children, with or without locale prefix", () => {
    expect(isCurrent("/v2/projetos/ecovoz", "/v2/projetos")).toBe(true);
    expect(isCurrent("/en-gb/v2/projetos", "/en-gb/v2/projetos")).toBe(true);
    expect(isCurrent("/en-gb/v2/sobre", "/en-gb/v2/projetos")).toBe(false);
  });
});

describe("SiteHeader", () => {
  it("marks the current page in the navigation", () => {
    pathname = "/v2/projetos/ecovoz";
    render(<SiteHeader locale="pt-BR" homeHref="/v2" links={links} contactHref="/v2/contato" copy={copy} />);
    const current = screen.getAllByRole("link", { name: "Projetos" })[0];
    expect(current.getAttribute("aria-current")).toBe("page");
    expect(screen.getAllByRole("link", { name: "Sobre" })[0].getAttribute("aria-current")).toBeNull();
  });

  it("toggles the mobile menu and its label", () => {
    render(<SiteHeader locale="pt-BR" homeHref="/v2" links={links} contactHref="/v2/contato" copy={copy} />);
    const toggle = screen.getByRole("button", { name: "Abrir menu" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(toggle);
    expect(screen.getByRole("button", { name: "Fechar menu" }).getAttribute("aria-expanded")).toBe("true");
  });

  it("opens the command palette from the search button", () => {
    const listener = vi.fn();
    window.addEventListener("jr:open-command-palette", listener);
    render(<SiteHeader locale="pt-BR" homeHref="/v2" links={links} contactHref="/v2/contato" copy={copy} />);
    fireEvent.click(screen.getAllByRole("button", { name: "Buscar" })[0]);
    expect(listener).toHaveBeenCalledTimes(1);
    window.removeEventListener("jr:open-command-palette", listener);
  });
});
