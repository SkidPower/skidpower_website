import {
  FITTING_PRODUCTS,
  formatFittingVariant,
  getVariantById,
  type S68Variant,
  type ThreadStandard,
} from "@/lib/fittings-catalog";
import type { Locale } from "@/lib/i18n";
import {
  FITTING_MATERIALS,
  PIPE_FITTING_MATERIALS,
  type FittingMaterial,
} from "@/lib/fittings-materials";
import {
  formatPipeFittingVariant,
  getPipeFittingProduct,
  getPipeFittingVariantById,
  type PipeFittingVariant,
} from "@/lib/pipe-fittings-catalog";
import {
  formatTubingVariant,
  getTubingVariantById,
  type TubingVariant,
} from "@/lib/tubings-catalog";
import {
  formatValveVariant,
  getValveProduct,
  getValvePublishedPressure,
  getValveVariantById,
  type ValveVariant,
} from "@/lib/valves-catalog";
import {
  getServiceVariantById,
  type ServiceVariant,
} from "@/lib/services-catalog";
import {
  formatManifoldVariant,
  getManifoldPackingLabel,
  getManifoldProduct,
  getManifoldTipLabel,
  getManifoldVariantById,
  type ManifoldVariant,
} from "@/lib/manifolds-catalog";

export type ResolvedQuoteVariant =
  | { kind: "double-ferrule"; variant: S68Variant }
  | { kind: "pipe-fitting"; variant: PipeFittingVariant }
  | { kind: "tubing"; variant: TubingVariant }
  | { kind: "valve"; variant: ValveVariant }
  | { kind: "service"; variant: ServiceVariant }
  | { kind: "manifold"; variant: ManifoldVariant };

export function getQuoteVariantById(variantId: string): ResolvedQuoteVariant | undefined {
  const doubleFerrule = getVariantById(variantId);
  if (doubleFerrule) return { kind: "double-ferrule", variant: doubleFerrule };

  const pipeFitting = getPipeFittingVariantById(variantId);
  if (pipeFitting) return { kind: "pipe-fitting", variant: pipeFitting };

  const tubing = getTubingVariantById(variantId);
  if (tubing) return { kind: "tubing", variant: tubing };

  const valve = getValveVariantById(variantId);
  if (valve) return { kind: "valve", variant: valve };

  const service = getServiceVariantById(variantId);
  if (service) return { kind: "service", variant: service };

  const manifold = getManifoldVariantById(variantId);
  if (manifold) return { kind: "manifold", variant: manifold };

  return undefined;
}

export function getQuoteVariantProductCode(resolved: ResolvedQuoteVariant) {
  return resolved.variant.productCode;
}

export function getQuoteVariantSystem(resolved: ResolvedQuoteVariant) {
  return resolved.variant.system;
}

export function getQuoteVariantImage(resolved: ResolvedQuoteVariant) {
  if (resolved.kind === "pipe-fitting") {
    return getPipeFittingProduct(resolved.variant.productCode)?.image ??
      "/assets/pipe-fittings/products/k100/black.png";
  }
  if (resolved.kind === "tubing") return "/assets/tubings.png";
  if (resolved.kind === "valve") {
    return getValveProduct(resolved.variant.productCode)?.blackImage ??
      "/assets/valves/S6800/S6800_BLACK.png";
  }
  if (resolved.kind === "service") {
    return resolved.variant.variantId === "service-tube-bending"
      ? "/assets/skid-services/tube-bending/tube-bending-hero.b8f82444.png"
      : "/assets/skid-services/corte_tubo_icon.c012e896.png";
  }
  if (resolved.kind === "manifold") {
    return getManifoldProduct(resolved.variant.productCode)?.blackImage ??
      "/assets/manifolds/s-sv2a/black.png";
  }

  return FITTING_PRODUCTS.find(
    (product) => product.code === resolved.variant.productCode,
  )?.image ?? "/assets/fittings/products/s68/black.png";
}

export function getQuoteProductName(
  resolved: ResolvedQuoteVariant,
  locale: Locale,
) {
  if (resolved.kind === "pipe-fitting") {
    return getPipeFittingProduct(resolved.variant.productCode)?.name[locale] ??
      resolved.variant.productCode;
  }
  if (resolved.kind === "tubing") {
    return locale === "en"
      ? "Seamless Tubing"
      : locale === "es"
        ? "Tubing sin Costura"
        : "Tubing sem Costura";
  }
  if (resolved.kind === "valve") {
    return getValveProduct(resolved.variant.productCode)?.name[locale] ??
      resolved.variant.productCode;
  }
  if (resolved.kind === "service") return resolved.variant.name[locale];
  if (resolved.kind === "manifold") {
    return getManifoldProduct(resolved.variant.productCode)?.name[locale] ??
      resolved.variant.productCode;
  }

  return FITTING_PRODUCTS.find(
    (product) => product.code === resolved.variant.productCode,
  )?.name[locale] ?? resolved.variant.productCode;
}

