---
title: "Cores"
description: "Os 98 tokens semânticos de cor do Midas no Design System T2 2027, em Escuro (padrão) e Claro: nome, classe Tailwind, valor por tema, quando usar e o que não fazer. Inclui o mapa dos nomes antigos (primary, card, muted...) para os novos."
---

As cores do Midas seguem o **Design System T2 2027** (repositório `T2-Educacao/design`, seção "Cores em produção"): grafite, texto claro e acento `#A9D5E8`, o que o site t2.com.br pinta. O tema escuro é o padrão; o claro usa os mesmos tons invertidos. Não existe mais o tema Dark Blue, e o azul da plataforma (`#009ECE`) e os ciano antigos (`#0084CA`, `#00B8DB`, `#00D3F2`) não são cor do Midas.

A cor tem três camadas: **paleta do DS** (neutros, acento, avisos, gráficos e cores de apoio) → **tokens semânticos** (nomeados pela função, com um valor por tema) → componentes. Você só usa os semânticos. Nenhuma cor nova nasce fora da paleta do DS e dos primitivos do Tailwind v4 usados nos tons suaves de status.

Cada token é uma variável CSS `--midas-<grupo>-<nome>` e vira utilitário do Tailwind sem prefixo: `--midas-surface-canvas` vira `bg-surface-canvas`, `text-content-secondary` vem de `--midas-content-secondary`, `border-border-subtle` de `--midas-border-subtle`, e assim por diante (`bg-`, `text-`, `border-`, `ring-`, `fill-`, `from-`... qualquer prefixo de cor).

## Paleta do DS 2027

| Papel | Escuro (padrão) | Claro |
|---|---|---|
| Fundo | `#141517` | `#F2F4F6` |
| Menu e campo | `#191C1F` | `#FFFFFF` |
| Card | `#1E2125` | `#FFFFFF` |
| Hover de menu | `#24282D` | `#F2F4F6` |
| Card ativo | `#28333B` | `#D7E1E7` |
| Borda | `#383E46` e `#52636F` | `#D7E1E7` |
| Texto | `#F2F4F6` | `#141517` |
| Texto de apoio | `#C2C8CE` | `#383E46` |
| Acento | `#A9D5E8` | `#A9D5E8` (fundo); `#007595` para texto, link e borda de controle |
| Acento no hover | `#D4EFFA` | `#D4EFFA` |
| Texto do botão contornado | `#D7E1E7` | `#141517` |
| Texto do botão no hover | `#081B26` | `#081B26` |
| Texto sobre o acento | `#17232C` | `#17232C` |

Avisos: sucesso `#008236`, atenção `#E17100` (texto `#0A0A0A`), perigo `#DC2626`, informação `#155DFC`. Gráficos: `#00A6F4`, `#8E51FF`, `#00BC7D`, `#FE9A00`. Cores de apoio: verde-menta `#36EFC7` e amarelo `#FEE575`.

## Como escolher

1. Pergunte **onde** a cor entra: fundo de página (`surface-*`), algo que flutua (`overlay-*`), texto/ícone (`content-*`), linha (`border-*`), campo (`field-*`), botão (`action-*`), item selecionado (`selection-*`), mensagem de status (`status-*`).
2. Fundo colorido leva sempre o par de conteúdo: `bg-action-accent-bg text-action-accent-content`, `bg-status-danger-fill text-status-danger-on-fill`.
3. O tema troca o valor sozinho. Não escreva `dark:` para cores que já são tokens.
4. Nunca use hex, `rgb()`, `bg-[#...]` nem a paleta padrão do Tailwind (`bg-blue-500`).

```tsx
<div className="rounded-container border border-border-subtle bg-surface-default p-5 shadow-elevation-card">
  <p className="text-body-md text-content-primary">Trilha de investimentos</p>
  <p className="text-body-sm text-content-secondary">12 aulas</p>
  <span className="rounded-pill bg-status-success-subtle px-2 text-label-sm text-status-success-content">
    Concluída
  </span>
</div>
```

## Temas

| Tema | Como ativar | Característica |
|---|---|---|
| Escuro (padrão) | sem nada (`:root`), classe `.dark` ou `data-theme="dark"` | Grafite `#141517`, texto `#F2F4F6`, acento `#A9D5E8` |
| Claro | classe `.light` ou `data-theme="light"` | Fundo `#F2F4F6`, texto `#141517`, mesmo acento |

