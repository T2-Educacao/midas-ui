# @t2-educacao/midas

## 0.6.3

### Patch Changes

- Seleção no tema claro com contraste: `selection-bg` passa de `#A9D5E8` a 20% para 15%. Com 20%, o texto `selection-content` (`#007595`) sobre o fundo `#F2F4F6` ficava em 4,47:1, um pouco abaixo dos 4,5:1. Agora dá 4,56:1 no fundo da página e 4,99:1 no branco.

## 0.6.2

### Patch Changes

- Corrige o respiro do Card e do Accordion, a ordem das séries de gráfico e as abas no celular.
  
  - Card: o padding usava `--midas-space-3/4/6/8/10`, que valem 3 a 10px (os tokens de espaço são em px). Agora `sm` 16, `default` 20 (o padding de card do Design System T2 2027), `s` 24, `m` 32 e `l` 40.
  - Accordion: o recuo interno usava `--midas-space-4` (4px). Agora 16px.
  - Gráficos: as séries `chart-1` a `chart-8` voltam à ordem de matiz anterior à 0.6.0 (1 ciano, 2 céu, 3 violeta, 4 esmeralda, 5 âmbar, 6 rosa, 7 teal, 8 laranja), agora com as cores do Design System T2 2027. Na 0.6.0 a ordem tinha mudado e quem escolhia série pelo matiz ("chart-3 é violeta") recebia outra cor.
  - TabsList: com mais abas que a largura da tela, a lista rola na horizontal sem barra visível, alinhada ao início no celular, em vez de empurrar a página para o lado.

## 0.6.1

### Patch Changes

- Corrige a fonte fora do Next: `--midas-font-sans` e `--midas-font-mono` agora usam `var(--font-geist-sans, "Geist")` e `var(--font-jetbrains-mono, "JetBrains Mono")`. Antes, sem `next/font`, a variável não definida invalidava a lista inteira e a página caía na fonte padrão do navegador. Projetos Vite (como o forms) não precisam mais definir essas variáveis.

## 0.6.0

### Minor Changes

- Design System T2 2027 em todos os tokens, componentes e docs.
  
  **Quebras visuais (0.x, por isso minor):**
  
  - O tema escuro passa a ser o padrão: a página sem tema declarado fica grafite (`#141517`), com texto `#F2F4F6` e acento `#A9D5E8`. Para o claro, use `data-theme="light"` ou a classe `.light` no `<html>`.
  - O tema Dark Blue deixa de existir. `data-theme="dark-blue"` continua aceito e mostra o escuro.
  - O botão `primary` (e `default`) passa a ser contornado: borda `#A9D5E8`, fundo transparente e texto `#D7E1E7`; no hover o fundo vira `#A9D5E8` e o texto `#081B26`. No claro o contorno é `#007595`. `accent` é o destaque cheio (`#A9D5E8` com texto `#17232C`) e `destructive` é `#DC2626`.
  - Todos os botões usam raio 6 (`rounded-control`), em qualquer tamanho.
  - Cores novas em todos os 98 tokens semânticos: neutros do site t2.com.br, acento `#A9D5E8`, ciano escuro `#007595` para texto, link e foco no claro, avisos (`#008236`, `#E17100`, `#DC2626`, `#155DFC`) e séries de gráfico (`#00A6F4`, `#8E51FF`, `#00BC7D`, `#FE9A00`, mais as cores de apoio `#36EFC7` e `#FEE575`).
  - Ícones dos componentes com traço 2 em todos os casos.
  
  **Novo:**
  
  - Tokens `action-primary-border` e `action-primary-content-hover` para o primário contornado.
  - Tokens `action-neutral-bg`, `action-neutral-bg-hover`, `action-neutral-bg-pressed` e `action-neutral-content` para fundo neutro cheio (grafite no claro, claro no escuro). Tooltip, toast, tag e badge inversos, aba ativa sólida e o tom `neutral` de checkbox, radio, switch, slider, calendário e paginação passaram a usá-los. Se você usava `bg-action-primary-bg` como fundo cheio, troque por `bg-action-neutral-bg`.
  - Classe `.light` como alternativa a `data-theme="light"`.
  
  Detalhes e pendências em `docs/decisoes/0004-design-system-t2-2027.md`.

