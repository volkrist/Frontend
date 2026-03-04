export type Tariff = {
  id: string;
  period: string;
  price: number;
  full_price: number;
  is_best: boolean;
  text: string;
};

export async function getTariffs(): Promise<Tariff[]> {
  const res = await fetch("https://t-core.fit-hub.pro/Test/GetTariffs", {
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Tariffs fetch failed: ${res.status}`);
  return res.json();
}
