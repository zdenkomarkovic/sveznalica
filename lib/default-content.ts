// Statični tekstovi sajta. Usluge, cene i akcije se uređuju isključivo u Sanity Studiju.

export const CONTACT_EMAIL = "izradaradova.zafakultet@gmail.com";
export const INSTAGRAM_HANDLE = "izrada_radova_sveznalica";
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61586954851608";

export interface ServiceItem {
  name: string;
  price?: string;
  note?: string;
}
export interface ServiceCategory {
  id: string;
  title: string;
  slug: string;
  mark?: string;
  description: string;
  services: ServiceItem[];
}
export interface Promotion {
  id: string;
  title: string;
  badge?: string;
  description?: string;
  validUntil?: string;
  image?: string;
  showInBanner?: boolean;
}
export interface Testimonial {
  id: string;
  text: string;
  name: string;
  role?: string;
  rating: number;
}
export interface Faq {
  id: string;
  question: string;
  answer: string;
}
export interface GalleryItem {
  src: string;
  alt: string;
  link?: string;
}
export interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  aboutParagraphs: string[];
  aboutImage?: string;
  processSteps: { title: string; text: string }[];
  email: string;
  instagram: string;
  responseTime: string;
  gallery: GalleryItem[];
}

export const defaultContent: SiteContent = {
  heroTitle: "Sveznalica – vaša podrška na svakom koraku studiranja",
  heroSubtitle:
    "Sveznalica pruža akademsku i obrazovnu podršku studentima i učenicima – od seminarskih radova i metodičkih priprema do prezentacija i CV-ja. Sve online, jednostavno i pouzdano.",
  aboutParagraphs: [
    "Sveznalica je tim posvećen pružanju obrazovne, akademske i stručne podrške učenicima i studentima. Naš cilj je da Vam olakšamo obrazovne obaveze kroz kvalitetnu uslugu, individualan pristup i rešenja prilagođena Vašim potrebama.",
    "U našoj ponudi nalaze se izrada seminarskih, diplomskih i master radova, metodičkih priprema za vaspitače, PowerPoint prezentacija, anketa, istraživačkih zadataka, kao i izrada CV-jeva i motivacionih pisama.",
    "Svesni smo da svaki zadatak ima svoje specifičnosti. Zbog toga pažljivo pristupamo svakom zahtevu, uvažavajući dostavljena uputstva, kriterijume, rokove i individualne želje klijenata. Posebnu pažnju posvećujemo kvalitetu sadržaja, jasnoći, strukturi i urednosti svakog dokumenta.",
  ],

  processSteps: [
    { title: "Prvi kontakt", text: "Obratite nam se putem kontakt formulara, e-maila ili Instagram profila. Ukratko opišite uslugu koja Vam je potrebna, svoje zahteve i željeni rok." },
    { title: "Analiza zahteva i ponuda", text: "Razmatramo Vaš upit, upoznajemo se sa detaljima i, ukoliko je potrebno, tražimo dodatne informacije. Nakon toga dobijate informacije o ceni, roku i uslovima saradnje." },
    { title: "Dogovor i dostavljanje materijala", text: "Nakon usaglašavanja svih detalja, dostavljate nam potrebna uputstva, smernice, literaturu i prateću dokumentaciju." },
    { title: "Realizacija usluge", text: "Pristupamo realizaciji dogovorene usluge, vodeći računa o dostavljenim smernicama, kvalitetu sadržaja i svim prethodno definisanim zahtevima." },
    { title: "Završetak i isporuka", text: "Završni dokument dostavljamo elektronskim putem, u dogovorenom roku i formatu. U skladu sa dogovorom, moguće su dodatne korekcije i usklađivanja." },
  ],

  email: CONTACT_EMAIL,
  instagram: INSTAGRAM_HANDLE,
  responseTime: "Na upite odgovaramo u najkraćem mogućem roku.",
  gallery: [
    { src: "/pomoc.jpg", alt: "Trebate pomoć oko nekog rada? Tu smo za vas!" },
    { src: "/uspeh.jpg", alt: "Zajedno do uspeha – Sveznalica" },
    { src: "/kvalitet.jpg", alt: "Kvalitet koji se prepoznaje na prvoj strani" },
  ],
};