## 0.5.1

### Patch Changes

- c88fa62: Corrige o contraste do degradê accent no tema claro: `--midas-action-accent-gradient-top` passa de `cyan/600` (`#0092b8`, 3,47:1 com o texto) para `cyan/700` (`#007595`, 5,1:1), seguindo a regra do Figma de trocar o passo da paleta para resolver contraste.

## 0.5.0

### Minor Changes

- bbccf9e: Pacote mais legível por IA e docs completas.
  
  Novos arquivos no pacote: `llms-full.txt` (todas as docs em um arquivo só) e `components.json` (manifesto com nome, descrição, imports e caminho da doc de cada componente), além das regras de uso no topo do `llms.txt`. Exportados como `@t2-educacao/midas/llms-full.txt` e `@t2-educacao/midas/components.json`.
  
  Docs: toda página de componente agora tem uso, props, exemplo, acessibilidade e "não faça" (verificado por teste). Completadas as de DatePicker, Select, NativeSelect, Questionnaire e Card (conteúdo que precisa vazar com `overflow-visible py-0`).

## 0.4.0

### Minor Changes

- f32b288: Campos, escolhas e avaliação alinhados ao Figma novo, só com tokens semânticos.
  
  Novos componentes: `SearchBar`, `TagInput`, `CodeInput`, `ChoiceChip`/`ChoiceChipGroup`, `AnswerOption`/`AnswerOptionGroup`, `Rating`/`RatingIcon`/`RatingSummary`, `FormLayout`/`FormLayoutItem`/`FormSection`/`FormActions`, `FileItem`, `FieldSuccess` e `FieldCounter`.
  
  Atualizados (variantes `size`, `appearance` outline/filled/glass, `tone` brand/neutral, `shape` rounded/pill): `Input`, `Textarea`, `InputGroup`, `Select`, `NativeSelect`, `Combobox`, `FileUpload`, `ChoiceCard` (layout, media, columns), `SegmentedControl`, `Slider` (`tone`), `Chip`.
  
  Quebras visuais (0.x, minor): a altura padrão de `Input`, `Select`, `NativeSelect` e `Combobox` passou de 32px para 48px (MD); SM = 40px, LG = 56px. `SegmentedControl` passou a ter trilho `surface-muted` com segmento elevado (padrão `md` = 36px, antes 32px) e o `size` aceita `sm | md` (`default` continua aceito). `inputClasses` deixou de ser exportado de `input.tsx` (use `inputVariants`). `FieldError` agora mostra um ícone antes do texto.
- f32b288: Componentes redesenhados conforme o novo Figma do Midas, com tokens semânticos (funcionam nos temas Light, Dark e Dark Blue sem `dark:`).
  
  Atualizados: Button (variantes `primary`, `accent` e expressivas `glass`, `frosted`, `on-media`, `gradient-*`; tamanhos `xs` a `2xl`), ButtonGroup (`layout`), Toggle, Switch, Checkbox e Radio (`size`, `tone`), Input, Textarea, InputGroup, Select, NativeSelect, Combobox, Slider, FileUpload, ChoiceCard, SegmentedControl, Dialog (`appearance`, `size`, bottom sheet no mobile), Popover (seta), Tooltip (variantes e `ChartTooltip`), DropdownMenu, Calendar, DatePicker, Spinner, Progress, Skeleton (padrões prontos), Separator, Kbd, Badge (`type` label, count, dot), Avatar (tamanhos `xs` a `2xl`, `AvatarAdd`, `AvatarOption`), EmptyState, Toast, Alert, Tabs, Breadcrumb, Pagination, Stepper, Sidebar, Table, ListItem, Card, Accordion e Carousel.
  
  Novos: IconButton, Link, SocialButton, SelectionField, ButtonFeedback, SearchBar, TagInput, CodeInput, ChoiceChip, AnswerOption, Rating, FormLayout, Modal (success, error, status, share, permission), Drawer, BottomSheet, WheelPicker, DateSheet, EventCalendar, Tag, Banner, Notification, LoadingState, BottomNavigation, Header, TableToolbar, TablePagination, ListCard, AgendaItem, Chart (container, legenda, tooltip e bolhas de nota, sem dependência do recharts), Widget (stat, chart, message, filter, asset, image, alert), Hero, Quote, VideoPlayer, MiniPlayer e CourseCover.
  
  Quebras de visual e de API a conferir ao atualizar: altura padrão de Input, Select, NativeSelect e Combobox passou de 32 para 48px; `inputClasses` deixou de ser exportado (use `inputVariants`); `Spinner` agora é um `<span>` e não aceita props de SVG; `Button` `lg` e `icon-lg` passaram de 36 para 40px; `Checkbox` e `Radio` passam a 20px; Dialog tem largura padrão de 520px e vira bottom sheet no mobile; Tooltip abre após 400ms; Popover tem seta por padrão; tamanhos do Avatar (`sm` agora 32px, `lg` 48px); Table vem como card por padrão (`surface="plain"` para o visual antigo); Carousel com espaçamento de 24px.
