import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/constants";

export const revalidate = 60;
export const metadata = buildMetadata({
  title: "O nama",
  description: "Upoznajte brend Sveznalica – online akademska i obrazovna podrška studentima i učenicima.",
  url: `${SITE_URL}/o-nama`,
});

export default async function AboutPage() {
  const site = await getSiteContent();
  return (
    <main>
      <PageHero eyebrow="O nama" title="Upoznajte Sveznalicu" text="Znanje, posvećenost i podrška na jednom mestu." />
      <section className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-16 md:grid-cols-[1fr_320px]">
        <div data-reveal className="space-y-5 text-base leading-relaxed text-ink/80">
          {site.aboutParagraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <Image src={site.aboutImage ?? "/kvalitet.jpg"} alt="Sveznalica – vaš pouzdan partner u studentskim obavezama" width={640} height={840} data-reveal className="rounded-2xl border border-gold-300 shadow-xl" />
      </section>
      <section className="bg-blush-100/70 py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-10 text-center">
            <h2 className="text-4xl md:text-5xl">Naše vrednosti</h2>
            <div className="gold-line mx-auto mt-5 w-40" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Individualan pristup", "Svaki zahtev obrađujemo u skladu sa konkretnim potrebama."],
              ["Pouzdanost", "Poštujemo dogovorene rokove i preuzete obaveze."],
              ["Posvećenost kvalitetu", "Vodimo računa o sadržaju, formi i detaljima."],
              ["Dostupnost", "Komunikaciju i saradnju prilagođavamo Vašem vremenu."],
            ].map(([t, d], i) => (
              <div key={t} data-reveal style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties} className="card p-6 text-center">
                <div className="mx-auto mb-3 h-px w-10 bg-gold-400" />
                <h3 className="text-2xl">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{d}</p>
              </div>
            ))}
          </div>
          <div data-reveal className="mx-auto mt-12 max-w-2xl text-center">
            <h3 className="text-3xl">Kako funkcioniše saradnja?</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Saradnja sa nama odvija se u potpunosti online. Nakon što nam pošaljete svoj zahtev i potrebna uputstva, dogovaramo sve detalje, rok i cenu. Materijale dostavljamo elektronskim putem, bez obzira na to gde se nalazite.
            </p>
            <p className="mt-6 font-display text-xl italic text-rose-800">Sveznalica – jer svaka obrazovna obaveza zaslužuje pažljiv i profesionalan pristup.</p>
          </div>
        </div>
      </section>
      <div className="py-14 text-center">
        <Link href="/kontakt#upit" className="btn-gold">Pošaljite upit</Link>
      </div>
    </main>
  );
}
