import { PageHero } from "@/components/PageHero";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/constants";

export const metadata = buildMetadata({
  title: "Uslovi korišćenja",
  description: "Uslovi korišćenja sajta i usluga Sveznalice.",
  url: `${SITE_URL}/uslovi-koriscenja`,
});

export default async function TermsPage() {
  const site = await getSiteContent();
  return (
    <main>
      <PageHero title="Uslovi korišćenja" text="Poslednje ažuriranje: decembar 2026." />
      <article className="prose-legal mx-auto max-w-3xl px-5 py-12 text-sm text-ink/80">
        <h2>1. Opšte odredbe</h2>
        <p>Korišćenjem ovog sajta i slanjem upita prihvatate ove uslove. Sveznalica posluje isključivo online; ne postoji fizička poslovnica niti prostor za prijem klijenata.</p>
        <h2>2. Opis usluga</h2>
        <p>Usluge obuhvataju akademsku i obrazovnu podršku opisanu na stranici „Usluge“. Gotovi materijali služe kao pomoć, primer i polazna osnova u radu korisnika.</p>
        <h2>3. Dogovor i cene</h2>
        <p>Slanje upita ne predstavlja obavezu naručivanja. Cena i rok izrade dogovaraju se pojedinačno i važe tek nakon obostrane potvrde putem e-maila ili Instagram poruke. Cene objavljene na sajtu su informativne i mogu se menjati.</p>
        <h2>4. Obaveze korisnika</h2>
        <ul>
          <li>da pruži tačne i potpune zahteve, uputstva profesora i potrebne materijale;</li>
          <li>da poštuje dogovorene rokove i način plaćanja;</li>
          <li>da materijal koristi odgovorno i u skladu sa pravilima svoje obrazovne ustanove.</li>
        </ul>
        <h2>5. Intelektualna svojina</h2>
        <p>Sadržaj sajta (tekstovi, logotip, fotografije, dizajn) zaštićen je i ne sme se kopirati bez dozvole. Prava na naručeni materijal prelaze na korisnika nakon izmirenja dogovorene cene.</p>
        <h2>6. Ograničenje odgovornosti</h2>
        <p>Ulažemo najveći trud u kvalitet materijala, ali ne garantujemo ocenu ni ishod ispita, jer oni zavise od faktora van naše kontrole.</p>
        <h2>7. Zaštita podataka</h2>
        <p>Obrada ličnih podataka opisana je u <a href="/politika-privatnosti" className="underline">Politici privatnosti</a>.</p>
        <h2>8. Kontakt</h2>
        <p>Za sva pitanja: {site.email}.</p>
      </article>
    </main>
  );
}
