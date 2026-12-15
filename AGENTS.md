# AGENTS.md: regras para agentes de IA neste repositório

Este repositório é o **Midas**, design system da T2 Educação, publicado como `@t2-educacao/midas`. Ele é consumido por vários projetos (site, hub, plataforma do aluno). Qualquer mudança aqui afeta todos eles: seja conservador com a API pública.

## Antes de começar

1. Leia `README.md` (estrutura e comandos) e `docs/decisoes/0001-arquitetura.md` (por que as coisas são como são).
2. Para criar ou alterar componente, siga `docs/guias/criar-componente.md` à risca.
3. Fontes da verdade (detalhes em `docs/decisoes/0004-design-system-t2-2027.md`):
   - **cores, tipografia, raios, espaçamento, elevação, ícones e botões**: o Design System T2 2027 (repositório `T2-Educacao/design`, `public/ia.md`). A seção "Cores em produção" vence qualquer outro hex. Os valores por tema estão em `docs/ds-2027/tokens-theme.json` e em `src/styles/theme.css`;
   - **componentes (anatomia, variantes, estados)**: o Figma do Midas (páginas de componentes);
   - **fonte**: Geist (interface) e JetBrains Mono (só para dado: IDs, valores, código), pesos 400, 500 e 600, nunca bold.
   Escuro é o tema padrão; o claro usa `#007595` para texto, link e borda de controle. Não existe tema azul. Não use outros design systems da T2 como referência (design-skill, DS-T2 Clareza).

## Comandos

- `pnpm install`, `pnpm dev`, `pnpm test`, `pnpm lint`, `pnpm typecheck`
- `pnpm check` antes de considerar qualquer tarefa pronta. Tem que passar.

## Regras do código (packages/midas)

- **Stack:** React (18.2+ e 19), Radix UI (`radix-ui`), `class-variance-authority`, `tailwind-merge` via `cn()`, Tailwind v4. Nada de CSS-in-JS, nada de outras libs de UI.
- **Um componente por pasta:** `src/components/<nome>/{<nome>.tsx, <nome>.test.tsx, index.ts}` + `docs/components/<nome>.md`. Export no `src/index.ts`.
- **Estilo só com tokens:** classes como `bg-primary`, `text-muted-foreground`, `rounded-md`. Nunca hex, `rgb()`, valores arbitrários de cor (`bg-[#...]`) ou paleta padrão do Tailwind (`bg-blue-500`). Token novo vai em `src/styles/theme.css` (claro + escuro + `@theme`).
- **API padrão de todo componente:** aceita `className` (mesclado com `cn`, o do usuário vence), repassa `...props` ao elemento, encaminha `ref` com `React.forwardRef` (compatível com React 18), tem `displayName`, `data-slot="<nome>"`. Variantes via `cva`, exportadas (`<nome>Variants`). `asChild` quando fizer sentido.
- **RTL:** use classes lógicas (`ps`/`pe`, `ms`/`me`, `start`/`end`, `rounded-s`/`rounded-e`, `border-s`/`border-e`, `text-start`), nunca `pl`/`pr`/`left`/`right`. Ícones de direção levam `rtl:rotate-180`. Veja `packages/midas/docs/rtl.md`.
- **Server Components:** só coloque `"use client"` no topo do arquivo se o componente usa estado, efeito, contexto ou Radix interativo. O build preserva a diretiva por arquivo.
- **Acessibilidade não é opcional:** use primitivos Radix para qualquer coisa interativa complexa (dialog, menu, select, tabs, tooltip...). Todo componente tem teste com `expectNoA11yViolations`.
- **Ícones:** só Tabler Icons (`@tabler/icons-react`, nomes originais `IconArrowRight`...). Dentro do pacote, importe de `@tabler/icons-react`; consumidores importam de `@t2-educacao/midas/icons` (`/icons/tabler` é alias). Traço padrão 2, cor por `currentColor`. Phosphor foi removido (`docs/decisoes/0003-icones-tabler.md`).
- **Sem segredos, URLs internas, chamadas de API ou lógica de negócio.** O pacote é PÚBLICO no npm. Só UI.
- **Sem comentários no código** (nem JSDoc, nem em CSS). Nomes claros são a documentação; explicações vão no `.md`.
- **Português** em docs e mensagens de teste. Nomes de código (componentes, props) em inglês, como no ecossistema React.

## Documentação é parte da entrega

Um componente sem doc não está pronto. O `.md` do componente (formato em `docs/guias/criar-componente.md`) vai dentro do pacote npm e é o que agentes de IA nos projetos consumidores vão ler. Ele precisa ter: import, props (tabela), variantes com "quando usar", exemplos copiáveis, acessibilidade e "não faça".

## Versionamento

- Toda mudança no pacote que afeta quem usa precisa de um changeset: `pnpm changeset` (patch = correção, minor = novo componente/prop, major = quebra de API).
- Enquanto a versão for 0.x, quebras vão como minor, mas documente-as no changeset.
- Publicar é automático: o merge do PR "chore: versiona @t2-educacao/midas", aberto pelo workflow `release.yml`, publica no npm (veja `docs/guias/publicar-no-npm.md`). O merge desse PR é humano. Bot ou agente de IA não roda `npm publish`. Aprovação, merge e deploy seguem [Padrão para bots e agentes de IA (PRs e commits)](#padrão-para-bots-e-agentes-de-ia-prs-e-commits).

## Não faça

- Não adicione dependência nova ao pacote sem justificar (vira dependência de todos os projetos da T2).
- Não mude nome de token, prop ou variante existente sem changeset `major`/aviso de quebra.
- Não edite `dist/`, `llms.txt` (gerado) nem `CHANGELOG.md` (gerado pelo changesets).

## Padrão para bots e agentes de IA (PRs e commits)

Vale para qualquer bot ou agente de IA (Luca, Tati, Claude, Cursor, etc.) que modifique este repositório.

1. **Nunca** commitar, dar push ou fazer merge direto em `main`. Todo trabalho sai em branch própria e chega via pull request.
2. **Título do PR** começa com o nome do bot entre colchetes, seguido do título em Conventional Commits. Ex.: `[Luca] fix: redirect 301 de /cea-ainda-existe`.
3. **Commits** saem no nome do titular da conta GitHub conectada. Sem `Co-Authored-By`, sem trailer ou assinatura de bot na mensagem do commit.
4. **Corpo do PR** traz uma linha de origem: `Aberto por: <bot> (<função>), a pedido de <pessoa>`, além do que mudou, por quê e como testar.
5. **Merge e deploy** são sempre humanos: o bot nunca aprova o próprio PR, não faz merge e não faz deploy sem OK explícito do Rafael ou do Tiago.
6. Uma branch = um assunto. Não misturar mudanças não relacionadas no mesmo PR.

A publicação no npm continua a do [Versionamento](#versionamento): o bot não roda `npm publish`; a versão sai no merge humano do PR `chore: versiona @t2-educacao/midas`.
