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
      <PageHero eyebrow="Saradnja" title="Kako funkcioniše saradnja" text="Od prvog kontakta do završetka usluge – korak po korak, potpuno online." />
      <ol className="mx-auto max-w-3xl space-y-6 px-5 py-14">
        {site.processSteps.map((s, i) => (
          <li key={i} className="card flex gap-5 p-6">
            <span className="gold-text font-display text-5xl font-semibold leading-none">{i + 1}</span>
            <div>
              <h2 className="text-2xl font-semibold">{s.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-ink/75">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="pb-6 text-center">
        <Link href="/kontakt#upit" className="btn-gold">Započnite saradnju</Link>
      </div>
    </main>
  );
}
