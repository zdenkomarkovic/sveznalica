import Link from "next/link";
import { getPromotions } from "@/lib/content";

export async function PromoBanner() {
  const promos = await getPromotions();
  const p = promos.find((x) => x.showInBanner);
  if (!p) return null;
  return (
    <div className="bg-gradient-to-r from-rose-800 via-rose-700 to-rose-800 px-4 py-2 text-center text-sm text-white">
      <span className="mr-2 rounded-full bg-gold-400 px-2 py-0.5 text-xs font-semibold text-rose-900">{p.badge || "Akcija"}</span>
      {p.title}
      <Link href="/cenovnik#akcije" className="ml-3 underline decoration-gold-300 underline-offset-4">Saznaj više</Link>
    </div>
  );
}
