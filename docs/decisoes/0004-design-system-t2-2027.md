# 0004: Design System T2 2027

- **Data:** 2026-12-14
- **Status:** aceita (substitui a fonte de cores da 0002 e o tema Dark Blue)
- **Contexto:** a T2 juntou o Design System que já existia com o Brandbook 2027 num documento único, publicado no repositório `T2-Educacao/design` (`public/ia.md`, `public/tokens.css`, `public/tokens.json`, `public/ds/body.html`). O padrão da marca passou a ser o que o site t2.com.br pinta: grafite, texto claro e acento `#A9D5E8`. O Midas ainda usava os neutros do Tailwind, o ciano `#00D3F2`/`#007595` e três temas (Light, Dark, Dark Blue).

## Decisão

### Fonte da verdade

| O quê | Fonte |
|---|---|
| Cores | Design System T2 2027, seção "Cores em produção". Ela vence qualquer outro hex, inclusive do Figma e da hub |
| Tipografia, raios, espaçamento, elevação, ícones, botões | Design System T2 2027 (seções 6, 7, 9 e anexo de tokens) |
| Componentes (anatomia, variantes, estados) | Figma do Midas, como antes |

Os valores de cor por tema estão em `docs/ds-2027/tokens-theme.json` (Escuro e Claro), que o teste `src/styles/theme.test.ts` compara com `theme.css`.

### Temas

- **Escuro é o padrão** (`:root`, `.dark`, `data-theme="dark"`): fundo `#141517`, menu e campo `#191C1F`, card `#1E2125`, hover de menu `#24282D`, card ativo `#28333B`, bordas `#383E46` e `#52636F`, texto `#F2F4F6`, apoio `#C2C8CE`, acento `#A9D5E8`, acento no hover `#D4EFFA`.
- **Claro** (`.light`, `data-theme="light"`): fundo `#F2F4F6`, card `#FFFFFF`, texto `#141517`, apoio `#383E46`, borda `#D7E1E7`, o mesmo acento. Texto, link, foco e borda de controle no claro usam o ciano escuro `#007595`, porque `#A9D5E8` não passa de 3:1 sobre fundo claro.
- **Não existe mais tema azul.** O seletor `data-theme="dark-blue"` continua aceito e recebe os valores do escuro, para que um valor salvo no navegador não quebre a página.
- A variante `dark:` vale no escuro, inclusive na página sem tema declarado.

### Botões

- `primary` (e `default`): contorno `#A9D5E8`, fundo transparente, texto `#D7E1E7`; no hover o fundo vira `#A9D5E8` e o texto `#081B26`. Tokens novos: `action-primary-border` e `action-primary-content-hover`.
- `accent` (destaque): fundo `#A9D5E8`, texto `#17232C`.
- `destructive`: `#DC2626` com texto branco.
- Raio 6 (`rounded-control`) em todos os tamanhos. As alturas do DS são 32 (`md`) e 40 (`lg`); os outros tamanhos continuam existindo para não quebrar a API.
- O antigo uso de `action-primary-bg` como fundo sólido neutro (tooltip, toast, tag e badge inversos, aba ativa sólida, tom `neutral` de checkbox, radio, switch, slider, calendário e paginação) passou para os tokens novos `action-neutral-*` (grafite no claro, claro no escuro).

### Avisos, gráficos e apoio

- Avisos: sucesso `#008236`, atenção `#E17100` (texto `#0A0A0A`), perigo `#DC2626`, informação `#155DFC`. Os tons suaves (`subtle`, `border`, `content`) usam os primitivos do Tailwind v4.
- Gráficos (desde a 0.6.2): as séries mantêm a ordem de matiz anterior (1 ciano, 2 céu, 3 violeta, 4 esmeralda, 5 âmbar, 6 rosa, 7 teal, 8 laranja), preenchida só com cores do DS: acento `#A9D5E8` (`#007595` no claro), `#00A6F4`, `#8E51FF`, `#00BC7D`, `#FE9A00`, perigo `#DC2626`, menta `#36EFC7` (`#008236` no claro) e atenção `#E17100`. Na 0.6.0 a ordem tinha mudado, o que trocava a cor de quem escolhe série pelo matiz.
- O azul da plataforma `#009ECE` e os antigos `#0084CA`, `#00B8DB` e `#00D3F2` não são cor do Midas.

### Tipografia, escalas e ícones

Já batiam com o DS 2027 e foram mantidos: Geist e JetBrains Mono, pesos 400, 500 e 600, escala de texto, espaços em base 4, raios (controle 6, overlay 10, container 14, pílula 9999; escala 0, 4, 6, 8, 10, 12, 14, 18), alturas de controle, cinco níveis de elevação e foco com borda de 1 px + halo de 4 px. Os ícones continuam só Tabler; o traço passou a ser 2 em todos os componentes (antes alguns checks usavam 2,5 e 3).

## Consequências

- Quebra visual para quem consome o pacote: a página sem tema declarado passa a ser escura, e o botão primário passa a ser contornado. Em 0.x isso sai como `minor`, documentado no changeset.
- Projetos que dependiam do claro como padrão precisam declarar `data-theme="light"` (ou a classe `.light`) no `<html>`.
- Pendência para a design: no escuro, a borda de controle `#52636F` sobre o fundo `#141517` dá cerca de 2,9:1, um pouco abaixo dos 3:1 pedidos pelo próprio DS para bordas de controle. O Midas usa o valor do DS e registra a diferença aqui.
- `docs/figma/` continua como registro do que foi extraído do Figma em 2026-10; os hex de lá são históricos.
