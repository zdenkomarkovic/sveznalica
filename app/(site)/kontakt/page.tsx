import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { FACEBOOK_URL } from "@/lib/default-content";
import { getCategories, getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/constants";

export const revalidate = 60;
export const metadata = buildMetadata({
  title: "Kontakt",
  description: "Pošaljite upit putem formulara, e-maila ili Instagrama. Poslujemo isključivo online.",
  url: `${SITE_URL}/kontakt`,
});

export default async function ContactPage() {
  const [site, categories] = await Promise.all([getSiteContent(), getCategories()]);
  return (
    <main>
      <PageHero eyebrow="Kontakt" title="Pišite nam" text={site.responseTime} />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[1fr_340px]">
        <div id="upit" className="scroll-mt-28">
          <ContactForm services={categories.map((c) => c.title)} email={site.email} />
        </div>
        <aside className="space-y-5">
          <div className="card p-6">
            <h2 className="text-2xl">E-mail</h2>
            <a href={`mailto:${site.email}`} className="mt-2 block break-all text-sm text-rose-800 underline decoration-gold-400 underline-offset-4">{site.email}</a>
          </div>
          <div className="card p-6">
            <h2 className="text-2xl">Instagram</h2>
            <a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noopener noreferrer" className="mt-2 block text-sm text-rose-800 underline decoration-gold-400 underline-offset-4">@{site.instagram}</a>
          </div>
          <div className="card p-6">
            <h2 className="text-2xl">Facebook</h2>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="mt-2 block text-sm text-rose-800 underline decoration-gold-400 underline-offset-4">Sveznalica na Facebooku</a>
          </div>
          <div className="card bg-champagne/50 p-6 text-sm leading-relaxed text-ink/75">
            Poslujemo <b>isključivo online</b>. Nemamo poslovnicu ni prostor za prijem klijenata – sve se dogovara i isporučuje elektronskim putem.
          </div>
        </aside>
      </div>
    </main>
  );
}
