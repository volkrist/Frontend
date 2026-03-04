"use client";

import { useState } from "react";
import type { Tariff } from "@/lib/tariffs";

export default function BuySection({
  selected,
  expired,
}: {
  selected: Tariff;
  expired: boolean;
}) {
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState(false);
  const [blink, setBlink] = useState(false);

  function onBuy() {
    if (!agree) return;
    setBlink(true);
    setTimeout(() => setBlink(false), 500);
    setError(false);
    console.log("BUY", { id: selected.id, expired });
  }

  return (
    <div className="min-w-0 rounded-2xl bg-neutral-800/60 p-4 text-white md:p-5">
      <label
        className={[
          "flex cursor-pointer items-start gap-2 text-sm",
          error ? "text-red-400" : "text-neutral-400",
        ].join(" ")}
      >
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => {
            setAgree(e.target.checked);
            setError(false);
          }}
          className="mt-1 h-4 w-4 rounded border-neutral-500 bg-neutral-700 text-amber-500 focus:ring-amber-500"
        />
        <span className="min-w-0 break-words">Я согласен с условиями и политикой</span>
      </label>

      <button
        type="button"
        onClick={onBuy}
        disabled={!agree}
        className={[
          "mt-4 w-full min-w-0 max-w-full rounded-xl py-3.5 font-semibold transition-all duration-200",
          agree
            ? "bg-amber-400 text-white hover:bg-amber-300"
            : "cursor-not-allowed bg-neutral-700 text-neutral-400",
          blink ? "animate-pulse" : "",
          blink && error ? "ring-4 ring-red-500/50" : "",
        ].join(" ")}
      >
        Купить
      </button>

      {/* Блок гарантии как в Figma — зелёная обводка */}
      <div className="mt-4 rounded-2xl border-2 border-emerald-500 bg-emerald-900/40 p-4">
        <div className="font-semibold text-emerald-400">
          Гарантия возврата 30 дней
        </div>
        <p className="mt-2 min-w-0 break-words text-sm text-neutral-400">
          Мы уверены, что ты получишь видимые результаты уже через 4 недели! Мы
          готовы полностью вернуть твои деньги в течение 30 дней с момента
          покупки, если ты не получишь видимых результатов.
        </p>
      </div>
    </div>
  );
}
