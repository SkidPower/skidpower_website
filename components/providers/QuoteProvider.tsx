"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import type { ThreadStandard } from "@/lib/fittings-catalog";
import {
  DEFAULT_FITTING_MATERIAL,
  isFittingMaterial,
  type FittingMaterial,
} from "@/lib/fittings-materials";
import {
  getQuoteVariantById,
  getQuoteVariantProductCode,
  quoteVariantRequiresThread,
  quoteVariantSupportsMaterial,
} from "@/lib/quote-catalog";
import type { QuoteItem } from "@/lib/quote-types";

const STORAGE_KEY = "skidpower-quote-items";
export const QUOTE_RETURN_KEY = "skidpower-quote-return-href";
const MAX_LINES = 50;
const MAX_QUANTITY = 9999;

interface AddQuoteItem {
  productCode: string;
  variantId: string;
  threadStandard?: ThreadStandard;
  material: FittingMaterial;
  quantity: number;
}

interface QuoteContextValue {
  items: QuoteItem[];
  itemCount: number;
  totalQuantity: number;
  addItem: (item: AddQuoteItem) => { ok: boolean; reason?: "limit" };
  getItemQuantity: (item: Omit<AddQuoteItem, "productCode" | "quantity">) => number;
  decrementItem: (item: Omit<AddQuoteItem, "productCode" | "quantity">) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  removeItem: (lineId: string) => void;
  clearItems: () => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

const clampQuantity = (value: number) =>
  Math.min(MAX_QUANTITY, Math.max(1, Math.round(Number.isFinite(value) ? value : 1)));

const quoteLineId = (
  item: Pick<AddQuoteItem, "variantId" | "threadStandard" | "material">,
) => `${item.variantId}:${item.threadStandard ?? "none"}:${item.material}`;

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (pathname === "/quote") return;

    const rememberCurrentLocation = () => {
      window.sessionStorage.setItem(
        QUOTE_RETURN_KEY,
        `${window.location.pathname}${window.location.search}${window.location.hash}`,
      );
    };

    rememberCurrentLocation();
    window.addEventListener("hashchange", rememberCurrentLocation);
    return () => window.removeEventListener("hashchange", rememberCurrentLocation);
  }, [pathname]);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = stored ? JSON.parse(stored) : [];
      if (Array.isArray(parsed)) {
        const migrated = new Map<string, QuoteItem>();

        for (const value of parsed) {
          if (!value || typeof value !== "object") continue;
          const item = value as Record<string, unknown>;
          const resolved = typeof item.variantId === "string"
            ? getQuoteVariantById(item.variantId)
            : undefined;
          if (
            typeof item.productCode !== "string" ||
            typeof item.variantId !== "string" ||
            !resolved ||
            getQuoteVariantProductCode(resolved) !== item.productCode.toUpperCase() ||
            (
              item.threadStandard !== undefined &&
              item.threadStandard !== "NPT" &&
              item.threadStandard !== "BSP" &&
              item.threadStandard !== "BSPT"
            )
          ) continue;

          const material = isFittingMaterial(item.material) &&
            quoteVariantSupportsMaterial(resolved, item.material)
            ? item.material
            : DEFAULT_FITTING_MATERIAL;
          const threadStandard = quoteVariantRequiresThread(resolved)
            ? (item.threadStandard as ThreadStandard | undefined) ?? "NPT"
            : undefined;
          const lineId = quoteLineId({
            variantId: item.variantId,
            threadStandard,
            material,
          });
          const quantity = clampQuantity(Number(item.quantity));
          const existing = migrated.get(lineId);

          migrated.set(lineId, {
            lineId,
            productCode: item.productCode,
            variantId: item.variantId,
            threadStandard,
            material,
            quantity: clampQuantity((existing?.quantity ?? 0) + quantity),
          });
        }

        setItems([...migrated.values()].slice(0, MAX_LINES));
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [hydrated, items]);

  const addItem: QuoteContextValue["addItem"] = (incoming) => {
    const lineId = quoteLineId(incoming);
    const existing = items.find((item) => item.lineId === lineId);
    if (!existing && items.length >= MAX_LINES) return { ok: false, reason: "limit" };

    setItems((current) => {
      const index = current.findIndex((item) => item.lineId === lineId);
      if (index < 0) {
        return [
          ...current,
          { ...incoming, quantity: clampQuantity(incoming.quantity), lineId },
        ];
      }

      return current.map((item, itemIndex) =>
        itemIndex === index
          ? { ...item, quantity: clampQuantity(item.quantity + incoming.quantity) }
          : item,
      );
    });
    return { ok: true };
  };

  const value = useMemo<QuoteContextValue>(
    () => ({
      items,
      itemCount: items.length,
      totalQuantity: items.reduce((sum, item) => sum + item.quantity, 0),
      addItem,
      getItemQuantity: (item) =>
        items.find((quoteItem) => quoteItem.lineId === quoteLineId(item))?.quantity ?? 0,
      decrementItem: (item) => {
        const lineId = quoteLineId(item);
        setItems((current) =>
          current.flatMap((quoteItem) => {
            if (quoteItem.lineId !== lineId) return [quoteItem];
            return quoteItem.quantity > 1
              ? [{ ...quoteItem, quantity: quoteItem.quantity - 1 }]
              : [];
          }),
        );
      },
      updateQuantity: (lineId, quantity) =>
        setItems((current) =>
          current.map((item) =>
            item.lineId === lineId ? { ...item, quantity: clampQuantity(quantity) } : item,
          ),
        ),
      removeItem: (lineId) =>
        setItems((current) => current.filter((item) => item.lineId !== lineId)),
      clearItems: () => setItems([]),
    }),
    [items],
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) throw new Error("useQuote must be used inside QuoteProvider");
  return context;
}