- 3b57703: Fundação do Midas alinhada ao novo Figma.
  
  Tokens: 86 tokens semânticos (`surface`, `overlay`, `content`, `border`, `field`, `action`, `state`, `selection`, `focus`, `disabled`, `status`, `material`, `brand`, `chart`) em três temas: Light, Dark e Dark Blue (`data-theme="dark-blue"`). Os nomes antigos (`background`, `primary`, `muted`, `border`...) continuam como alias dos novos, então o código existente não quebra. Utilitários novos: `bg-surface-canvas`, `text-content-secondary`, `border-border-subtle` etc.
  
  Tipografia: 15 text styles como utilitários (`text-heading-xl`, `text-body-md`, `text-label-sm`, `text-mono-sm`...). A fonte técnica passa a ser JetBrains Mono (variável `--font-jetbrains-mono`); quem usava `--font-geist-mono` precisa carregar a nova fonte.
  
  Escalas: alturas de controle (`h-control-xs` a `h-control-4xl`) e de ícone, raios por papel (`rounded-control`, `rounded-container`, `rounded-overlay`, `rounded-pill`), elevação (`shadow-elevation-*`), foco (`focus-ring`), materiais de vidro e variáveis de grid por breakpoint.
  
  Quebras de visual: `rounded-xl` passou de 14px para 12px e `rounded-2xl` de 18px para 14px, seguindo a escala do Figma. O preset do Tailwind v3 ganhou todos os novos nomes. Docs novas em `docs/fundamentos/*` (cores, tipografia, escalas, elevação e foco, grid).