Um valor antigo `data-theme="dark-blue"` continua funcionando e mostra o escuro. A variante `dark:` do Tailwind vale no escuro, inclusive quando a página não declara tema. A estrutura dos tokens é idêntica nos dois temas; só os valores mudam. O tema é contexto, não variante de componente.

## Superfícies (surface)

Camadas de fundo da página. Do mais baixo (canvas) ao padrão de containers (default) e áreas discretas (muted).

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-surface-canvas` | `bg-surface-canvas` `text-surface-canvas` `border-surface-canvas` | `#141517` | `#f2f4f6` | Fundo da página. No escuro é o grafite do site t2.com.br. |
| `--midas-surface-default` | `bg-surface-default` `text-surface-default` `border-surface-default` | `#1e2125` | `#ffffff` | Superfície padrão de containers (cards, painéis) sobre o canvas. |
| `--midas-surface-muted` | `bg-surface-muted` `text-surface-muted` `border-surface-muted` | `#24282d` | `#d7e1e7` | Superfície discreta: trilhos, fundos de seção, skeleton, lista de abas. |

**Não faça:** Não use `surface-*` para algo que flutua (menu, popover, tooltip): isso é `overlay-surface`. Não use `surface-muted` em botão ou campo.

## Sobreposições (overlay)

Tudo que flutua acima da página fica um nível acima da superfície em que abriu: `overlay-surface` + `overlay-border` + `shadow-elevation-overlay`.

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-overlay-border` | `bg-overlay-border` `text-overlay-border` `border-overlay-border` | `#383e46` | `#d7e1e7` | Borda de elementos sobrepostos (overlay/surface). |
| `--midas-overlay-hover` | `bg-overlay-hover` `text-overlay-hover` `border-overlay-hover` | `#24282d` | `#f2f4f6` | Hover de itens dentro de overlays (ex.: item de menu). |
| `--midas-overlay-surface` | `bg-overlay-surface` `text-overlay-surface` `border-overlay-surface` | `#1e2125` | `#ffffff` | Fundo de tudo que flutua: dropdown, popover, combobox, date picker, menus. |

**Não faça:** Não use `bg-surface-default` em menu/popover. Não use `overlay-*` em cards fixos na página.

## Conteúdo (content)

Texto e ícones. `content-primary` é o padrão; `content-secondary` apoia; `content-disabled` só em desabilitado.

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-content-disabled` | `bg-content-disabled` `text-content-disabled` `border-content-disabled` | `#52636f` | `#52636f` | Texto e ícones de elementos desabilitados (isento de contraste WCAG, nunca como único sinal). |
| `--midas-content-inverse` | `bg-content-inverse` `text-content-inverse` `border-content-inverse` | `#141517` | `#f2f4f6` | Texto sobre superfície invertida. |
| `--midas-content-link` | `bg-content-link` `text-content-link` `border-content-link` | `#a9d5e8` | `#007595` | Links de texto. Acento no escuro, ciano escuro no claro (contraste ≥ 4,5:1). |
| `--midas-content-primary` | `bg-content-primary` `text-content-primary` `border-content-primary` | `#f2f4f6` | `#141517` | Texto e ícones principais. Uso padrão para conteúdo. |
| `--midas-content-secondary` | `bg-content-secondary` `text-content-secondary` `border-content-secondary` | `#c2c8ce` | `#383e46` | Texto e ícones de apoio: descrições, metadados, placeholders. Contraste ≥ 4,5:1 em todas as superfícies. |

**Não faça:** Não use `content-disabled` como único sinal de desabilitado. Não use `content-secondary` em texto sobre cor sólida (use o `*-content`/`*-on-fill` da cor).

## Bordas (border)

`border-default` delimita controles interativos; `border-subtle` é decorativa (cards, divisores); `border-strong` dá ênfase e hover. No escuro, `#52636F` sobre o canvas `#141517` dá cerca de 2,9:1, valor do próprio DS 2027 (pendência registrada em `docs/decisoes/0004-design-system-t2-2027.md`).

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-border-default` | `bg-border-default` `text-border-default` `border-border-default` | `#52636f` | `#52636f` | Limite de controles interativos: inputs, selects, checkbox, radio, switch desligado. |
| `--midas-border-strong` | `bg-border-strong` `text-border-strong` `border-border-strong` | `#c2c8ce` | `#383e46` | Borda em hover de controles e ênfase. |
| `--midas-border-subtle` | `bg-border-subtle` `text-border-subtle` `border-border-subtle` | `#383e46` | `#d7e1e7` | Divisores e contornos decorativos (cards, separadores). Não usar como limite de controle. |

