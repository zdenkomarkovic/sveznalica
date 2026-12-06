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
  heroTitle: "Vaša podrška na svakom koraku studiranja",
  heroSubtitle:
    "Sveznalica pruža akademsku i obrazovnu podršku studentima i učenicima – od seminarskih radova i metodičkih priprema do prezentacija i CV-ja. Sve online, jednostavno i pouzdano.",
  aboutParagraphs: [
    "Sveznalica je brend koji pruža različite usluge iz oblasti obrazovanja, akademskog rada i studentskih obaveza. Cilj nam je da korisnicima omogućimo jednostavniju organizaciju i realizaciju njihovih fakultetskih i drugih obrazovnih zadataka.",
    "Iza brenda stoji diplomirana vaspitačica sa iskustvom u radu sa decom i u akademskom okruženju, pa dobro razumemo šta zahtevaju profesori i sa kojim se izazovima susreću studenti.",
    "Poslovanje se odvija isključivo online. Komunikacija, dogovaranje usluga, prijem materijala i dostavljanje gotovih dokumenata obavljaju se elektronskim putem – bez čekanja i bez odlaska bilo gde.",
  ],
  processSteps: [
    { title: "Pošaljite upit", text: "Popunite kontakt formular ili nam pišite na e-mail ili Instagram. Opišite šta vam treba i do kada." },
    { title: "Dobijate ponudu", text: "Pregledamo zahtev, po potrebi postavimo dodatna pitanja i šaljemo vam jasnu ponudu sa cenom i rokom." },
    { title: "Dogovor i materijali", text: "Nakon potvrde dogovora šaljete zahteve profesora, literaturu i sve što je potrebno za rad." },
    { title: "Izrada", text: "Rad izrađujemo pažljivo i u skladu sa vašim uputstvima, uz mogućnost dopuna tokom izrade." },
    { title: "Isporuka", text: "Gotov dokument dobijate elektronskim putem u dogovorenom roku, uz mogućnost korekcija." },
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
