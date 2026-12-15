import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertTitle,
  Button,
  ButtonGroup,
  ChoiceCard,
  ChoiceCardGroup,
  Kbd,
  KbdGroup,
  Label,
  Spinner,
  Switch,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
} from "@t2-educacao/midas";
import {
  IconAccessible,
  IconAlignCenter,
  IconAlignLeft,
  IconAlignRight,
  IconArrowRight,
  IconBold,
  IconBolt,
  IconInfoCircle,
  IconMoonStars,
  IconRobot,
  IconStar,
} from "@t2-educacao/midas/icons";
import midasPackage from "@t2-educacao/midas/package.json";
import Link from "next/link";
import type { ReactNode } from "react";
import { InstallCommand } from "@/components/install-command";
import AvatarGrupo from "@/examples/avatar/grupo";
import BadgeVariantes from "@/examples/badge/variantes";
import ChipRemovivel from "@/examples/chip/removivel";
import ComboboxBasico from "@/examples/combobox/basico";
import DatePickerBasico from "@/examples/date-picker/basico";
import DialogBasico from "@/examples/dialog/basico";
import DropdownMenuBasico from "@/examples/dropdown-menu/basico";
import FieldBasico from "@/examples/field/basico";
import InputGroupBusca from "@/examples/input-group/busca";
import PopoverBasico from "@/examples/popover/basico";
import ProgressBasico from "@/examples/progress/basico";
import SegmentedControlBasico from "@/examples/segmented-control/basico";
import SelectBasico from "@/examples/select/basico";
import SliderBasico from "@/examples/slider/basico";
import TabsBasico from "@/examples/tabs/basico";
import ToastPromise from "@/examples/toast/promise";
import TooltipDados from "@/examples/tooltip/dados";
import { npmUrl, packageName } from "@/lib/shared";

const features = [
  {
    icon: IconAccessible,
    title: "Acessível",
    text: "Construído sobre Radix UI: teclado, foco e leitores de tela funcionando por padrão.",
  },
  {
    icon: IconBolt,
    title: "Leve",
    text: "Cada componente é um arquivo separado. O projeto só carrega o que usa.",
  },
  {
    icon: IconMoonStars,
    title: "Escuro e claro",
    text: "As cores do Design System T2 2027 em tokens. Escuro por padrão, claro com um atributo, sem escrever dark:.",
  },
  {
    icon: IconRobot,
    title: "Pronto para IA",
    text: "Docs em Markdown dentro do pacote e llms.txt para agentes gerarem UI no padrão.",
  },
];

