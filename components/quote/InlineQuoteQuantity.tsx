"use client";

import { Minus, Plus } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";

const copy = {
  pt: {
    add: "Adicionar uma unidade",
    remove: "Remover uma unidade",
  },
  en: {
    add: "Add one unit",
    remove: "Remove one unit",
  },
  es: {
    add: "Agregar una unidad",
    remove: "Quitar una unidad",
  },
} as const;

export default function InlineQuoteQuantity({
  quantity,
  itemLabel,
  disabled = false,
  onIncrement,
  onDecrement,
}: {
  quantity: number;
  itemLabel: string;
  disabled?: boolean;
  onIncrement: () => void;
  onDecrement: () => void;
}) {
  const { locale } = useLocale();
  const c = copy[locale];

  if (quantity <= 0) {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={(event) => {
          event.stopPropagation();
          onIncrement();
        }}
        className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-strong text-white transition-colors hover:bg-gold hover:text-black disabled:cursor-not-allowed disabled:opacity-40"
        aria-label={`${c.add}: ${itemLabel}`}
        title={c.add}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    );
  }

  return (
    <div className="inline-flex h-8 items-stretch overflow-hidden rounded-md border border-gold bg-surface-card">
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onDecrement();
        }}
        className="grid w-7 place-items-center text-gold-deep transition-colors hover:bg-gold hover:text-black"
        aria-label={`${c.remove}: ${itemLabel}`}
        title={c.remove}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="grid min-w-7 place-items-center border-x border-gold/40 bg-gold-wash px-1 font-mono text-[10px] font-black text-ink">
        {quantity}
      </span>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onIncrement();
        }}
        className="grid w-7 place-items-center bg-gold text-black transition-colors hover:bg-gold-bright"
        aria-label={`${c.add}: ${itemLabel}`}
        title={c.add}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
