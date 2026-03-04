"use client";

import type { Tariff } from "@/lib/tariffs";

function discountPercent(price: number, full: number) {
  if (!full || full <= price) return 0;
  return Math.round(((full - price) / full) * 100);
}

export default function TariffCard({
  tariff,
  selected,
  expired,
  onSelect,
}: {
  tariff: Tariff;
  selected: boolean;
  expired: boolean;
  onSelect: () => void;
}) {
  const showDiscount = !expired && tariff.full_price > tariff.price;
  const hasDiscount = tariff.full_price > tariff.price;
  const pct = hasDiscount ? discountPercent(tariff.price, tariff.full_price) : 0;
  const isBest = tariff.is_best;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={`Тариф ${tariff.period}`}
      onClick={onSelect}
      className={[
        "relative min-w-0 w-full max-w-full rounded-2xl border p-4 text-left transition-all duration-200",
        "text-white focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-figma-card",
        isBest
          ? "bg-neutral-800/90 ring-1 ring-amber-400/50"
          : "bg-neutral-800/80",
        selected
          ? "border-amber-400 ring-2 ring-amber-400/40 shadow-lg shadow-amber-400/10"
          : "border-neutral-600 hover:border-neutral-500",
      ].join(" ")}
    >
      {tariff.is_best && (
        <span className="absolute right-3 top-3 rounded-full bg-amber-400 px-2.5 py-1 text-xs font-semibold text-neutral-900">
          ХИТ
        </span>
      )}

      <div className="text-sm text-neutral-400">{tariff.period}</div>

      <div className="mt-2 flex flex-wrap items-baseline gap-2">
        <div className="text-2xl font-bold transition-opacity duration-300">
          {expired ? tariff.full_price : tariff.price} Р
        </div>
        <div
          className={[
            "text-sm text-neutral-500 line-through transition-opacity duration-300",
            showDiscount ? "opacity-100" : "opacity-0",
          ].join(" ")}
        >
          {tariff.full_price} Р
        </div>
      </div>

      {hasDiscount && pct > 0 && (
        <div
          className={[
            "mt-2 inline-flex rounded bg-red-500 px-2 py-0.5 text-xs font-semibold transition-opacity duration-300",
            showDiscount ? "opacity-100" : "opacity-0",
          ].join(" ")}
        >
          -{pct}%
        </div>
      )}

      <div className="mt-3 min-w-0 break-words text-sm text-neutral-400">{tariff.text}</div>
    </button>
  );
}
