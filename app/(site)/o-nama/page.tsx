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
      <PageHero eyebrow="O nama" title="Upoznajte Sveznalicu" text="Brend nastao iz želje da studiranje bude lakše, organizovanije i manje stresno." />
      <section className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-16 md:grid-cols-[1fr_320px]">
        <div className="space-y-5 text-base leading-relaxed text-ink/80">
          {site.aboutParagraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <Image src={site.aboutImage ?? "/kvalitet.jpg"} alt="Sveznalica – vaš pouzdan partner u studentskim obavezama" width={640} height={840} className="rounded-2xl border border-gold-300 shadow-xl" />
      </section>
      <section className="bg-blush-100/70 py-14">
        <div className="mx-auto grid max-w-5xl gap-8 px-5 md:grid-cols-3">
          {[
            ["Naš cilj", "Da vam omogućimo jednostavniju organizaciju i realizaciju fakultetskih i drugih obrazovnih zadataka."],
            ["Način rada", "Isključivo online – komunikacija, materijali i isporuka idu elektronskim putem."],
            ["Naše vrednosti", "Profesionalnost, poverenje i kvalitet u svemu što radimo, uz poštovanje vaše privatnosti."],
          ].map(([t, d]) => (
            <div key={t} className="card p-6 text-center">
              <h3 className="text-2xl">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="py-14 text-center">
        <Link href="/kontakt#upit" className="btn-gold">Pošaljite upit</Link>
      </div>
    </main>
  );
}