export function formatQuoteQuantity(
  resolved: ResolvedQuoteVariant,
  quantity: number,
  locale: Locale,
) {
  if (resolved.kind === "tubing") {
    const unit = locale === "en"
      ? quantity === 1 ? "6 m bar" : "6 m bars"
      : locale === "es"
        ? quantity === 1 ? "barra de 6 m" : "barras de 6 m"
        : quantity === 1 ? "barra de 6 m" : "barras de 6 m";
    return `${quantity} ${unit}`;
  }

  if (resolved.kind === "service") {
    const unit = locale === "en"
      ? quantity === 1 ? "service" : "services"
      : locale === "es"
        ? quantity === 1 ? "servicio" : "servicios"
        : quantity === 1 ? "serviço" : "serviços";
    return `${quantity} ${unit}`;
  }

  return `${quantity} ${locale === "en" ? "pcs" : "un."}`;
}

export function quoteVariantRequiresThread(resolved: ResolvedQuoteVariant) {
  if (resolved.kind === "pipe-fitting") {
    return getPipeFittingProduct(resolved.variant.productCode)?.requiresThreadStandard ?? false;
  }

  if (resolved.kind === "tubing") return false;
  if (resolved.kind === "service") return false;
  if (resolved.kind === "manifold") return false;
  if (resolved.kind === "valve") {
    return getValveProduct(resolved.variant.productCode)?.connectionType === "threaded";
  }

  return Boolean(resolved.variant.threadSize);
}

export function quoteVariantSupportsMaterial(
  resolved: ResolvedQuoteVariant,
  material: FittingMaterial,
) {
  if (resolved.kind === "tubing") return material === "stainless-a269";
  if (resolved.kind === "service") return material === "special";
  if (resolved.kind === "manifold") {
    return Boolean(
      getManifoldProduct(resolved.variant.productCode)?.materials.includes(material),
    );
  }
  if (resolved.kind === "valve") {
    return Boolean(
      getValveProduct(resolved.variant.productCode)?.materials.includes(material),
    );
  }

  const allowed = resolved.kind === "pipe-fitting"
    ? PIPE_FITTING_MATERIALS
    : FITTING_MATERIALS;
  return (allowed as readonly string[]).includes(material);
}

export function formatQuoteVariant(
  resolved: ResolvedQuoteVariant,
  threadStandard?: ThreadStandard,
  locale: Locale = "pt",
) {
  if (resolved.kind === "pipe-fitting") {
    return formatPipeFittingVariant(resolved.variant, threadStandard);
  }
  if (resolved.kind === "tubing") return formatTubingVariant(resolved.variant);
  if (resolved.kind === "valve") {
    return formatValveVariant(resolved.variant, threadStandard);
  }
  if (resolved.kind === "service") {
    return resolved.variant.name[locale];
  }
  if (resolved.kind === "manifold") {
    return formatManifoldVariant(resolved.variant, locale);
  }
  return formatFittingVariant(resolved.variant, threadStandard);
}

