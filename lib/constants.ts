// Globalne konstante sajta
// Ove vrednosti se koriste za SEO, metadata, itd.

// Kanonski domen sajta: https + www, bez završne kose crte.
// Vrednost se čita iz NEXT_PUBLIC_SITE_URL (mora biti postavljena i u Cloudflare build varijablama).
const PRODUCTION_URL = "https://www.sveznalica-tim.rs";
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || PRODUCTION_URL;
export const SITE_URL = (
  /localhost|127\.0\.0\.1/.test(rawSiteUrl)
    ? rawSiteUrl
    : rawSiteUrl.replace(/^http:\/\//, "https://")
).replace(/\/+$/, "").replace("//sveznalica-tim.rs", "//www.sveznalica-tim.rs");

export const SITE_NAME =
  process.env.NEXT_PUBLIC_SITE_NAME ?? "Sveznalica";

// Dodaj ostale konstante koje su specifične za projekat
// export const SITE_DESCRIPTION = "";
// export const SITE_AUTHOR = "";
// export const SOCIAL_TWITTER = "";
// export const SOCIAL_INSTAGRAM = "";
