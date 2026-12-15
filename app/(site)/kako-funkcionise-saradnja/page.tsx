import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/constants";

export const revalidate = 60;
export const metadata = buildMetadata({
  title: "Kako funkcioniše saradnja",
  description: "Od prvog kontakta do isporuke gotovog dokumenta – sve online, jednostavno i pregledno.",
  url: `${SITE_URL}/kako-funkcionise-saradnja`,
});

export default async function ProcessPage() {
  const site = await getSiteContent();
  return (
    <main>
      <PageHero eyebrow="Saradnja" title="Jednostavno do željene usluge" text="Celokupan proces saradnje odvija se online, uz jasnu komunikaciju, unapred definisane uslove i podršku u svakom koraku." />
      <ol className="mx-auto max-w-3xl space-y-6 px-5 py-14">
        {site.processSteps.map((s, i) => (
          <li key={i} data-reveal className="card flex gap-5 p-6">
            <span className="gold-text font-display text-5xl font-semibold leading-none">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h2 className="text-2xl font-semibold">{s.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-ink/75">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mx-auto max-w-2xl px-5 pb-8 text-center font-display text-xl italic text-rose-800">Sveznalica – jednostavna online saradnja, jasni dogovori i podrška prilagođena Vašim potrebama.</p>
      <div className="pb-6 text-center">
        <Link href="/kontakt#upit" className="btn-gold">Započnite saradnju</Link>
      </div>
    </main>
  );
}