export function getQuoteVariantDetails(
  resolved: ResolvedQuoteVariant,
  locale: Locale,
) {
  if (resolved.kind === "tubing") {
    const unit = resolved.variant.system === "metric" ? "mm" : "in";
    const pressure = locale === "pt"
      ? "pressão publicada"
      : locale === "en"
        ? "published pressure"
        : "presión publicada";
    return [
      `OD: ${resolved.variant.outerDiameter} ${unit}`,
      `${locale === "en" ? "wall" : locale === "es" ? "espesor" : "parede"}: ${resolved.variant.wallThickness} ${unit}`,
      `${pressure}: ${resolved.variant.workingPressure} ${resolved.variant.pressureUnit}`,
      locale === "en" ? "supply: complete 6 m bar" : locale === "es" ? "suministro: barra completa de 6 m" : "fornecimento: barra completa de 6 m",
    ].join(" · ");
  }

  if (resolved.kind === "service") {
    return resolved.variant.details[locale];
  }

  if (resolved.kind === "manifold") {
    const product = getManifoldProduct(resolved.variant.productCode);
    const mounting = product?.mounting === "direct"
      ? locale === "en" ? "direct mounting" : locale === "es" ? "montaje directo" : "montagem direta"
      : locale === "en" ? "remote mounting" : locale === "es" ? "montaje remoto" : "montagem remota";
    const process = locale === "en" ? "process" : locale === "es" ? "proceso" : "processo";
    const instrument = locale === "en" ? "instrument" : "instrumento";
    const drain = locale === "en" ? "drain" : locale === "es" ? "drenaje" : "dreno";
    const packing = locale === "en" ? "packing" : locale === "es" ? "empaquetadura" : "gaxeta";
    const tip = locale === "en" ? "tip" : locale === "es" ? "punta" : "ponta";
    return [
      mounting,
      `${process}: ${resolved.variant.processConnection}`,
      `${instrument}: ${resolved.variant.instrumentConnection}`,
      `${drain}: ${resolved.variant.drainConnection}`,
      `${packing}: ${getManifoldPackingLabel(resolved.variant.packing, locale)}`,
      `${tip}: ${getManifoldTipLabel(resolved.variant.stemTip, locale)}`,
    ].join(" · ");
  }

  if (resolved.kind === "pipe-fitting") {
    const product = getPipeFittingProduct(resolved.variant.productCode);
    const primary = product?.primaryLabel[locale] ?? "T";
    const secondary = product?.secondaryLabel?.[locale];
    return [
      `${primary}: ${resolved.variant.primarySize}`,
      resolved.variant.secondarySize && secondary
        ? `${secondary}: ${resolved.variant.secondarySize}`
        : "",
      locale === "pt"
        ? resolved.variant.system === "imperial" ? "cotas em polegada" : "cotas físicas em milímetro"
        : locale === "en"
          ? resolved.variant.system === "imperial" ? "inch dimensions" : "physical dimensions in millimeters"
          : resolved.variant.system === "imperial" ? "cotas en pulgadas" : "cotas físicas en milímetros",
    ].filter(Boolean).join(" · ");
  }

  if (resolved.kind === "valve") {
    const product = getValveProduct(resolved.variant.productCode);
    const unit = resolved.variant.system === "metric" ? "mm" : "in";
    const pressureValue = product
      ? getValvePublishedPressure(product, resolved.variant)
      : resolved.variant.pressure;
    const pressure = pressureValue
      ? `${locale === "en" ? "published pressure" : locale === "es" ? "presión publicada" : "pressão publicada"}: ${pressureValue}`
      : "";
    return [
      `${product?.primaryLabel[locale] ?? "Size"}: ${resolved.variant.size} ${unit}`,
      pressure,
    ].filter(Boolean).join(" · ");
  }

  const variant = resolved.variant;
  const product = FITTING_PRODUCTS.find((item) => item.code === variant.productCode);
  const threadLabel = locale === "en" ? "thread" : locale === "es" ? "rosca" : "rosca";
  const parts = [
    variant.system === "metric" ? `${variant.tubeOD} mm OD` : `${variant.tubeOD} OD`,
    variant.secondaryOD
      ? variant.system === "metric" ? `${variant.secondaryOD} mm` : variant.secondaryOD
      : "",
    variant.flangeNPS ? `NPS ${variant.flangeNPS}` : "",
    variant.flangeClass ? `${locale === "en" ? "class" : locale === "es" ? "clase" : "classe"} ${variant.flangeClass}` : "",
    variant.threadSize ? `${variant.threadSize} ${product?.connectionType === "threaded" ? threadLabel : ""}`.trim() : "",
  ];
  return parts.filter(Boolean).join(" · ");
}

export function getQuoteVariantHref(resolved: ResolvedQuoteVariant) {
  if (resolved.kind === "pipe-fitting") {
    return `/pipe-fittings/${resolved.variant.productCode.toLowerCase()}`;
  }
  if (resolved.kind === "tubing") return "/tubings";
  if (resolved.kind === "service") {
    if (resolved.variant.variantId === "service-tube-cutting") {
      return "/skid-services/tube-cutting";
    }
    if (resolved.variant.variantId === "service-tube-bending") {
      return "/skid-services/tube-bending";
    }
    return "/skid-services";
  }
  if (resolved.kind === "manifold") {
    return `/manifolds/${resolved.variant.productCode.toLowerCase()}`;
  }
  if (resolved.kind === "valve") {
    return `/valves/${resolved.variant.productCode.toLowerCase()}`;
  }
  if (resolved.variant.productCode === "F300") return "/flanges/f300";
  return `/fittings/${resolved.variant.productCode.toLowerCase()}`;
}