**Não faça:** Não use `border-subtle` como limite de input, select, checkbox ou radio.

## Campos (field)

Fundo de input, select, textarea e date picker, em repouso e hover.

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-field-bg` | `bg-field-bg` `text-field-bg` `border-field-bg` | `#191c1f` | `#ffffff` | Fundo de campos (input, select, textarea, date picker). No escuro é o tom de menu do site. |
| `--midas-field-bg-hover` | `bg-field-bg-hover` `text-field-bg-hover` `border-field-bg-hover` | `#24282d` | `#f2f4f6` | Fundo de campos em hover. |

**Não faça:** Não use `field-bg` em botões ou cards.

## Ação primária (action-primary)

Botão primário do DS 2027: **contorno** no acento, fundo transparente e texto `#D7E1E7` no escuro. No hover o fundo enche com `#A9D5E8` e o texto vira `#081B26`. No claro o contorno usa o ciano escuro `#007595`, porque `#A9D5E8` não passa de 3:1 sobre fundo claro. Os dois `gradient-*` alimentam a variante `gradient-neutral`.

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-action-primary-bg` | `bg-action-primary-bg` `text-action-primary-bg` `border-action-primary-bg` | `transparent` | `transparent` | Fundo do botão primário: transparente (contorno). |
| `--midas-action-primary-bg-hover` | `bg-action-primary-bg-hover` `text-action-primary-bg-hover` `border-action-primary-bg-hover` | `#a9d5e8` | `#a9d5e8` | Hover do primário: o contorno enche com o acento. |
| `--midas-action-primary-bg-pressed` | `bg-action-primary-bg-pressed` `text-action-primary-bg-pressed` `border-action-primary-bg-pressed` | `#d4effa` | `#d4effa` | Pressionado do primário. |
| `--midas-action-primary-border` | `bg-action-primary-border` `text-action-primary-border` `border-action-primary-border` | `#a9d5e8` | `#007595` | Borda do botão primário (contorno no acento). |
| `--midas-action-primary-content` | `bg-action-primary-content` `text-action-primary-content` `border-action-primary-content` | `#d7e1e7` | `#141517` | Texto do botão contornado. |
| `--midas-action-primary-content-hover` | `bg-action-primary-content-hover` `text-action-primary-content-hover` `border-action-primary-content-hover` | `#081b26` | `#081b26` | Texto do botão primário no hover, sobre o acento. |
| `--midas-action-primary-gradient-bottom` | `bg-action-primary-gradient-bottom` `text-action-primary-gradient-bottom` `border-action-primary-gradient-bottom` | `#1e2125` | `#f2f4f6` | Base do degradê neutro (variante gradient-neutral). |
| `--midas-action-primary-gradient-top` | `bg-action-primary-gradient-top` `text-action-primary-gradient-top` `border-action-primary-gradient-top` | `#28333b` | `#ffffff` | Topo do degradê neutro (variante gradient-neutral). |

**Não faça:** Não use `action-primary-bg` como fundo sólido: ele é transparente. Para um fundo neutro cheio, use `action-neutral-*`.

## Ação neutra (action-neutral)

Fundo sólido neutro e invertido: grafite no claro, claro no escuro. Usado por tooltip, toast, tag e badge inversos, aba ativa sólida, slider e paginação no tom neutro, checkbox/radio/switch com `tone="neutral"`.

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-action-neutral-bg` | `bg-action-neutral-bg` `text-action-neutral-bg` `border-action-neutral-bg` | `#f2f4f6` | `#141517` | Fundo sólido neutro e invertido (grafite no claro, claro no escuro): tooltip, tag e badge inversos, aba ativa sólida. |
| `--midas-action-neutral-bg-hover` | `bg-action-neutral-bg-hover` `text-action-neutral-bg-hover` `border-action-neutral-bg-hover` | `#d7e1e7` | `#1e2125` | Hover do fundo neutro invertido. |
| `--midas-action-neutral-bg-pressed` | `bg-action-neutral-bg-pressed` `text-action-neutral-bg-pressed` `border-action-neutral-bg-pressed` | `#c2c8ce` | `#383e46` | Pressionado do fundo neutro invertido. |
| `--midas-action-neutral-content` | `bg-action-neutral-content` `text-action-neutral-content` `border-action-neutral-content` | `#141517` | `#f2f4f6` | Texto e ícone sobre o fundo neutro invertido. |

