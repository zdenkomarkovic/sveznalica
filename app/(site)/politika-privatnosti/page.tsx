import { PageHero } from "@/components/PageHero";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/constants";

export const metadata = buildMetadata({
  title: "Politika privatnosti",
  description: "Kako Sveznalica prikuplja, koristi i štiti vaše lične podatke.",
  url: `${SITE_URL}/politika-privatnosti`,
});

export default async function PrivacyPage() {
  const site = await getSiteContent();
  return (
    <main>
      <PageHero title="Politika privatnosti" text="Poslednje ažuriranje: decembar 2026." />
      <article className="prose-legal mx-auto max-w-3xl px-5 py-12 text-sm text-ink/80">
        <h2>1. Ko smo</h2>
        <p>Sveznalica je online brend koji pruža akademsku i obrazovnu podršku. Poslujemo isključivo elektronskim putem. Kontakt: {site.email}.</p>
        <h2>2. Koje podatke prikupljamo</h2>
        <ul>
          <li>ime i prezime, e-mail adresu, vrstu usluge, opis zahteva i rok – koje unosite u kontakt formular;</li>
          <li>dokumente i fotografije koje dobrovoljno priložite uz upit;</li>
          <li>podatke iz prepiske e-mailom ili preko Instagrama.</li>
        </ul>
        <h2>3. Svrha obrade</h2>
        <p>Podatke koristimo isključivo da bismo odgovorili na vaš upit, dogovorili uslugu, izradili i isporučili traženi materijal. Podatke ne prodajemo niti ustupamo trećim licima u marketinške svrhe.</p>
        <h2>4. Čuvanje podataka</h2>
        <p>Podatke čuvamo onoliko koliko je potrebno za realizaciju dogovora, odnosno dok ne zatražite brisanje. Priloženi materijali brišu se nakon završetka saradnje, osim ako zakon ne nalaže drugačije.</p>
        <h2>5. Servisi trećih strana</h2>
        <p>Poruke iz formulara šalju se putem servisa za slanje e-pošte (Mailjet). Sajt je hostovan kod provajdera hostinga, a sadržaj se upravlja putem sistema Sanity. Ovi provajderi obrađuju podatke u naše ime i u skladu sa svojim politikama.</p>
        <h2>6. Kolačići</h2>
        <p>Sajt koristi samo neophodne tehničke kolačiće. Ako u budućnosti uvedemo analitiku ili marketinške alate, ova politika biće ažurirana.</p>
        <h2>7. Vaša prava</h2>
        <p>U skladu sa Zakonom o zaštiti podataka o ličnosti imate pravo na pristup, ispravku, brisanje i ograničenje obrade svojih podataka, kao i pravo na prigovor. Zahtev pošaljite na {site.email}.</p>
        <h2>8. Izmene politike</h2>
        <p>Zadržavamo pravo izmene ove politike. Važeća verzija je uvek objavljena na ovoj stranici.</p>
      </article>
    </main>
  );
}
