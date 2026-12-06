import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

const pages = ["", "/o-nama", "/kako-funkcionise-saradnja", "/cenovnik", "/kontakt", "/politika-privatnosti", "/uslovi-koriscenja"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: new Date(),
    changeFrequency: p === "" || p === "/cenovnik" ? "weekly" : "monthly",
    priority: p === "" ? 1 : p.includes("politika") || p.includes("uslovi") ? 0.3 : 0.8,
  }));
}