**Não faça:** Não use como botão de ação: botão é `action-primary` (contorno) ou `action-accent` (destaque).

## Ação de destaque (action-accent)

Botão de destaque: fundo `#A9D5E8` com texto `#17232C`, igual nos dois temas. É o que `bg-primary` aponta. Contraste texto/fundo de cerca de 10:1.

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-action-accent-bg` | `bg-action-accent-bg` `text-action-accent-bg` `border-action-accent-bg` | `#a9d5e8` | `#a9d5e8` | Fundo do botão de destaque: o acento #A9D5E8. |
| `--midas-action-accent-bg-hover` | `bg-action-accent-bg-hover` `text-action-accent-bg-hover` `border-action-accent-bg-hover` | `#d4effa` | `#d4effa` | Hover do destaque. |
| `--midas-action-accent-bg-pressed` | `bg-action-accent-bg-pressed` `text-action-accent-bg-pressed` `border-action-accent-bg-pressed` | `#d7e1e7` | `#d7e1e7` | Pressionado do destaque. |
| `--midas-action-accent-content` | `bg-action-accent-content` `text-action-accent-content` `border-action-accent-content` | `#17232c` | `#17232c` | Texto sobre o acento. |
| `--midas-action-accent-gradient-bottom` | `bg-action-accent-gradient-bottom` `text-action-accent-gradient-bottom` `border-action-accent-gradient-bottom` | `#a9d5e8` | `#a9d5e8` | Base do degradê de destaque. |
| `--midas-action-accent-gradient-top` | `bg-action-accent-gradient-top` `text-action-accent-gradient-top` `border-action-accent-gradient-top` | `#d4effa` | `#d4effa` | Topo do degradê de destaque. |

**Não faça:** Não use para texto corrido ou links (use `content-link`/`brand-content`). Nunca texto branco sobre o acento.

## Ação secundária (action-secondary)

Botão neutro em superfície, com `action-secondary-border`.

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-action-secondary-bg` | `bg-action-secondary-bg` `text-action-secondary-bg` `border-action-secondary-bg` | `#1e2125` | `#ffffff` | Fundo da ação secundária, com action/secondary/border. |
| `--midas-action-secondary-bg-hover` | `bg-action-secondary-bg-hover` `text-action-secondary-bg-hover` `border-action-secondary-bg-hover` | `#24282d` | `#f2f4f6` | Hover da ação secundária. |
| `--midas-action-secondary-bg-pressed` | `bg-action-secondary-bg-pressed` `text-action-secondary-bg-pressed` `border-action-secondary-bg-pressed` | `#28333b` | `#d7e1e7` | Pressed da ação secundária. |
| `--midas-action-secondary-border` | `bg-action-secondary-border` `text-action-secondary-border` `border-action-secondary-border` | `#383e46` | `#d7e1e7` | Borda da ação secundária (botão claro/elevado). |
| `--midas-action-secondary-content` | `bg-action-secondary-content` `text-action-secondary-content` `border-action-secondary-content` | `#f2f4f6` | `#141517` | Texto/ícone sobre action/secondary/bg. |

**Não faça:** Não use para a ação principal da tela.

## Ação destrutiva (action-destructive)

Excluir, remover, encerrar. `#DC2626` nos dois temas, texto branco (4,8:1).

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-action-destructive-bg` | `bg-action-destructive-bg` `text-action-destructive-bg` `border-action-destructive-bg` | `#dc2626` | `#dc2626` | Fundo de ações destrutivas (excluir, remover). |
| `--midas-action-destructive-bg-hover` | `bg-action-destructive-bg-hover` `text-action-destructive-bg-hover` `border-action-destructive-bg-hover` | `#c10007` | `#c10007` | Hover de ação destrutiva. |
| `--midas-action-destructive-bg-pressed` | `bg-action-destructive-bg-pressed` `text-action-destructive-bg-pressed` `border-action-destructive-bg-pressed` | `#9f0712` | `#9f0712` | Pressed de ação destrutiva. |
| `--midas-action-destructive-content` | `bg-action-destructive-content` `text-action-destructive-content` `border-action-destructive-content` | `#ffffff` | `#ffffff` | Texto/ícone sobre action/destructive/bg. |

