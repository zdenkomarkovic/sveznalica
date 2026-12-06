import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PromoCards } from "@/components/PromoCards";
import { getCategories, getPromotions } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/constants";

export const revalidate = 60;
export const metadata = buildMetadata({
  title: "Cenovnik",
  description: "Cene usluga Sveznalice ili individualna ponuda prema vašim potrebama.",
  url: `${SITE_URL}/cenovnik`,
});

export default async function PricingPage() {
  const [categories, promos] = await Promise.all([getCategories(), getPromotions()]);
  return (
    <main>
      <PageHero eyebrow="Cenovnik" title="Cene i individualne ponude" text="Cena zavisi od obima, složenosti i roka izrade. Pošaljite upit i dobijate jasnu ponudu bez obaveze." />
      <div className="mx-auto max-w-4xl space-y-10 px-5 py-14">
        {promos.length > 0 && (
          <section id="akcije" className="scroll-mt-28">
            <h2 className="mb-5 text-center text-4xl">Akcije i promotivne ponude</h2>
            <PromoCards promos={promos} />
          </section>
        )}
        {categories.map((c) => (
          <section key={c.id} className="card overflow-hidden">
            <h2 className="bg-champagne/60 px-6 py-4 text-2xl font-semibold">{c.title}</h2>
            <ul className="divide-y divide-blush-100">
              {c.services.map((s) => (
                <li key={s.name} className="flex flex-col gap-1 px-6 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                  <span>
                    {s.name}
                    {s.note && <span className="block text-xs text-ink/55">{s.note}</span>}
                  </span>
                  <span className={`shrink-0 font-semibold ${s.price ? "text-rose-800" : "text-gold-600 font-medium"}`}>
                    {s.price || "Individualna ponuda"}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <div className="text-center">
          <Link href="/kontakt#upit" className="btn-gold">Zatražite ponudu</Link>
        </div>
      </div>
    </main>
  );
}
