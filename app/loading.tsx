import TariffSkeleton from "@/components/TariffSkeleton";

export default function Loading() {
  return (
    <main className="min-h-screen min-w-0 overflow-x-hidden bg-[#EBEBEB]">
      {/* Скелетон шапки с таймером */}
      <div className="fixed left-0 right-0 top-0 z-50 bg-emerald-700 px-4 py-3">
        <div className="h-4 w-48 animate-pulse rounded bg-emerald-600" />
        <div className="mt-1 h-6 w-24 animate-pulse rounded bg-emerald-600" />
      </div>

      <section className="mx-auto min-w-0 max-w-[1100px] px-3 pt-[4.5rem] pb-6 xs:px-4 sm-mobile:px-5 md:px-6 md:pt-24 lg:py-10 lg:pt-28">
        <div className="min-w-0 overflow-hidden rounded-3xl bg-figma-card shadow-xl">
          <div className="pt-8 md:pt-10">
            <div className="mx-auto h-7 w-72 animate-pulse rounded bg-neutral-700 md:h-8" />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 px-3 pb-6 xs:px-4 sm-mobile:px-5 md:mt-8 md:grid-cols-[1fr_1fr] md:gap-6 md:px-8 lg:grid-cols-[380px_1fr] lg:pb-10">
            <div className="min-h-[200px] animate-pulse rounded-2xl bg-neutral-800/80 xs:min-h-[220px] sm-mobile:min-h-[240px] lg:min-h-[320px]" />
            <div className="grid grid-cols-1 gap-3 xs:gap-4 md:grid-cols-2">
              {[1, 2, 3, 4].map((i) => (
                <TariffSkeleton key={i} />
              ))}
            </div>
          </div>

          <ul className="border-t border-neutral-700/50 px-3 py-4 xs:px-4 sm-mobile:px-5 md:px-8">
            {[1, 2, 3].map((i) => (
              <li key={i} className="flex items-start gap-2 py-1">
                <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-sm bg-neutral-700" />
                <div className="h-4 w-64 animate-pulse rounded bg-neutral-700 md:w-80" />
              </li>
            ))}
          </ul>

          <div className="px-3 pb-6 xs:px-4 sm-mobile:px-5 md:px-8 lg:pb-10">
            <div className="rounded-2xl bg-neutral-800/60 p-4 md:p-5">
              <div className="h-4 w-56 animate-pulse rounded bg-neutral-700" />
              <div className="mt-4 h-12 w-full animate-pulse rounded-xl bg-neutral-700" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
