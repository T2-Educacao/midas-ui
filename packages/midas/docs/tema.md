---
title: "Tema e tokens"
description: "Visão geral dos tokens do Midas no Design System T2 2027 (variáveis --midas-*, 98 cores semânticas em Escuro e Claro, tipografia, escalas, elevação e grid), como ativar cada tema e como migrar dos nomes antigos."
---

O Midas segue o **Design System T2 2027** (repositório `T2-Educacao/design`): a seção "Cores em produção" vence qualquer outro hex, e tipografia, raios, espaçamento, elevação e ícones seguem o mesmo documento. Os tokens viram **variáveis CSS** com prefixo `--midas-` e utilitários do Tailwind sem prefixo (`--midas-surface-canvas` vira `bg-surface-canvas`).

## Mapa dos fundamentos

| Assunto | Doc | Exemplos de classes |
|---|---|---|
| Cores (98 tokens semânticos, 2 temas, aliases) | [Cores](./fundamentos/cores.md) | `bg-surface-canvas`, `text-content-secondary`, `border-border-subtle`, `bg-action-accent-bg` |
| Tipografia (Geist, JetBrains Mono, 16 text styles) | [Tipografia](./fundamentos/tipografia.md) | `text-heading-xl`, `text-body-md`, `text-label-sm`, `text-mono-md` |
| Escalas (espaçamento, controles, ícones, raios, borda) | [Escalas](./fundamentos/escalas.md) | `h-control-md`, `size-icon-sm`, `rounded-control`, `rounded-container` |
| Elevação, foco e materiais | [Elevação, foco e materiais](./fundamentos/elevacao-e-foco.md) | `shadow-elevation-card`, `focus-ring`, `material-glass` |
| Grid e breakpoints | [Grid](./fundamentos/grid.md) | `grid-midas`, `--midas-grid-columns` |

## Temas: Escuro e Claro

| Tema | Ativação |
|---|---|
| **Escuro** (padrão) | sem nada, classe `.dark` ou `data-theme="dark"` em qualquer ancestral |
| **Claro** | classe `.light` ou `data-theme="light"` em qualquer ancestral (normalmente o `<html>`) |

- O escuro é o padrão, como no site t2.com.br: grafite `#141517`, texto `#F2F4F6`, acento `#A9D5E8`.
- Não existe mais tema azul. Um valor salvo como `dark-blue` continua aceito e mostra o escuro.
- A variante `dark:` do Tailwind vale no escuro, inclusive quando a página não declara tema.
- Os tokens são idênticos nos dois temas; só os valores mudam. Por isso quase nunca é preciso escrever `dark:`.
- O tema vale para toda a subárvore: dá para ter um bloco `data-theme="light"` dentro de uma página escura.
- Com `next-themes`: `<ThemeProvider attribute="data-theme" defaultTheme="dark" themes={["dark", "light"]}>`. Com `attribute="class"` também funciona (`.dark` e `.light`).

Certo, o token muda com o tema:

```tsx
<div className="bg-surface-default text-content-primary" />
```

Evite duplicar o tema na mão:

```tsx
<div className="bg-white dark:bg-slate-900" />
```

## Famílias de token

| Grupo | Prefixo da variável | Exemplo |
|---|---|---|
| Cor semântica | `--midas-<grupo>-<nome>` | `--midas-content-secondary`, `--midas-action-accent-bg-hover`, `--midas-status-danger-subtle` |
| Cor (nomes antigos, alias) | `--midas-background`, `--midas-primary`... | veja a tabela abaixo |
| Fonte | `--midas-font-sans`, `--midas-font-mono` | |
| Tipografia | `--midas-font-size-*`, `--midas-line-height-*`, `--midas-font-weight-*`, `--midas-tracking-*` | |
| Espaçamento | `--midas-space-*` | `--midas-space-6` |
| Tamanho | `--midas-size-control-*`, `--midas-size-icon-*` | |
| Raio | `--midas-radius-*` | `--midas-radius-control` |
| Borda / opacidade | `--midas-border-width-*`, `--midas-opacity-disabled` | |
| Elevação / foco | `--midas-elevation-*`, `--midas-focus-ring-shadow` | |
| Blur | `--midas-blur-*` | |
| Grid | `--midas-grid-columns`, `--midas-grid-gutter`, `--midas-grid-margin`, `--midas-grid-max-width` | |
| Camadas | `--midas-z-overlay`, `--midas-z-popup` | |

## Nomes antigos viraram alias

Os nomes herdados do shadcn (`background`, `foreground`, `card`, `primary`, `muted`, `border`...) continuam funcionando, apontando para os novos tokens. Resumo (tabela completa em [Cores](./fundamentos/cores.md#nomes-antigos-aliases)):

| Antigo | Novo |
|---|---|
| `background` / `foreground` | `surface-canvas` / `content-primary` |
| `card` | `surface-default` |
| `popover` | `overlay-surface` |
| `primary` | `action-accent-bg` (acento `#A9D5E8`) com `action-accent-content` |
| `secondary` | `action-secondary-bg` com `action-secondary-content` |
| `muted` / `muted-foreground` | `surface-muted` / `content-secondary` |
| `accent` | `state-hover` |
| `destructive`, `success`, `warning`, `info` | `action-destructive-bg`, `status-success-fill`, `status-warning-fill`, `status-info-fill` |
| `border`, `input` | `border-default` |
| `ring` | `focus-ring` |
| `chart-1` a `chart-8` | mesmo nome, valores do DS 2027 |

O botão primário do DS 2027 é contornado (`action-primary-*`, fundo transparente). Quem usava `action-primary-bg` como fundo sólido neutro passa a usar `action-neutral-*`.

Em código novo use os nomes novos. Os aliases existem para migração gradual e não serão removidos sem aviso de quebra.

## Camadas (z-index)

Os overlays e popups usam variáveis, para encaixar o Midas em projetos com camadas próprias:

| Variável | Padrão | Usada por |
|---|---|---|
| `--midas-z-overlay` | `50` | Dialog (fundo e conteúdo) |
| `--midas-z-popup` | `50` | Select, DropdownMenu, Popover, Combobox, DatePicker, Tooltip |

Para que menus abram acima de modais antigos do projeto, sobrescreva no CSS global:

```css
:root {
  --midas-z-overlay: 1000;
  --midas-z-popup: 1100;
}
```

## Sobrescrever um token

Para ajustar um valor num projeto específico, redefina a variável **depois** do import, no seletor do tema que quiser alterar:

```css
@import "tailwindcss";
@import "@t2-educacao/midas/theme.css";

:root {
  --midas-z-popup: 1100;
}

[data-theme="light"] {
  --midas-surface-canvas: #ffffff;
}
```

Também dá para aplicar só numa área: `<section style={{ "--midas-surface-canvas": "#191c1f" } as React.CSSProperties}>`. Use com moderação: se todo projeto precisa sobrescrever o mesmo token, o valor deve mudar no Design System T2 e no Midas.

## Tailwind v3

Em projetos Tailwind v3, o preset `@t2-educacao/midas/tailwind-preset` expõe as mesmas cores semânticas, aliases, raios (inclusive `rounded-control`), fontes, sombras (`shadow-elevation-*`, `shadow-focus-ring*`), alturas (`h-control-md`) e text styles (`text-heading-xl`). Os utilitários `material-*`, `focus-ring*`, `grid-midas` e `opacity-disabled` são do Tailwind v4 (`theme.css`); no v3 use as sombras e variáveis `--midas-*` equivalentes. Veja [Instalação](./instalacao.md).
