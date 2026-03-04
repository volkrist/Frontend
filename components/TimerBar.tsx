"use client";

function fmt(sec: number) {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

export default function TimerBar({ secondsLeft }: { secondsLeft: number }) {
  const danger = secondsLeft > 0 && secondsLeft <= 30;

  return (
    <div className="fixed left-0 right-0 top-0 z-50 min-w-0 bg-emerald-700 px-3 py-3 text-center shadow-md xs:px-4">
      <div className="min-w-0 break-words text-sm text-emerald-50">Успейте открыть пробную неделю</div>

      <div
        className={[
          "mt-1 text-xl font-bold tabular-nums",
          danger ? "text-red-500 animate-pulse" : "text-emerald-50",
        ].join(" ")}
      >
        — {fmt(secondsLeft)} —
      </div>
    </div>
  );
}