**Não faça:** Não use para erro de validação (use `status-danger-*`).

## Estados neutros (state)

Hover e pressed neutros globais: ghost buttons, itens de lista, tabs, sidebar. No escuro, hover de menu `#24282D` e card ativo `#28333B`.

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-state-hover` | `bg-state-hover` `text-state-hover` `border-state-hover` | `#24282d` | `#d7e1e780` | Hover neutro global: ghost buttons, itens de lista, tabs, sidebar. |
| `--midas-state-pressed` | `bg-state-pressed` `text-state-pressed` `border-state-pressed` | `#28333b` | `#d7e1e7` | Pressionado neutro global (no escuro, o card ativo do site). |

**Não faça:** Não use em itens dentro de overlay (use `overlay-hover`). Disabled não tem hover.

## Seleção (selection)

Itens selecionados no acento: opções, chips, linhas, menu ativo, dia do calendário, checkbox marcado.

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-selection-bg` | `bg-selection-bg` `text-selection-bg` `border-selection-bg` | `#28333b` | `#a9d5e833` | Fundo de itens selecionados (opções, chips, linhas, menu ativo). |
| `--midas-selection-border` | `bg-selection-border` `text-selection-border` `border-selection-border` | `#a9d5e8` | `#007595` | Borda de itens selecionados. Contraste ≥ 3:1. |
| `--midas-selection-content` | `bg-selection-content` `text-selection-content` `border-selection-content` | `#a9d5e8` | `#007595` | Texto/ícone de itens selecionados sobre selection/bg. |
| `--midas-selection-fill` | `bg-selection-fill` `text-selection-fill` `border-selection-fill` | `#a9d5e8` | `#007595` | Preenchimento sólido de seleção: checkbox, radio, switch, dia do calendário, stepper. |
| `--midas-selection-on-fill` | `bg-selection-on-fill` `text-selection-on-fill` `border-selection-on-fill` | `#17232c` | `#ffffff` | Texto/ícone sobre selection/fill. |

**Não faça:** Não use `selection-*` para foco (use `focus-ring`) nem para ação de destaque.

## Foco (focus)

`focus-ring` é a cor da borda em foco; `focus-halo` é o halo translúcido de 4px ao redor. Veja [Elevação e foco](./elevacao-e-foco.md).

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-focus-halo` | `bg-focus-halo` `text-focus-halo` `border-focus-halo` | `#a9d5e84d` | `#a9d5e899` | Halo de foco de 4px ao redor do controle. |
| `--midas-focus-ring` | `bg-focus-ring` `text-focus-ring` `border-focus-ring` | `#a9d5e8` | `#007595` | Borda de foco. Contraste ≥ 3:1 nos dois temas. |
| `--midas-focus-halo-danger` | `bg-focus-halo-danger` `text-focus-halo-danger` `border-focus-halo-danger` | `#dc26263d` | `#dc262629` | Halo de foco em estado de erro. |
| `--midas-focus-halo-neutral` | `bg-focus-halo-neutral` `text-focus-halo-neutral` `border-focus-halo-neutral` | `#f2f4f629` | `#14151717` | Halo de foco neutro. |

**Não faça:** Não remova o anel de foco. Não use `focus-ring` como cor de texto.

## Desabilitado (disabled)

Fundo e borda de controles desabilitados. Texto/ícone desabilitado usa `content-disabled`. Opacidade de desabilitado: 50%.

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-disabled-bg` | `bg-disabled-bg` `text-disabled-bg` `border-disabled-bg` | `#24282d` | `#f2f4f6` | Fundo de controles desabilitados. |
| `--midas-disabled-border` | `bg-disabled-border` `text-disabled-border` `border-disabled-border` | `#383e46` | `#d7e1e7` | Borda de controles desabilitados. |

**Não faça:** Disabled nunca é o único sinal; combine com `aria-disabled`/`disabled` e `opacity-disabled`.

