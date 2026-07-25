"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Mail,
  MessageCircle,
  Search,
  Settings2,
} from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { Locale } from "@/lib/i18n";
import {
  API_PLAN_CATEGORIES,
  API_PLAN_NODE_LABELS,
  API_SEAL_PLAN_CODES,
  API_SEAL_PLANS,
  type SealPlanCategory,
} from "@/lib/api-seal-plans";

type TabId = "overview" | "builder" | "plans";
type ApplicationId = "seal" | "process" | "monitoring" | "custom";
type VariableId = "pressure" | "temperature" | "flow" | "level";
type MountingId = "backplate" | "cabinet" | "define";
type MaterialId = "316l" | "304" | "define";

const copy = {
  pt: {
    context: "Produtos / Painéis de instrumentação",
    family: "Instrumentação montada",
    title: "Painéis",
    tabs: {
      overview: "Visão geral",
      builder: "Construa seu painel",
      plans: "Planos API",
    },
    overview: {
      eyebrow: "Do diagrama ao painel",
      headlineLead: "Instrumentação montada para",
      headlineAccent: "chegar pronta ao processo.",
      body:
        "A Skid Power integra conexões, válvulas, tubings e instrumentos em painéis desenvolvidos sob as condições de cada aplicação. O resultado é uma montagem organizada, com interfaces definidas e suporte direto da nossa engenharia.",
      build: "Construir meu painel",
      contact: "Falar com engenharia",
      anatomy: "Um painel definido pela aplicação.",
      anatomyRows: [
        ["01", "Condição do processo", "Fluido, pressão, temperatura e ambiente orientam o arranjo."],
        ["02", "Instrumentação", "Variáveis, pontos de leitura e sinais são definidos com o projeto."],
        ["03", "Integração", "Conexões, válvulas e tubings formam um conjunto coerente."],
        ["04", "Interface", "Entradas, saídas e montagem são preparadas para a instalação."],
      ],
      imageLabel: "Painel de instrumentação",
      imageCaption: "Configuração ilustrativa. O arranjo final é definido pela engenharia.",
      imageTags: ["Pressão", "Vazão", "Controle", "Bloqueio"],
      plans: "Ver Planos API",
    },
    builder: {
      eyebrow: "Briefing técnico",
      title: "Construa o ponto de partida do seu painel.",
      body:
        "Selecione as informações já conhecidas. A engenharia Skid Power valida materiais, componentes, arranjo e requisitos aplicáveis antes da proposta.",
      application: "Aplicação",
      applicationOptions: {
        seal: "Suporte de selagem",
        process: "Instrumentação de processo",
        monitoring: "Monitoramento e controle",
        custom: "Integração customizada",
      },
      plan: "Referência de plano",
      noPlan: "Sem referência",
      allPlans: "Todos os planos API",
      browsePlans: "Consultar planos",
      planNote: "Referência inicial; a configuração final é validada pela engenharia.",
      variables: "Variáveis monitoradas",
      variableOptions: {
        pressure: "Pressão",
        temperature: "Temperatura",
        flow: "Vazão",
        level: "Nível",
      },
      mounting: "Forma de montagem",
      mountingOptions: {
        backplate: "Placa aberta",
        cabinet: "Gabinete",
        define: "A definir",
      },
      material: "Material base",
      materialOptions: {
        "316l": "Inox 316L",
        "304": "Inox 304",
        define: "A definir",
      },
      summaryEyebrow: "Resumo para engenharia",
      summaryTitle: "Brief do painel",
      summaryApplication: "Aplicação",
      summaryPlan: "Referência",
      summaryVariables: "Variáveis",
      summaryMounting: "Montagem",
      summaryMaterial: "Material",
      emptyVariables: "A definir",
      send: "Enviar brief pelo WhatsApp",
      email: "Continuar por e-mail",
      messageIntro: "Olá, quero desenvolver um painel de instrumentação com a Skid Power.",
    },
  },
  en: {
    context: "Products / Instrumentation panels",
    family: "Assembled instrumentation",
    title: "Panels",
    tabs: {
      overview: "Overview",
      builder: "Build your panel",
      plans: "API Plans",
    },
    overview: {
      eyebrow: "From diagram to panel",
      headlineLead: "Assembled instrumentation,",
      headlineAccent: "ready for the process.",
      body:
        "Skid Power integrates fittings, valves, tubings and instruments into panels developed around each application. The result is an organized assembly with defined interfaces and direct support from our engineering team.",
      build: "Build my panel",
      contact: "Talk to engineering",
      anatomy: "A panel defined by the application.",
      anatomyRows: [
        ["01", "Process condition", "Fluid, pressure, temperature and environment guide the arrangement."],
        ["02", "Instrumentation", "Variables, reading points and signals are defined with the project."],
        ["03", "Integration", "Fittings, valves and tubings form one coherent assembly."],
        ["04", "Interface", "Inlets, outlets and mounting are prepared for installation."],
      ],
      imageLabel: "Instrumentation panel",
      imageCaption: "Illustrative configuration. The final arrangement is defined by engineering.",
      imageTags: ["Pressure", "Flow", "Control", "Isolation"],
      plans: "View API Plans",
    },
    builder: {
      eyebrow: "Technical brief",
      title: "Build the starting point for your panel.",
      body:
        "Select the information already known. Skid Power engineering validates materials, components, arrangement and applicable requirements before the proposal.",
      application: "Application",
      applicationOptions: {
        seal: "Seal support",
        process: "Process instrumentation",
        monitoring: "Monitoring and control",
        custom: "Custom integration",
      },
      plan: "Plan reference",
      noPlan: "No reference",
      allPlans: "All API plans",
      browsePlans: "Browse plans",
      planNote: "Initial reference; the final configuration is validated by engineering.",
      variables: "Monitored variables",
      variableOptions: {
        pressure: "Pressure",
        temperature: "Temperature",
        flow: "Flow",
        level: "Level",
      },
      mounting: "Mounting format",
      mountingOptions: {
        backplate: "Open backplate",
        cabinet: "Enclosure",
        define: "To be defined",
      },
      material: "Base material",
      materialOptions: {
        "316l": "316L stainless",
        "304": "304 stainless",
        define: "To be defined",
      },
      summaryEyebrow: "Engineering summary",
      summaryTitle: "Panel brief",
      summaryApplication: "Application",
      summaryPlan: "Reference",
      summaryVariables: "Variables",
      summaryMounting: "Mounting",
      summaryMaterial: "Material",
      emptyVariables: "To be defined",
      send: "Send brief via WhatsApp",
      email: "Continue by email",
      messageIntro: "Hello, I want to develop an instrumentation panel with Skid Power.",
    },
  },
  es: {
    context: "Productos / Paneles de instrumentación",
    family: "Instrumentación montada",
    title: "Paneles",
    tabs: {
      overview: "Visión general",
      builder: "Construya su panel",
      plans: "Planes API",
    },
    overview: {
      eyebrow: "Del diagrama al panel",
      headlineLead: "Instrumentación montada,",
      headlineAccent: "lista para el proceso.",
      body:
        "Skid Power integra conexiones, válvulas, tubings e instrumentos en paneles desarrollados según cada aplicación. El resultado es un montaje organizado, con interfaces definidas y soporte directo de ingeniería.",
      build: "Construir mi panel",
      contact: "Hablar con ingeniería",
      anatomy: "Un panel definido por la aplicación.",
      anatomyRows: [
        ["01", "Condición del proceso", "Fluido, presión, temperatura y ambiente orientan el arreglo."],
        ["02", "Instrumentación", "Variables, puntos de lectura y señales se definen con el proyecto."],
        ["03", "Integración", "Conexiones, válvulas y tubings forman un conjunto coherente."],
        ["04", "Interfaz", "Entradas, salidas y montaje se preparan para la instalación."],
      ],
      imageLabel: "Panel de instrumentación",
      imageCaption: "Configuración ilustrativa. El arreglo final es definido por ingeniería.",
      imageTags: ["Presión", "Caudal", "Control", "Bloqueo"],
      plans: "Ver Planes API",
    },
    builder: {
      eyebrow: "Brief técnico",
      title: "Construya el punto de partida de su panel.",
      body:
        "Seleccione la información ya conocida. La ingeniería de Skid Power valida materiales, componentes, arreglo y requisitos aplicables antes de la propuesta.",
      application: "Aplicación",
      applicationOptions: {
        seal: "Soporte de sellado",
        process: "Instrumentación de proceso",
        monitoring: "Monitoreo y control",
        custom: "Integración personalizada",
      },
      plan: "Referencia de plan",
      noPlan: "Sin referencia",
      allPlans: "Todos los planes API",
      browsePlans: "Consultar planes",
      planNote: "Referencia inicial; la configuración final es validada por ingeniería.",
      variables: "Variables monitoreadas",
      variableOptions: {
        pressure: "Presión",
        temperature: "Temperatura",
        flow: "Caudal",
        level: "Nivel",
      },
      mounting: "Forma de montaje",
      mountingOptions: {
        backplate: "Placa abierta",
        cabinet: "Gabinete",
        define: "A definir",
      },
      material: "Material base",
      materialOptions: {
        "316l": "Inox 316L",
        "304": "Inox 304",
        define: "A definir",
      },
      summaryEyebrow: "Resumen para ingeniería",
      summaryTitle: "Brief del panel",
      summaryApplication: "Aplicación",
      summaryPlan: "Referencia",
      summaryVariables: "Variables",
      summaryMounting: "Montaje",
      summaryMaterial: "Material",
      emptyVariables: "A definir",
      send: "Enviar brief por WhatsApp",
      email: "Continuar por e-mail",
      messageIntro: "Hola, quiero desarrollar un panel de instrumentación con Skid Power.",
    },
  },
} as const;

