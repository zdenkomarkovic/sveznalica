import Image from "next/image";
import Link from "next/link";
import type { Promotion } from "@/lib/default-content";

export function PromoCards({ promos }: { promos: Promotion[] }) {
  if (!promos.length) return null;
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {promos.map((p) => (
        <article key={p.id} className="card relative overflow-hidden border-gold-300 bg-gradient-to-br from-white to-champagne/60 p-6">
          <div className="flex items-start gap-4">
            {p.image && <Image src={p.image} alt={p.title} width={96} height={96} className="h-24 w-24 shrink-0 rounded-xl object-cover" />}
            <div>
              {p.badge && <span className="mb-2 inline-block rounded-full bg-rose-800 px-3 py-0.5 text-xs font-semibold text-white">{p.badge}</span>}
              <h3 className="text-2xl font-semibold">{p.title}</h3>
              {p.description && <p className="mt-2 text-sm leading-relaxed text-ink/75">{p.description}</p>}
              {p.validUntil && (
                <p className="mt-3 text-xs text-gold-600">Važi do {new Date(p.validUntil).toLocaleDateString("sr-Latn-RS")}</p>
              )}
              <Link href="/kontakt#upit" className="mt-4 inline-block text-sm font-medium text-rose-800 underline decoration-gold-400 underline-offset-4">
                Iskoristi ponudu →
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
