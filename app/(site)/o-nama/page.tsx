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
      <PageHero eyebrow="O nama" title="Ko smo mi" text="Tim koji vam je podrška u svakoj studentskoj obavezi: profesionalno, pouzdano i prilagođeno vama." />
      <section className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-16 md:grid-cols-[1fr_320px]">
        <div className="space-y-5 text-base leading-relaxed text-ink/80">
          {site.aboutParagraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <Image src={site.aboutImage ?? "/kvalitet.jpg"} alt="Sveznalica – vaš pouzdan partner u studentskim obavezama" width={640} height={840} className="rounded-2xl border border-gold-300 shadow-xl" />
      </section>
      <section className="bg-blush-100/70 py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">Naš način rada</p>
            <h2 className="text-4xl md:text-5xl">Na čemu gradimo saradnju</h2>
            <div className="gold-line mx-auto mt-5 w-40" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Individualni pristup", "Svaki zadatak razmatramo posebno i prilagođavamo ga vašim zahtevima, smeru i roku."],
              ["Posvećenost", "Radu prilazimo savesno i ostajemo na raspolaganju za dopune i korekcije do konačne isporuke."],
              ["Kvalitet", "Pažnja na sadržaj, jezik, strukturu i formatiranje, kako bi svaki dokument ostavio dobar utisak."],
              ["Poverenje i jasnoća", "Unapred dogovaramo cenu i rok, a vaše podatke i materijale čuvamo u skladu sa politikom privatnosti."],
            ].map(([t, d]) => (
              <div key={t} className="card p-6 text-center">
                <div className="mx-auto mb-3 h-px w-10 bg-gold-400" />
                <h3 className="text-2xl">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{d}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-ink/70">
            Naš cilj je da vam uštedimo vreme i nervozu, a da vi zadržite kontrolu nad onim što vam je važno. Pogledajte{" "}
            <Link href="/kako-funkcionise-saradnja" className="text-rose-800 underline decoration-gold-400 underline-offset-4">kako izgleda saradnja</Link>{" "}
            ili nam odmah pošaljite upit.
          </p>
        </div>
      </section>
      <div className="py-14 text-center">
        <Link href="/kontakt#upit" className="btn-gold">Pošaljite upit</Link>
      </div>
    </main>
  );
}