const planGuideCopy = {
  pt: {
    eyebrow: "Biblioteca técnica",
    title: "Consulte os planos de selagem.",
    body:
      "Explore a função de cada arranjo antes de iniciar o briefing. Os resumos abaixo são uma leitura funcional própria da Skid Power.",
    search: "Buscar código ou função",
    all: "Todos",
    plan: "Plano",
    flow: "Fluxo funcional",
    use: "Usar como referência",
    note:
      "Referência para orientação inicial. Seleção, instrumentação, limites e requisitos aplicáveis devem ser validados pela engenharia.",
    select: "Selecionar plano",
    count: "planos",
  },
  en: {
    eyebrow: "Technical library",
    title: "Browse the seal plans.",
    body:
      "Explore the role of each arrangement before starting the brief. The summaries below are Skid Power's own functional reading.",
    search: "Search code or function",
    all: "All",
    plan: "Plan",
    flow: "Functional flow",
    use: "Use as reference",
    note:
      "Reference for initial guidance. Selection, instrumentation, limits and applicable requirements must be validated by engineering.",
    select: "Select plan",
    count: "plans",
  },
  es: {
    eyebrow: "Biblioteca técnica",
    title: "Consulte los planes de sellado.",
    body:
      "Explore la función de cada arreglo antes de iniciar el brief. Los resúmenes son una lectura funcional propia de Skid Power.",
    search: "Buscar código o función",
    all: "Todos",
    plan: "Plan",
    flow: "Flujo funcional",
    use: "Usar como referencia",
    note:
      "Referencia para orientación inicial. Selección, instrumentación, límites y requisitos aplicables deben ser validados por ingeniería.",
    select: "Seleccionar plan",
    count: "planes",
  },
} as const;