- 3b57703: Ícones: o Midas passa a usar só o Tabler Icons, igual à página Icons do Figma. Quebra de API (0.x, por isso minor).
  
  - `@t2-educacao/midas/icons` agora exporta os ícones do Tabler com os nomes originais (`IconArrowRight`, `IconSearch`...). Antes exportava o Phosphor (`ArrowRight`, `MagnifyingGlass`...): troque os nomes pelos equivalentes do Tabler (https://tabler.io/icons).
  - `@t2-educacao/midas/icons/tabler` continua existindo como alias com o mesmo conteúdo.
  - A dependência `@phosphor-icons/react` foi removida; os componentes internos usam o Tabler.
  - Os tipos `IconWeight` e a prop `weight` deixam de existir: use `stroke` (traço) ou as variantes `Filled`.

## 0.3.0

### Minor Changes

- a7fc339: Segunda rodada de melhorias a partir da migração da hub.
  
  Novos componentes: `Table` (cabeçalho ordenável com `aria-sort`, densidade `sm`), `ListItem` (linha ou card clicável), `Sidebar` e `NavItem`, `Breadcrumb`, `Stepper`, `Skeleton`, `EmptyState` e `FileUpload` (dropzone com `accept`, `maxSize` e arrastar e soltar).
  
  Correções de comportamento:
  - `Input type="date"` e `datetime-local` agora limitam o ano por padrão (1900 a 2100), sem `min`/`max` do chamador. Quem precisava de datas fora desse intervalo deve passar `min`/`max`.
  - `TooltipTrigger asChild` envolve sozinho um filho `disabled` num `<span tabIndex={0}>`, então o tooltip abre em botão desabilitado ou carregando.
  - `MidasTooltip` exportado como alias de `Tooltip`, para arquivos que também usam o `Tooltip` do recharts.
  
  Props novas: `Button loadingText`; `Badge size` (`sm`, `default`, `lg`) e `icon`; `AvatarFallback colorFrom` (cor por nome, entre 8 cores de série); `SelectTrigger fullWidth`; `Textarea autoGrow` e `bare` (título inline sem borda).
  
  Tokens: `chart-1` a `chart-8` (claro e escuro) para séries de gráficos, disponíveis como `bg-chart-1` e `var(--midas-chart-1)`.
  
  Tailwind v3: novo preset `@t2-educacao/midas/tailwind-preset`, que alinha cores, raios e fonte do projeto às variáveis do Midas, com suporte a opacidade (`bg-primary/10`).
  
  Docs: guia de migração e instalação atualizados.

## 0.2.0

### Minor Changes

- 7606e10: Melhorias a partir do feedback da migração da hub (Tailwind v3).
  
  Novos componentes: `Switch`, `Tabs`, `Accordion`, `Collapsible`, `Slider`, `Alert`, `Chip` (removível), `SegmentedControl` (escolha única sem desmarcar) e `ChoiceCardGroup`/`ChoiceCard`/`ChoiceCardCheckbox` (card de opção selecionável).
  
  Tokens e camadas: novos tokens `warning` e `info` (claro e escuro) e variáveis `--midas-z-overlay` e `--midas-z-popup` para ajustar o z-index de Dialog, Select, Dropdown, Popover, Combobox, DatePicker e Tooltip.
  
  Tailwind v3: `styles.css` agora sai sem `@layer` (compila sem plugin PostCSS e não perde para resets sem camada) e com `translate`/`rotate`/`scale` convertidos para `transform`, no formato do v3, para o efeito não dobrar quando a mesma classe existe nos dois CSS. Quem importava `styles.css` ganha precedência normal de especificidade em vez de camada.
  
  Variantes e props: `filled` em `Button`, `Badge` e `Alert` (cor cheia nas variantes `destructive`, `success`, `warning` e `info`); `warning` e `info` em `Badge` e `Button` (e `success` em `Button`); `variant` e `indicatorClassName` em `Progress`; `size` numérico em `Avatar`; `fullWidth` e `wrapperClassName` em `NativeSelect`; `overlayClassName` em `Dialog`; `showSelectedDescription` em `Combobox`.
  
  Comportamentos: `Button loading` em botão só de ícone mostra apenas o spinner; `DialogContent` aceita `max-w-*` sem prefixo (a largura padrão passou de `sm:max-w-md` para `max-w-md`); a busca do `Combobox` ignora acentos; o rodapé do `Card` ganhou cantos arredondados para funcionar com `overflow-visible`.
  
  Docs: novo guia de migração, instalação para Tailwind v3 reescrita, e avisos sobre `Tooltip` em botão desabilitado e conflito de nome com o recharts.

## 0.1.1

### Patch Changes

- README e docs sem o aviso de pré-lançamento, com o link do site de documentação (https://midas.t2.com.br), que também passa a ser a homepage do pacote. Corrige o exemplo de espaçamento do Carousel para classes lógicas.

## 0.1.0

### Minor Changes

- Primeira versão pública do Midas: 31 componentes (Button, ButtonGroup, Spinner, Kbd, Toggle, ToggleGroup, Tooltip, Input, InputGroup, Field, Badge, Combobox, DropdownMenu, Popover, Toast, Avatar, Pagination, Carousel, Calendar, DatePicker, Questionnaire, Card, Dialog, Progress, Select, NativeSelect, Checkbox, RadioGroup, Textarea, Separator e DirectionProvider), tokens com tema claro e escuro, suporte a RTL, ícones Phosphor e Tabler, e documentação para agentes de IA em `docs/` e `llms.txt`.