## Status (status)

Avisos do DS 2027: sucesso `#008236`, atenção `#E17100` (texto `#0A0A0A`), perigo `#DC2626`, informação `#155DFC`. Os tons suaves (`subtle`, `border`, `content`) vêm dos primitivos do Tailwind v4. Alert/banner: `subtle` + `border` + `content`. Badge sólido: `fill` + `on-fill`.

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-status-danger-border` | `bg-status-danger-border` `text-status-danger-border` `border-status-danger-border` | `#9f0712` | `#ffc9c9` | Borda de containers de erro/perigo. |
| `--midas-status-danger-content` | `bg-status-danger-content` `text-status-danger-content` `border-status-danger-content` | `#ff6467` | `#c10007` | Texto/ícone de erro/perigo sobre surfaces e sobre status/danger/subtle (≥ 4,5:1). |
| `--midas-status-danger-fill` | `bg-status-danger-fill` `text-status-danger-fill` `border-status-danger-fill` | `#dc2626` | `#dc2626` | Preenchimento sólido de perigo (#DC2626). Não é cor de texto. |
| `--midas-status-danger-on-fill` | `bg-status-danger-on-fill` `text-status-danger-on-fill` `border-status-danger-on-fill` | `#ffffff` | `#ffffff` | Texto/ícone sobre status/danger/fill. |
| `--midas-status-danger-subtle` | `bg-status-danger-subtle` `text-status-danger-subtle` `border-status-danger-subtle` | `#460809` | `#fef2f2` | Fundo suave de mensagens de erro/perigo (alerts, badges subtle). |
| `--midas-status-info-border` | `bg-status-info-border` `text-status-info-border` `border-status-info-border` | `#193cb8` | `#bedbff` | Borda de containers de informação. |
| `--midas-status-info-content` | `bg-status-info-content` `text-status-info-content` `border-status-info-content` | `#51a2ff` | `#1447e6` | Texto/ícone de informação sobre surfaces e sobre status/info/subtle (≥ 4,5:1). |
| `--midas-status-info-fill` | `bg-status-info-fill` `text-status-info-fill` `border-status-info-fill` | `#155dfc` | `#155dfc` | Preenchimento sólido de informação (#155DFC). Não é cor de texto. |
| `--midas-status-info-on-fill` | `bg-status-info-on-fill` `text-status-info-on-fill` `border-status-info-on-fill` | `#ffffff` | `#ffffff` | Texto/ícone sobre status/info/fill. |
| `--midas-status-info-subtle` | `bg-status-info-subtle` `text-status-info-subtle` `border-status-info-subtle` | `#162456` | `#eff6ff` | Fundo suave de mensagens de informação (alerts, badges subtle). |
| `--midas-status-success-border` | `bg-status-success-border` `text-status-success-border` `border-status-success-border` | `#016630` | `#b9f8cf` | Borda de containers de sucesso. |
| `--midas-status-success-content` | `bg-status-success-content` `text-status-success-content` `border-status-success-content` | `#05df72` | `#008236` | Texto/ícone de sucesso sobre surfaces e sobre status/success/subtle (≥ 4,5:1). |
| `--midas-status-success-fill` | `bg-status-success-fill` `text-status-success-fill` `border-status-success-fill` | `#008236` | `#008236` | Preenchimento sólido de sucesso (#008236). Não é cor de texto. |
| `--midas-status-success-on-fill` | `bg-status-success-on-fill` `text-status-success-on-fill` `border-status-success-on-fill` | `#ffffff` | `#ffffff` | Texto/ícone sobre status/success/fill. |
| `--midas-status-success-subtle` | `bg-status-success-subtle` `text-status-success-subtle` `border-status-success-subtle` | `#032e15` | `#f0fdf4` | Fundo suave de mensagens de sucesso (alerts, badges subtle). |
| `--midas-status-warning-border` | `bg-status-warning-border` `text-status-warning-border` `border-status-warning-border` | `#973c00` | `#fee685` | Borda de containers de atenção. |
| `--midas-status-warning-content` | `bg-status-warning-content` `text-status-warning-content` `border-status-warning-content` | `#ffb900` | `#bb4d00` | Texto/ícone de atenção sobre surfaces e sobre status/warning/subtle (≥ 4,5:1). |
| `--midas-status-warning-fill` | `bg-status-warning-fill` `text-status-warning-fill` `border-status-warning-fill` | `#e17100` | `#e17100` | Preenchimento sólido de atenção (#E17100), com texto #0A0A0A. Não é cor de texto. |
| `--midas-status-warning-on-fill` | `bg-status-warning-on-fill` `text-status-warning-on-fill` `border-status-warning-on-fill` | `#0a0a0a` | `#0a0a0a` | Texto/ícone sobre status/warning/fill. |
| `--midas-status-warning-subtle` | `bg-status-warning-subtle` `text-status-warning-subtle` `border-status-warning-subtle` | `#461901` | `#fffbeb` | Fundo suave de mensagens de atenção (alerts, badges subtle). |

**Não faça:** `fill` não é cor de texto: texto de status usa `*-content`. Não troque o significado (success para erro etc.).

## Materiais (material)

Vidro, scrim, tint, on-media e sheen, feitos com os neutros e o acento do DS com transparência. Só sobre imagem, vídeo ou gradiente. Use com as classes `material-*` de [Elevação e foco](./elevacao-e-foco.md).

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-material-glass-bg` | `bg-material-glass-bg` `text-material-glass-bg` `border-material-glass-bg` | `#f2f4f614` | `#ffffff59` |  |
| `--midas-material-glass-border` | `bg-material-glass-border` `text-material-glass-border` `border-material-glass-border` | `#f2f4f647` | `#ffffffe5` |  |
| `--midas-material-glass-surface` | `bg-material-glass-surface` `text-material-glass-surface` `border-material-glass-surface` | `#141517d6` | `#ffffffcc` | Superfície translúcida forte (frosted-strong). |
| `--midas-material-on-media-bg` | `bg-material-on-media-bg` `text-material-on-media-bg` `border-material-on-media-bg` | `#f2f4f6` | `#f2f4f6` |  |
| `--midas-material-on-media-bg-content` | `bg-material-on-media-bg-content` `text-material-on-media-bg-content` `border-material-on-media-bg-content` | `#141517` | `#141517` |  |
| `--midas-material-on-media-content` | `bg-material-on-media-content` `text-material-on-media-content` `border-material-on-media-content` | `#f2f4f6` | `#f2f4f6` |  |
| `--midas-material-scrim-bg` | `bg-material-scrim-bg` `text-material-scrim-bg` `border-material-scrim-bg` | `#14151773` | `#14151773` |  |
| `--midas-material-scrim-border` | `bg-material-scrim-border` `text-material-scrim-border` `border-material-scrim-border` | `#f2f4f629` | `#f2f4f629` |  |
| `--midas-material-sheen` | `bg-material-sheen` `text-material-sheen` `border-material-sheen` | `#f2f4f659` | `#ffffff2e` | Brilho de 1px no topo de botões sólidos/degradê (acabamento flat). |
| `--midas-material-tint-bg` | `bg-material-tint-bg` `text-material-tint-bg` `border-material-tint-bg` | `#a9d5e838` | `#a9d5e847` |  |
| `--midas-material-tint-border` | `bg-material-tint-border` `text-material-tint-border` `border-material-tint-border` | `#d4effa59` | `#d4effa73` |  |

**Não faça:** Não use sobre fundo liso (perde o efeito e o contraste). Scrim e on-media são fixos nos dois temas.

## Marca (brand)

Acento da marca para destaques, ilustrações e acentos. Ações usam `action-accent`.

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-brand-content` | `bg-brand-content` `text-brand-content` `border-brand-content` | `#a9d5e8` | `#007595` | Texto/ícone na cor de marca sobre superfícies neutras (≥ 4,5:1). |
| `--midas-brand-on-primary` | `bg-brand-on-primary` `text-brand-on-primary` `border-brand-on-primary` | `#17232c` | `#17232c` | Texto/ícone sobre brand/primary. |
| `--midas-brand-primary` | `bg-brand-primary` `text-brand-primary` `border-brand-primary` | `#a9d5e8` | `#a9d5e8` | Acento da marca (#A9D5E8) para destaques e ilustrações. Ações usam action/accent. |

**Não faça:** Não use `brand-primary` como cor de texto em fundo claro (use `brand-content`). Não use outro azul no lugar do acento.

## Gráficos (chart)

As séries mantêm a ordem de matiz de sempre (1 ciano, 2 céu, 3 violeta, 4 esmeralda, 5 âmbar, 6 rosa, 7 teal, 8 laranja), preenchida só com cores do DS 2027: o acento, as quatro cores de gráfico (`#00A6F4`, `#8E51FF`, `#00BC7D`, `#FE9A00`), o perigo `#DC2626`, a menta de apoio `#36EFC7` e o laranja de atenção `#E17100`. Quem escolhe série pelo matiz não precisa mudar nada.

| Token (variável) | Classes | Escuro | Claro | Quando usar |
|---|---|---|---|---|
| `--midas-chart-1` | `bg-chart-1` `text-chart-1` `border-chart-1` | `#a9d5e8` | `#007595` | Série 1, ciano: o acento no escuro, o ciano escuro no claro. |
| `--midas-chart-2` | `bg-chart-2` `text-chart-2` `border-chart-2` | `#00a6f4` | `#00a6f4` | Série 2, céu (#00A6F4). |
| `--midas-chart-3` | `bg-chart-3` `text-chart-3` `border-chart-3` | `#8e51ff` | `#8e51ff` | Série 3, violeta (#8E51FF). |
| `--midas-chart-4` | `bg-chart-4` `text-chart-4` `border-chart-4` | `#00bc7d` | `#00bc7d` | Série 4, esmeralda (#00BC7D). |
| `--midas-chart-5` | `bg-chart-5` `text-chart-5` `border-chart-5` | `#fe9a00` | `#fe9a00` | Série 5, âmbar (#FE9A00). |
| `--midas-chart-6` | `bg-chart-6` `text-chart-6` `border-chart-6` | `#dc2626` | `#dc2626` | Série 6, rosa: o vermelho de perigo do DS (#DC2626). |
| `--midas-chart-7` | `bg-chart-7` `text-chart-7` `border-chart-7` | `#36efc7` | `#008236` | Série 7, teal: verde-menta de apoio no escuro, verde de sucesso no claro. |
| `--midas-chart-8` | `bg-chart-8` `text-chart-8` `border-chart-8` | `#e17100` | `#e17100` | Série 8, laranja: o laranja de atenção do DS (#E17100). |

**Não faça:** Não use as cores de série para significado de status (verde = sucesso, vermelho = erro).

## Nomes antigos (aliases)

Os nomes herdados do shadcn continuam existindo como **alias** dos tokens novos, para o código existente não quebrar. Em código novo, prefira os tokens semânticos.

| Nome antigo (classe) | Aponta para | Observação |
|---|---|---|
| `background` | `surface-canvas` | |
| `foreground` | `content-primary` | |
| `card` / `card-foreground` | `surface-default` / `content-primary` | |
| `popover` / `popover-foreground` | `overlay-surface` / `content-primary` | |
| `primary` / `primary-foreground` | `action-accent-bg` / `action-accent-content` | O acento `#A9D5E8`. Como fundo, sempre com `primary-foreground`; como texto no claro, use `brand-content` |
| `secondary` / `secondary-foreground` | `action-secondary-bg` / `action-secondary-content` | |
| `muted` / `muted-foreground` | `surface-muted` / `content-secondary` | |
| `accent` / `accent-foreground` | `state-hover` / `content-primary` | Hover de itens de menu |
| `destructive` / `destructive-foreground` | `action-destructive-bg` / `action-destructive-content` | |
| `success` / `success-foreground` | `status-success-fill` / `status-success-on-fill` | |
| `warning` / `warning-foreground` | `status-warning-fill` / `status-warning-on-fill` | |
| `info` / `info-foreground` | `status-info-fill` / `status-info-on-fill` | |
| `border` | `border-default` | |
| `input` | `border-default` | |
| `ring` | `focus-ring` | |

Os aliases são redeclarados em cada tema, então funcionam também em áreas aninhadas (`<section data-theme="light">` dentro de uma página escura).

## Sobrescrever um token

Redefina a variável **depois** do import, no tema que quiser alterar:

```css
@import "tailwindcss";
@import "@t2-educacao/midas/theme.css";

[data-theme="light"] {
  --midas-surface-canvas: #ffffff;
}
```

Se todo projeto precisa sobrescrever o mesmo token, o valor deve mudar no Design System T2 e no Midas.