const tabOrder: TabId[] = ["overview", "builder", "plans"];
const applications: ApplicationId[] = ["seal", "process", "monitoring", "custom"];
const variables: VariableId[] = ["pressure", "temperature", "flow", "level"];
const mountings: MountingId[] = ["backplate", "cabinet", "define"];
const materials: MaterialId[] = ["316l", "304", "define"];
const quickPlans = ["none", "52", "53A", "53B", "54", "65", "72", "74", "76", "other"] as const;

function OptionButton({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-10 w-full rounded-md border px-3 py-2 text-left text-xs font-semibold transition-colors ${
        active
          ? "border-gold bg-gold-wash text-ink"
          : "border-line bg-surface-card text-ink-soft hover:border-gold/55 hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

function Overview({
  locale,
  onBuild,
  onPlans,
}: {
  locale: Locale;
  onBuild: () => void;
  onPlans: () => void;
}) {
  const c = copy[locale].overview;

  return (
    <motion.section
      key="overview"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="panels-overview flex h-full min-h-0 flex-col overflow-hidden lg:grid lg:grid-cols-[minmax(320px,0.82fr)_minmax(520px,1.18fr)]"
    >
      <div className="panels-overview-copy flex shrink-0 flex-col justify-between py-4 pr-0 sm:py-6 lg:min-h-0 lg:shrink lg:py-7 lg:pr-9">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-deep sm:text-[11px]">
            {c.eyebrow}
          </p>
          <h2 className="panels-overview-title mt-3 max-w-[640px] text-[clamp(34px,4.2vw,62px)] font-bold leading-[0.96] text-ink">
            {c.headlineLead}{" "}
            <span className="text-gold-gradient">{c.headlineAccent}</span>
          </h2>
          <p className="panels-overview-body mt-4 max-w-xl text-xs leading-relaxed text-ink-soft sm:mt-5 sm:text-[15px]">
            {c.body}
          </p>
          <div className="panels-hero-actions mt-5 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:flex-wrap sm:gap-2.5">
            <button
              type="button"
              onClick={onBuild}
              className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-strong px-2 text-[11px] font-bold text-white transition-colors hover:bg-gold hover:text-black sm:px-5 sm:text-sm"
            >
              {c.build}
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onPlans}
              className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-gold/70 px-2 text-[11px] font-bold text-gold-text transition-colors hover:bg-gold-wash hover:text-ink sm:px-5 sm:text-sm"
            >
              <BookOpen className="h-4 w-4" />
              {c.plans}
            </button>
            <a
              href="mailto:vendas@skidpower.com?subject=Projeto%20de%20painel%20de%20instrumenta%C3%A7%C3%A3o"
              className="col-span-2 inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-line px-2 text-[11px] font-bold text-ink transition-colors hover:border-gold sm:col-auto sm:px-5 sm:text-sm"
            >
              <Mail className="h-4 w-4" />
              {c.contact}
            </a>
          </div>
        </div>

        <div className="panels-anatomy mt-8 hidden border-t border-line pt-4 sm:block lg:mt-5">
          <p className="mb-2.5 text-xs font-bold text-ink">{c.anatomy}</p>
          <div className="grid grid-cols-2">
            {c.anatomyRows.map(([number, title, body], index) => (
              <div
                key={number}
                className={`grid grid-cols-[26px_1fr] gap-2 py-2.5 ${
                  index % 2 === 0 ? "pr-3" : "border-l border-line pl-3"
                } ${index > 1 ? "border-t border-line" : ""}`}
              >
                <span className="text-[10px] font-bold text-gold-deep">{number}</span>
                <span>
                  <strong className="block text-xs text-ink">{title}</strong>
                  <span className="mt-0.5 hidden text-[10px] leading-snug text-ink-faint xl:block">
                    {body}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="panels-image-stage relative min-h-0 flex-1 overflow-hidden bg-[#080a0c] lg:min-h-0">
        <div className="absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-surface-card to-transparent" />
        <Image
          src="/assets/painel.png"
          alt={c.imageLabel}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-contain object-center"
        />
        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black via-black/70 to-transparent px-5 pb-5 pt-16 text-white sm:px-7">
          <div className="flex items-end justify-between gap-5">
            <div>
              <p className="text-sm font-bold">{c.imageLabel}</p>
              <p className="mt-1 max-w-md text-[10px] leading-relaxed text-white/55">
                {c.imageCaption}
              </p>
            </div>
            <div className="hidden shrink-0 items-center gap-1.5 xl:flex">
              {c.imageTags.map((tag) => (
                <span key={tag} className="border-l border-gold/60 pl-2 text-[10px] font-semibold text-white/72">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function Builder({
  locale,
  plan,
  onPlan,
  onBrowsePlans,
}: {
  locale: Locale;
  plan: string;
  onPlan: (plan: string) => void;
  onBrowsePlans: () => void;
}) {
  const c = copy[locale].builder;
  const [application, setApplication] = useState<ApplicationId>("process");
  const [selectedVariables, setSelectedVariables] = useState<VariableId[]>(["pressure", "flow"]);
  const [mounting, setMounting] = useState<MountingId>("backplate");
  const [material, setMaterial] = useState<MaterialId>("316l");

  const toggleVariable = (variable: VariableId) => {
    setSelectedVariables((current) =>
      current.includes(variable)
        ? current.filter((item) => item !== variable)
        : [...current, variable],
    );
  };

  const planLabel = plan === "none" ? c.noPlan : plan === "other" ? "Outro / Other" : `API ${plan}`;
  const variablesLabel =
    selectedVariables.length > 0
      ? selectedVariables.map((item) => c.variableOptions[item]).join(", ")
      : c.emptyVariables;

  const brief = useMemo(
    () =>
      [
        c.messageIntro,
        "",
        `${c.summaryApplication}: ${c.applicationOptions[application]}`,
        `${c.summaryPlan}: ${planLabel}`,
        `${c.summaryVariables}: ${variablesLabel}`,
        `${c.summaryMounting}: ${c.mountingOptions[mounting]}`,
        `${c.summaryMaterial}: ${c.materialOptions[material]}`,
      ].join("\n"),
    [application, c, material, mounting, planLabel, variablesLabel],
  );

  const whatsappHref = `https://wa.me/551145222237?text=${encodeURIComponent(brief)}`;
  const emailHref = `mailto:vendas@skidpower.com?subject=${encodeURIComponent(
    "Painel de instrumentação - briefing técnico",
  )}&body=${encodeURIComponent(brief)}`;

  return (
    <motion.section
      key="builder"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="soft-scroll flex h-full min-h-0 flex-col gap-5 overflow-y-auto py-4 lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(330px,0.8fr)] lg:gap-7 lg:overflow-hidden lg:py-6"
    >
      <div className="soft-scroll shrink-0 pr-1 lg:min-h-0 lg:shrink lg:overflow-y-auto lg:pr-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-deep sm:text-[11px]">
          {c.eyebrow}
        </p>
        <div className="mt-2 grid gap-3 xl:grid-cols-[minmax(260px,0.72fr)_minmax(0,1.28fr)] xl:items-end">
          <h2 className="text-3xl font-bold leading-[1.02] text-ink sm:text-4xl">{c.title}</h2>
          <p className="max-w-2xl text-xs leading-relaxed text-ink-soft sm:text-sm">{c.body}</p>
        </div>

        <div className="mt-5 grid gap-x-6 gap-y-5 border-t border-line pt-5 xl:grid-cols-2">
          <fieldset>
            <legend className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-faint">
              01 · {c.application}
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {applications.map((item) => (
                <OptionButton
                  key={item}
                  active={application === item}
                  onClick={() => setApplication(item)}
                >
                  {c.applicationOptions[item]}
                </OptionButton>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-faint">
              02 · {c.plan}
            </legend>
            <div className="grid grid-cols-5 gap-1.5">
              {quickPlans.map((item) => (
                <OptionButton key={item} active={plan === item} onClick={() => onPlan(item)}>
                  {item === "none" ? "—" : item === "other" ? "+" : item}
                </OptionButton>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] gap-2">
              <label className="sr-only" htmlFor="panel-api-plan">
                {c.allPlans}
              </label>
              <select
                id="panel-api-plan"
                value={plan === "other" ? "other" : plan}
                onChange={(event) => onPlan(event.target.value)}
                className="min-h-9 w-full rounded-md border border-line bg-surface-card px-3 text-xs font-semibold text-ink outline-none transition-colors focus:border-gold"
              >
                <option value="none">{c.noPlan}</option>
                {API_SEAL_PLAN_CODES.map((code) => (
                  <option key={code} value={code}>
                    API {code}
                  </option>
                ))}
                <option value="other">Outro / Other</option>
              </select>
              <button
                type="button"
                onClick={onBrowsePlans}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-line px-3 text-[10px] font-bold text-ink transition-colors hover:border-gold"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{c.browsePlans}</span>
              </button>
            </div>
            <p className="mt-1.5 text-[10px] leading-relaxed text-ink-faint">{c.planNote}</p>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-faint">
              03 · {c.variables}
            </legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-2">
              {variables.map((item) => {
                const active = selectedVariables.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleVariable(item)}
                    className={`flex min-h-10 items-center gap-2 rounded-md border px-3 text-xs font-semibold transition-colors ${
                      active
                        ? "border-gold bg-gold-wash text-ink"
                        : "border-line bg-surface-card text-ink-soft hover:border-gold/55"
                    }`}
                  >
                    <span
                      className={`grid h-4 w-4 place-items-center rounded-sm border ${
                        active ? "border-gold bg-gold text-black" : "border-line"
                      }`}
                    >
                      {active && <Check className="h-3 w-3" />}
                    </span>
                    {c.variableOptions[item]}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="grid grid-cols-2 gap-4">
            <fieldset>
              <legend className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-faint">
                04 · {c.mounting}
              </legend>
              <div className="space-y-1.5">
                {mountings.map((item) => (
                  <OptionButton key={item} active={mounting === item} onClick={() => setMounting(item)}>
                    {c.mountingOptions[item]}
                  </OptionButton>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-faint">
                05 · {c.material}
              </legend>
              <div className="space-y-1.5">
                {materials.map((item) => (
                  <OptionButton key={item} active={material === item} onClick={() => setMaterial(item)}>
                    {c.materialOptions[item]}
                  </OptionButton>
                ))}
              </div>
            </fieldset>
          </div>
        </div>
      </div>

      <aside className="relative min-h-[360px] shrink-0 overflow-hidden rounded-md bg-[#08090b] p-5 text-white sm:p-6 lg:min-h-0 lg:shrink">
        <Image
          src="/assets/painel.png"
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 34vw"
          className="pointer-events-none object-cover object-center opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/80 to-black" />
        <div className="relative flex h-full flex-col">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-bright">
              {c.summaryEyebrow}
            </p>
            <Settings2 className="h-4 w-4 text-white/55" />
          </div>
          <h3 className="mt-2 text-2xl font-bold">{c.summaryTitle}</h3>

          <dl className="mt-5 divide-y divide-white/12 border-y border-white/12">
            {[
              [c.summaryApplication, c.applicationOptions[application]],
              [c.summaryPlan, planLabel],
              [c.summaryVariables, variablesLabel],
              [c.summaryMounting, c.mountingOptions[mounting]],
              [c.summaryMaterial, c.materialOptions[material]],
            ].map(([label, value]) => (
              <div key={label} className="grid grid-cols-[92px_1fr] gap-3 py-2.5">
                <dt className="text-[10px] font-semibold text-white/48">{label}</dt>
                <dd className="text-xs font-semibold leading-snug text-white">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto space-y-2 pt-5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-11 w-full items-center justify-between rounded-md bg-gold px-4 text-sm font-bold text-black transition-colors hover:bg-gold-bright"
            >
              <span className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                {c.send}
              </span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={emailHref}
              className="flex min-h-10 w-full items-center justify-center gap-2 rounded-md border border-white/18 text-xs font-semibold text-white/75 transition-colors hover:border-white/45 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              {c.email}
            </a>
          </div>
        </div>
      </aside>
    </motion.section>
  );
}

function PlanGuide({
  locale,
  initialPlan,
  onUsePlan,
}: {
  locale: Locale;
  initialPlan: string;
  onUsePlan: (plan: string) => void;
}) {
  const c = planGuideCopy[locale];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | SealPlanCategory>("all");
  const [selectedCode, setSelectedCode] = useState(
    API_SEAL_PLAN_CODES.includes(initialPlan) ? initialPlan : "52",
  );

  const filteredPlans = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase(locale);
    return API_SEAL_PLANS.filter((plan) => {
      const matchesCategory = category === "all" || plan.category === category;
      const matchesQuery =
        !normalized ||
        plan.code.toLocaleLowerCase(locale).includes(normalized) ||
        plan.title[locale].toLocaleLowerCase(locale).includes(normalized) ||
        plan.summary[locale].toLocaleLowerCase(locale).includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [category, locale, query]);

  useEffect(() => {
    if (filteredPlans.length > 0 && !filteredPlans.some((plan) => plan.code === selectedCode)) {
      setSelectedCode(filteredPlans[0].code);
    }
  }, [filteredPlans, selectedCode]);

  const selectedPlan =
    filteredPlans.find((plan) => plan.code === selectedCode) ??
    API_SEAL_PLANS.find((plan) => plan.code === selectedCode) ??
    API_SEAL_PLANS[0];
  const categoryLabel =
    API_PLAN_CATEGORIES.find((item) => item.id === selectedPlan.category)?.label[locale] ?? "";

  return (
    <motion.section
      key="plans"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="panel-plan-guide soft-scroll flex h-full min-h-0 flex-col gap-5 overflow-y-auto py-4 lg:grid lg:grid-cols-[minmax(300px,0.72fr)_minmax(0,1.28fr)] lg:overflow-hidden lg:py-5"
    >
      <div className="flex shrink-0 flex-col lg:min-h-0 lg:shrink">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-deep sm:text-[11px]">
          {c.eyebrow}
        </p>
        <h2 className="mt-2 text-3xl font-bold leading-[1.02] text-ink sm:text-4xl">{c.title}</h2>
        <p className="mt-2 max-w-xl text-xs leading-relaxed text-ink-soft">{c.body}</p>

        <label className="relative mt-4 block">
          <span className="sr-only">{c.search}</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={c.search}
            className="min-h-10 w-full rounded-md border border-line bg-surface-card pl-10 pr-3 text-xs text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-gold"
          />
        </label>

        <div className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`shrink-0 rounded-sm border px-2.5 py-1.5 text-[10px] font-bold ${
              category === "all"
                ? "border-gold bg-gold-wash text-ink"
                : "border-line text-ink-soft hover:border-gold/55"
            }`}
          >
            {c.all}
          </button>
          {API_PLAN_CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategory(item.id)}
              className={`shrink-0 rounded-sm border px-2.5 py-1.5 text-[10px] font-bold ${
                category === item.id
                  ? "border-gold bg-gold-wash text-ink"
                  : "border-line text-ink-soft hover:border-gold/55"
              }`}
            >
              {item.label[locale]}
            </button>
          ))}
        </div>

        <label className="mt-2 block lg:hidden">
          <span className="sr-only">{c.select}</span>
          <select
            value={selectedPlan.code}
            onChange={(event) => setSelectedCode(event.target.value)}
            className="min-h-10 w-full rounded-md border border-line bg-surface-card px-3 text-xs font-bold text-ink outline-none focus:border-gold"
          >
            {filteredPlans.map((plan) => (
              <option key={plan.code} value={plan.code}>
                API {plan.code} · {plan.title[locale]}
              </option>
            ))}
          </select>
        </label>

        <div className="soft-scroll mt-3 hidden min-h-0 flex-1 overflow-y-auto border-t border-line lg:block">
          {filteredPlans.map((plan) => {
            const active = plan.code === selectedPlan.code;
            return (
              <button
                key={plan.code}
                type="button"
                onClick={() => setSelectedCode(plan.code)}
                className={`grid w-full grid-cols-[54px_1fr_auto] items-center gap-3 border-b border-line px-2 py-2.5 text-left transition-colors ${
                  active ? "bg-strong text-white" : "text-ink hover:bg-surface"
                }`}
              >
                <span className={`text-sm font-black ${active ? "text-gold-bright" : "text-gold-deep"}`}>
                  {plan.code}
                </span>
                <span className="truncate text-xs font-semibold">{plan.title[locale]}</span>
                <ChevronRight className={`h-3.5 w-3.5 ${active ? "text-white/55" : "text-ink-faint"}`} />
              </button>
            );
          })}
        </div>
        <p className="mt-2 hidden text-[10px] text-ink-faint lg:block">
          {filteredPlans.length} {c.count}
        </p>
      </div>

      <article className="panel-plan-detail relative min-h-[430px] shrink-0 overflow-hidden rounded-md bg-[#08090b] p-5 text-white sm:p-7 lg:min-h-0 lg:shrink">
        <div className="pointer-events-none absolute -right-8 -top-12 text-[220px] font-black leading-none text-white/[0.025]">
          {selectedPlan.code}
        </div>
        <div className="relative flex h-full flex-col">
          <div className="flex items-start justify-between gap-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-bright">
                {c.plan} API
              </p>
              <div className="mt-1 flex items-end gap-4">
                <strong className="text-6xl font-black leading-none text-white sm:text-7xl">
                  {selectedPlan.code}
                </strong>
                <span className="mb-1 border-l border-gold/55 pl-3 text-[10px] font-bold uppercase tracking-[0.12em] text-white/55">
                  {categoryLabel}
                </span>
              </div>
            </div>
            <BookOpen className="h-5 w-5 text-white/35" />
          </div>

          <h3 className="mt-5 max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl">
            {selectedPlan.title[locale]}
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/68">
            {selectedPlan.summary[locale]}
          </p>

          <div className="mt-6 border-y border-white/14 py-4">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-white/40">
              {c.flow}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {selectedPlan.flow.map((node, index) => (
                <div key={`${node}-${index}`} className="flex items-center gap-2">
                  <span className="rounded-sm border border-white/16 bg-white/[0.04] px-3 py-2 text-[11px] font-semibold text-white/85">
                    {API_PLAN_NODE_LABELS[node][locale]}
                  </span>
                  {index < selectedPlan.flow.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 text-gold" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-auto flex flex-col gap-4 pt-5 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-xl text-[10px] leading-relaxed text-white/45">{c.note}</p>
            <button
              type="button"
              onClick={() => onUsePlan(selectedPlan.code)}
              className="inline-flex min-h-11 shrink-0 items-center justify-between gap-4 rounded-md bg-gold px-4 text-xs font-bold text-black transition-colors hover:bg-gold-bright"
            >
              {c.use}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </article>
    </motion.section>
  );
}

export default function PanelsSkidsWorkbench() {
  const { locale } = useLocale();
  const c = copy[locale];
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [selectedPlan, setSelectedPlan] = useState("none");

  return (
    <SiteShell>
      <div className="panels-workbench flex h-full min-h-0 flex-col px-5 pb-4 pt-3 sm:px-9 sm:pb-6 sm:pt-4 lg:px-12">
        <div className="panels-context flex shrink-0 flex-col gap-3 border-b border-line pb-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-ink-faint sm:text-[10px]">
              {c.context}
            </p>
            <div className="mt-1.5 flex items-baseline gap-3">
              <h1 className="text-3xl font-bold leading-none text-ink sm:text-[40px]">{c.title}</h1>
              <span className="hidden border-l border-gold pl-3 text-xs font-semibold text-gold-deep sm:inline">
                {c.family}
              </span>
            </div>
          </div>

          <div
            role="tablist"
            aria-label={c.title}
            className="no-scrollbar flex max-w-full shrink-0 gap-1 overflow-x-auto"
          >
            {tabOrder.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`panels-${tab}`}
                  onClick={() => setActiveTab(tab)}
                  className={`relative min-h-9 shrink-0 px-3 text-xs font-semibold transition-colors sm:px-4 ${
                    active ? "text-ink" : "text-ink-faint hover:text-ink"
                  }`}
                >
                  {c.tabs[tab]}
                  <span
                    className={`absolute inset-x-3 bottom-0 h-0.5 transition-colors ${
                      active ? "bg-gold" : "bg-transparent"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div id={`panels-${activeTab}`} role="tabpanel" className="min-h-0 flex-1">
          <AnimatePresence mode="wait" initial={false}>
            {activeTab === "overview" && (
              <Overview
                locale={locale}
                onBuild={() => setActiveTab("builder")}
                onPlans={() => setActiveTab("plans")}
              />
            )}
            {activeTab === "builder" && (
              <Builder
                locale={locale}
                plan={selectedPlan}
                onPlan={setSelectedPlan}
                onBrowsePlans={() => setActiveTab("plans")}
              />
            )}
            {activeTab === "plans" && (
              <PlanGuide
                locale={locale}
                initialPlan={selectedPlan}
                onUsePlan={(plan) => {
                  setSelectedPlan(plan);
                  setActiveTab("builder");
                }}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </SiteShell>
  );
}
