"use client";

import { useEffect, useMemo, useState } from "react";
import type { Tariff } from "@/lib/tariffs";
import TimerBar from "@/components/TimerBar";
import TariffCard from "@/components/TariffCard";
import BuySection from "@/components/BuySection";

type Props = { tariffs: Tariff[] };

const FEATURES = [
  "Доступ ко всем видам тренировок в любое время",
  "Подробная статистика прогресса и достижений",
  "Личная поддержка куратора",
];

export default function OfferPage({ tariffs }: Props) {
  const defaultTariffId = useMemo(() => {
    const best = tariffs.find((t) => t.is_best);
    return (best ?? tariffs[0])?.id ?? "";
  }, [tariffs]);

  const [selectedId, setSelectedId] = useState<string>(defaultTariffId);
  const [secondsLeft, setSecondsLeft] = useState<number>(120);

  const expired = secondsLeft <= 0;

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [secondsLeft]);

  const selected = useMemo(
    () => tariffs.find((t) => t.id === selectedId) ?? tariffs[0],
    [tariffs, selectedId]
  );

  return (
    <main className="min-h-screen min-w-0 overflow-x-hidden bg-figma-page">
      <TimerBar secondsLeft={secondsLeft} />

      <section className="mx-auto min-w-0 max-w-[1100px] px-3 pt-[4.5rem] pb-6 xs:px-4 sm-mobile:px-5 md:px-6 md:pt-24 lg:py-10 lg:pt-28">
        {/* Один тёмный скруглённый блок как в Figma */}
        <div className="min-w-0 overflow-hidden rounded-3xl bg-figma-card shadow-xl">
          <h1 className="pt-8 text-center text-xl font-semibold text-white sm-mobile:text-2xl md:pt-10">
            Выбери подходящий для себя тариф
          </h1>

          <div className="mt-6 grid grid-cols-1 gap-4 px-3 pb-6 xs:px-4 sm-mobile:px-5 md:mt-8 md:grid-cols-[1fr_1fr] md:gap-6 md:px-8 lg:grid-cols-[380px_1fr] lg:pb-10">
            {/* Слева: картинка/модель — 1 колонка на 320/375 */}
            <div className="min-w-0 flex min-h-[200px] items-center justify-center rounded-2xl bg-neutral-800/80 text-neutral-400 xs:min-h-[220px] sm-mobile:min-h-[240px] lg:min-h-[320px]">
              <span className="text-sm">Изображение</span>
            </div>

            {/* Справа: тарифы — 1 колонка на 320/375, 2 колонки с md */}
            <div className="min-w-0 space-y-4 md:space-y-0">
              <div
                role="radiogroup"
                aria-label="Выбор тарифа"
                className="grid grid-cols-1 gap-3 xs:gap-4 md:grid-cols-2"
              >
                {tariffs.map((t, i) => (
                  <TariffCard
                    key={`${t.id}-${i}`}
                    tariff={t}
                    selected={t.id === selectedId}
                    expired={expired}
                    onSelect={() => setSelectedId(t.id)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Список преимуществ как в Figma */}
          <ul className="border-t border-neutral-700/50 px-3 py-4 xs:px-4 sm-mobile:px-5 md:px-8">
            {FEATURES.map((text, i) => (
              <li key={i} className="flex min-w-0 items-start gap-2 text-sm text-neutral-300 md:text-base">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-sm bg-amber-400/80" />
                <span className="min-w-0 break-words">{i + 1}. {text}</span>
              </li>
            ))}
          </ul>

          <div className="min-w-0 px-3 pb-6 xs:px-4 sm-mobile:px-5 md:px-8 lg:pb-10">
            <BuySection selected={selected} expired={expired} />
          </div>
        </div>
      </section>
    </main>
  );
}
