import { getTariffs } from "@/lib/tariffs";
import OfferPage from "@/components/OfferPage";

export default async function Page() {
  try {
    const tariffs = await getTariffs();
    return <OfferPage tariffs={tariffs} />;
  } catch {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#EBEBEB]">
        <div className="rounded-xl bg-neutral-900 p-6 text-neutral-100">
          Не удалось загрузить тарифы. Попробуйте обновить страницу.
        </div>
      </main>
    );
  }
}