const showcase: { name: string; href: string; preview: ReactNode }[] = [
  {
    name: "Button",
    href: "/docs/components/button",
    preview: (
      <>
        <Button size="sm">Salvar</Button>
        <Button size="sm" variant="outline">
          Cancelar
        </Button>
      </>
    ),
  },
  {
    name: "ButtonGroup",
    href: "/docs/components/button-group",
    preview: (
      <ButtonGroup aria-label="Ações">
        <Button size="sm" variant="outline">
          Arquivar
        </Button>
        <Button size="sm" variant="outline">
          Adiar
        </Button>
      </ButtonGroup>
    ),
  },
  {
    name: "Toggle",
    href: "/docs/components/toggle",
    preview: (
      <>
        <Toggle aria-label="Negrito" defaultPressed>
          <IconBold />
        </Toggle>
        <Toggle variant="outline" aria-label="Favoritar">
          <IconStar />
        </Toggle>
      </>
    ),
  },
  {
    name: "ToggleGroup",
    href: "/docs/components/toggle-group",
    preview: (
      <ToggleGroup
        type="single"
        variant="outline"
        size="sm"
        defaultValue="centro"
        aria-label="Alinhamento"
      >
        <ToggleGroupItem value="esquerda" aria-label="Esquerda">
          <IconAlignLeft />
        </ToggleGroupItem>
        <ToggleGroupItem value="centro" aria-label="Centro">
          <IconAlignCenter />
        </ToggleGroupItem>
        <ToggleGroupItem value="direita" aria-label="Direita">
          <IconAlignRight />
        </ToggleGroupItem>
      </ToggleGroup>
    ),
  },
  {
    name: "Switch",
    href: "/docs/components/switch",
    preview: (
      <div className="flex items-center gap-2">
        <Switch id="home-switch" defaultChecked />
        <Label htmlFor="home-switch">Avisos por e-mail</Label>
      </div>
    ),
  },
  { name: "Tabs", href: "/docs/components/tabs", preview: <TabsBasico /> },
  {
    name: "Accordion",
    href: "/docs/components/accordion",
    preview: (
      <Accordion type="single" collapsible defaultValue="prazo" className="w-full max-w-xs">
        <AccordionItem value="prazo" className="border-b-0">
          <AccordionTrigger>Qual o prazo de acesso?</AccordionTrigger>
          <AccordionContent>12 meses a partir da compra.</AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  { name: "Slider", href: "/docs/components/slider", preview: <SliderBasico /> },
  {
    name: "Alert",
    href: "/docs/components/alert",
    preview: (
      <Alert variant="info" className="max-w-xs">
        <IconInfoCircle />
        <AlertTitle>Matrículas abertas</AlertTitle>
      </Alert>
    ),
  },
  { name: "Chip", href: "/docs/components/chip", preview: <ChipRemovivel /> },
  {
    name: "SegmentedControl",
    href: "/docs/components/segmented-control",
    preview: <SegmentedControlBasico />,
  },
  {
    name: "ChoiceCard",
    href: "/docs/components/choice-card",
    preview: (
      <ChoiceCardGroup
        defaultValue="anual"
        aria-label="Plano"
        className="w-full max-w-xs grid-cols-2"
      >
        <ChoiceCard value="mensal" title="Mensal" />
        <ChoiceCard value="anual" title="Anual" />
      </ChoiceCardGroup>
    ),
  },
  { name: "Tooltip", href: "/docs/components/tooltip", preview: <TooltipDados /> },
  { name: "Input e Field", href: "/docs/components/field", preview: <FieldBasico /> },
  { name: "InputGroup", href: "/docs/components/input-group", preview: <InputGroupBusca /> },
  { name: "Combobox", href: "/docs/components/combobox", preview: <ComboboxBasico /> },
  { name: "DropdownMenu", href: "/docs/components/dropdown-menu", preview: <DropdownMenuBasico /> },
  { name: "Popover", href: "/docs/components/popover", preview: <PopoverBasico /> },
  { name: "Toast", href: "/docs/components/toast", preview: <ToastPromise /> },
  { name: "Badge", href: "/docs/components/badge", preview: <BadgeVariantes /> },
  { name: "Avatar", href: "/docs/components/avatar", preview: <AvatarGrupo /> },
  { name: "DatePicker", href: "/docs/components/date-picker", preview: <DatePickerBasico /> },
  { name: "Select", href: "/docs/components/select", preview: <SelectBasico /> },
  { name: "Dialog", href: "/docs/components/dialog", preview: <DialogBasico /> },
  { name: "Progress", href: "/docs/components/progress", preview: <ProgressBasico /> },
  {
    name: "Questionnaire",
    href: "/docs/components/questionnaire",
    preview: <span className="text-sm text-muted-foreground">Questionário em etapas</span>,
  },
  {
    name: "Kbd",
    href: "/docs/components/kbd",
    preview: (
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    ),
  },
  {
    name: "Spinner",
    href: "/docs/components/spinner",
    preview: <Spinner className="size-6 text-brand-content" />,
  },
];

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--midas-primary)_18%,transparent),transparent_60%)]"
        />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-24 text-center md:py-32">
          <a
            href={npmUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-selection-border hover:text-foreground"
          >
            <span className="size-1.5 rounded-full bg-success" />
            Disponível no npm · v{midasPackage.version}
          </a>
          <h1 className="text-display-md md:text-display-lg">
            Midas<span className="text-brand-content">.</span>
          </h1>
          <p className="max-w-xl text-body-lg text-muted-foreground">
            Componentes React, tokens e ícones da T2 num único pacote. Instala uma vez e todo
            projeto fica com a mesma cara.
          </p>
          <div className="flex flex-col items-center gap-2">
            <InstallCommand command="npm install @t2-educacao/midas" />
            <span className="text-xs text-muted-foreground">
              Design system da T2 Educação ·{" "}
              <a
                href={npmUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-content-link underline-offset-4 hover:underline"
              >
                {packageName} no npm
              </a>
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/docs">
                Começar <IconArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/docs/components/button">Ver componentes</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-5xl gap-4 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-container border border-border-subtle bg-card p-5 shadow-elevation-card"
          >
            <Icon size={24} className="text-brand-content" />
            <h2 className="mt-4 text-heading-sm">{title}</h2>
            <p className="mt-1 text-body-sm text-muted-foreground">{text}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto w-full max-w-5xl px-4 pb-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-heading-lg">Componentes</h2>
            <p className="mt-1 text-muted-foreground">
              Iguais ao Figma do Midas, com variantes, tamanhos e estados.
            </p>
          </div>
          <Button asChild variant="link">
            <Link href="/docs/components/button">
              Todos <IconArrowRight />
            </Link>
          </Button>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {showcase.map(({ name, href, preview }) => (
            <div
              key={name}
              className="group flex flex-col overflow-hidden rounded-container border border-border-subtle bg-card transition-colors hover:border-selection-border"
            >
              <div className="flex h-36 flex-wrap items-center justify-center gap-2 bg-background p-4">
                {preview}
              </div>
              <Link
                href={href}
                className="flex items-center justify-between border-t border-border px-4 py-3 text-sm font-medium"
              >
                {name}
                <IconArrowRight className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-brand-content" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
