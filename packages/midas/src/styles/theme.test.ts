import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

type Mode = "Light" | "Dark";

const modes: Mode[] = ["Light", "Dark"];

const tokens = JSON.parse(
  readFileSync(join(__dirname, "../../../../docs/ds-2027/tokens-theme.json"), "utf8"),
) as { token: string; modes: Record<Mode, { hex: string }> }[];

const css = readFileSync(join(__dirname, "theme.css"), "utf8");

function blockOf(selector: string) {
  const start = css.indexOf(`${selector} {`);
  expect(start, `bloco ${selector}`).toBeGreaterThanOrEqual(0);
  return css.slice(start, css.indexOf("\n}", start));
}

const blocks: Record<Mode, string> = {
  Light: blockOf('.light,\n[data-theme="light"]'),
  Dark: blockOf(':root,\n.dark,\n[data-theme="dark"],\n[data-theme="dark-blue"]'),
};

const variable = (token: string) => `--midas-${token.replaceAll("/", "-")}`;

function valueIn(block: string, name: string) {
  const match = block.match(new RegExp(`^\\s*${name}:\\s*([^;]+);`, "m"));
  return match?.[1]?.trim().toLowerCase();
}

describe("theme.css", () => {
  it("cobre os 98 tokens de cor do Design System T2 2027", () => {
    expect(tokens).toHaveLength(98);
  });

  for (const mode of modes) {
    it(`define todos os tokens com o valor exato no tema ${mode}`, () => {
      for (const { token, modes: values } of tokens) {
        expect(valueIn(blocks[mode], variable(token)), `${token} (${mode})`).toBe(
          values[mode].hex.toLowerCase(),
        );
      }
    });
  }

  it("usa as cores em produção do DS 2027 no escuro", () => {
    const dark = blocks.Dark;
    expect(valueIn(dark, "--midas-surface-canvas")).toBe("#141517");
    expect(valueIn(dark, "--midas-surface-default")).toBe("#1e2125");
    expect(valueIn(dark, "--midas-content-primary")).toBe("#f2f4f6");
    expect(valueIn(dark, "--midas-content-secondary")).toBe("#c2c8ce");
    expect(valueIn(dark, "--midas-action-accent-bg")).toBe("#a9d5e8");
    expect(valueIn(dark, "--midas-action-accent-content")).toBe("#17232c");
    expect(valueIn(dark, "--midas-action-primary-border")).toBe("#a9d5e8");
    expect(valueIn(dark, "--midas-action-primary-content-hover")).toBe("#081b26");
  });

  it("usa o ciano escuro em texto, link e borda de controle no claro", () => {
    const light = blocks.Light;
    expect(valueIn(light, "--midas-content-link")).toBe("#007595");
    expect(valueIn(light, "--midas-focus-ring")).toBe("#007595");
    expect(valueIn(light, "--midas-action-primary-border")).toBe("#007595");
    expect(valueIn(light, "--midas-brand-content")).toBe("#007595");
  });

  it("não usa os azuis antigos como cor", () => {
    for (const hex of ["#009ece", "#0084ca", "#00b8db", "#00d3f2", "#53eafd", "#0092b8"]) {
      expect(css.toLowerCase()).not.toContain(hex);
    }
  });

  it("registra cada token como cor utilitária do Tailwind", () => {
    for (const { token } of tokens) {
      const name = variable(token).replace("--midas-", "");
      expect(css).toContain(`--color-${name}: var(--midas-${name});`);
    }
  });

  it("mantém os nomes antigos como alias dos novos", () => {
    const aliases: Record<string, string> = {
      background: "surface-canvas",
      foreground: "content-primary",
      card: "surface-default",
      popover: "overlay-surface",
      primary: "action-accent-bg",
      "primary-foreground": "action-accent-content",
      muted: "surface-muted",
      "muted-foreground": "content-secondary",
      destructive: "action-destructive-bg",
      border: "border-default",
      ring: "focus-ring",
    };
    for (const [old, novo] of Object.entries(aliases)) {
      expect(css).toContain(`--midas-${old}: var(--midas-${novo});`);
    }
  });

  it("deixa o escuro como padrão e trata o antigo dark-blue como escuro", () => {
    expect(css).toContain(':root,\n.dark,\n[data-theme="dark"],\n[data-theme="dark-blue"] {');
    expect(css).toContain('[data-theme="dark-blue"] *');
    expect(css).toContain(':root:not(.light, [data-theme="light"])');
  });

  it("mantém Geist e JetBrains Mono quando o projeto não define as variáveis do next/font", () => {
    expect(css).toContain(`--midas-font-sans: var(--font-geist-sans, "Geist"),`);
    expect(css).toContain(`var(--font-jetbrains-mono, "JetBrains Mono"),`);
    expect(css).not.toMatch(/var\(--font-(geist-sans|jetbrains-mono)\),/);
  });

  it("define as escalas de raio do DS", () => {
    expect(css).toContain("--midas-radius-sm: 6px;");
    expect(css).toContain("--midas-radius-lg: 10px;");
    expect(css).toContain("--midas-radius-2xl: 14px;");
    expect(css).toContain("--midas-radius-3xl: 18px;");
    expect(css).toContain("--midas-radius-control: var(--midas-radius-sm);");
    expect(css).toContain("--midas-radius-overlay: var(--midas-radius-lg);");
    expect(css).toContain("--midas-radius-container: var(--midas-radius-2xl);");
  });
});
