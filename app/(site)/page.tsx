import Image from "next/image";
import Link from "next/link";
import { TypeWriter } from "@/components/TypeWriter";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { PromoCards } from "@/components/PromoCards";
import { JsonLd } from "@/components/seo/JsonLd";
import { getCategories, getPromotions, getSiteContent, getTestimonials, getFaqs } from "@/lib/content";

export const revalidate = 60;

export default async function HomePage() {
  const [site, categories, promos, testimonials, faqs] = await Promise.all([getSiteContent(), getCategories(), getPromotions(), getTestimonials(), getFaqs()]);

  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blush-100 via-blush-50 to-champagne/50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-24">
          <div className="anim-in">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">Predispitne obaveze, prezentacije i još mnogo toga</p>
            <h1 className="text-5xl font-semibold leading-[1.05] md:text-7xl"><TypeWriter text={site.heroTitle} /></h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/75">{site.heroSubtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/kontakt#upit" className="btn-gold">Pošaljite upit</Link>
              <Link href="/#usluge" className="btn-outline">Pogledaj usluge</Link>
            </div>
          </div>
          <div className="anim-in d2 relative mx-auto w-full max-w-md"><div className="anim-float">
            <Image
              src="/brand-cover.jpg"
              alt="Sveznalica – predispitne obaveze, prezentacije i još mnogo toga"
              width={1104}
              height={1456}
              priority
              className="relative w-full"
              style={{
                WebkitMaskImage: "radial-gradient(ellipse 68% 66% at 50% 50%, #000 40%, transparent 100%)",
                maskImage: "radial-gradient(ellipse 68% 66% at 50% 50%, #000 40%, transparent 100%)",
              }}
            />
          </div></div>
        </div>
      </section>

      {/* PROMOCIJE */}
      {promos.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pt-16">
          <h2 className="mb-6 text-center text-4xl">Aktuelne ponude</h2>
          <PromoCards promos={promos} />
        </section>
      )}

      {/* USLUGE */}
      <section id="usluge" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-20">
        <div data-reveal className="mb-10 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">Šta nudimo</p>
          <h2 className="text-4xl md:text-5xl">Naše usluge</h2>
          <div className="gold-line mx-auto mt-5 w-40" />
        </div>
        {/* Mobilni prikaz: kompaktna harmonika */}
        <div className="space-y-3 md:hidden">
          {categories.length === 0 && <p className="text-center text-ink/60">Usluge će uskoro biti objavljene.</p>}
          {categories.map((c, i) => (
            <details key={c.id} data-reveal className="group card overflow-hidden">
              <summary className="flex cursor-pointer list-none items-center gap-4 p-4 [&::-webkit-details-marker]:hidden">
                <span className="gold-text font-display text-4xl font-semibold leading-none">{c.mark ?? String.fromCharCode(65 + i)}</span>
                <span className="flex-1 font-display text-xl font-semibold leading-tight">{c.title}</span>
                <svg className="h-5 w-5 shrink-0 text-gold-600 transition-transform group-open:rotate-180" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </summary>
              <div className="border-t border-gold-300/40 px-4 pb-4 pt-3">
                {c.description && <p className="mb-3 text-sm leading-relaxed text-ink/70">{c.description}</p>}
                <ul className="space-y-2">
                  {c.services.map((s) => (
                    <li key={s.name} className="flex gap-3 text-sm leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                      <span>{s.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>

        {/* Desktop prikaz */}
        <nav aria-label="Kategorije" className="mb-8 hidden flex-wrap justify-center gap-2 md:flex">
          {categories.map((c) => (
            <a key={c.id} href={`#${c.slug}`} className="rounded-full border border-gold-300 bg-white px-4 py-1.5 text-sm text-rose-800 hover:bg-champagne">{c.title}</a>
          ))}
        </nav>
        <div className="hidden space-y-8 md:block">
          {categories.length === 0 && <p className="text-center text-ink/60">Usluge će uskoro biti objavljene.</p>}
          {categories.map((c, i) => (
            <section key={c.id} id={c.slug} data-reveal className="card scroll-mt-28 p-6 md:p-8">
              <div className="flex items-start gap-5">
                <span className="gold-text font-display text-6xl font-semibold leading-none">{c.mark ?? String.fromCharCode(65 + i)}</span>
                <div>
                  <h3 className="text-3xl font-semibold md:text-4xl">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{c.description}</p>
                </div>
              </div>
              <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {c.services.map((s) => (
                  <li key={s.name} className="flex gap-3 text-sm leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                    <span>{s.name}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      {/* ZASTO MI */}
      <section className="bg-blush-100/70 py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-3">
          {[
            ["Potpuno online", "Dogovor, prijem materijala i isporuka – sve elektronskim putem, bez odlaska bilo gde."],
            ["Po vašim zahtevima", "Radimo prema uputstvima profesora i smernicama vašeg fakulteta."],
            ["Jasan dogovor", "Pre početka rada dobijate ponudu sa jasnom cenom i rokom."],
          ].map(([t, d], i) => (
            <div key={t} data-reveal style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties} className="text-center">
              <div className="mx-auto mb-3 h-px w-12 bg-gold-400" />
              <h3 className="text-2xl">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* UTISCI */}
      {testimonials.length > 0 && (
        <section id="utisci" className="mx-auto max-w-6xl px-5 pt-4 pb-16">
          <div data-reveal className="mb-10 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">Utisci</p>
            <h2 className="text-4xl md:text-5xl">Šta kažu naši klijenti</h2>
            <div className="gold-line mx-auto mt-5 w-40" />
          </div>
          <TestimonialCarousel>
            {testimonials.map((x) => (
              <figure key={x.id} className="card flex w-[var(--w)] shrink-0 snap-center flex-col p-6 md:p-8">
                <div className="text-gold-500" aria-label={`Ocena ${x.rating} od 5`}>
                  {"★".repeat(x.rating)}<span className="text-blush-300">{"★".repeat(5 - x.rating)}</span>
                </div>
                <blockquote className="mt-3 flex-1 font-display text-xl italic leading-relaxed text-ink/85">„{x.text}“</blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-semibold text-rose-800">{x.name}</span>
                  {x.role && <span className="block text-xs text-ink/60">{x.role}</span>}
                </figcaption>
              </figure>
            ))}
          </TestimonialCarousel>
        </section>
      )}

      {/* FAQ */}
      {faqs.length > 0 && (
        <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-5 pb-20">
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            }}
          />
          <div data-reveal className="mb-10 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">FAQ</p>
            <h2 className="text-4xl md:text-5xl">Česta pitanja</h2>
            <div className="gold-line mx-auto mt-5 w-40" />
          </div>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.id} className="card group px-6 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-semibold text-rose-800 [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <span className="text-2xl text-gold-500 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink/75">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-5 pb-8">
        <div className="rounded-[2rem] bg-gradient-to-br from-rose-800 to-rose-900 p-10 text-center text-white md:p-14">
          <h2 className="!text-white text-4xl md:text-5xl">Potrebna Vam je pomoć oko nekog rada?</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">Tu smo za vas! Pošaljite upit i javićemo vam se sa ponudom.</p>
          <Link href="/kontakt#upit" className="mt-8 inline-flex rounded-full bg-gradient-to-r from-gold-300 to-gold-400 px-8 py-3 font-medium text-rose-900 transition hover:scale-105">Pišite nam</Link>
        </div>
      </section>
    </main>
  );
}
