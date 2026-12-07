import { cache } from "react";
import { sanityFetch, urlFor } from "@/sanity/client";
import { defaultContent, type Promotion, type ServiceCategory, type Testimonial, type Faq, type SiteContent } from "./default-content";

/* eslint-disable @typescript-eslint/no-explicit-any */

// Statični sadržaj (tekstovi stranica, kontakt podaci)
export const getSiteContent = cache(async (): Promise<SiteContent> => defaultContent);

// Usluge i cene – isključivo iz Sanity-ja
export const getCategories = cache(async (): Promise<ServiceCategory[]> => {
  const d = await sanityFetch<any[]>(`*[_type == "serviceCategory"] | order(order asc, title asc)`);
  return (d ?? []).map((c) => ({
    id: c._id,
    title: c.title,
    slug: c.slug?.current ?? c._id,
    mark: c.mark || undefined,
    description: c.description ?? "",
    services: (c.services ?? []).map((x: any) => ({ name: x.name, price: x.price, note: x.note })),
  }));
});

// Akcije i promocije – isključivo iz Sanity-ja
export const getPromotions = cache(async (): Promise<Promotion[]> => {
  const d = await sanityFetch<any[]>(`*[_type == "promotion" && active == true] | order(validUntil asc)`);
  const today = new Date().toISOString().slice(0, 10);
  return (d ?? [])
    .filter((p) => !p.validUntil || p.validUntil >= today)
    .map((p) => ({
      id: p._id,
      title: p.title,
      badge: p.badge,
      description: p.description,
      validUntil: p.validUntil,
      image: p.image?.asset ? urlFor(p.image).width(600).auto("format").url() : undefined,
      showInBanner: !!p.showInBanner,
    }));
});

// Utisci klijenata – isključivo iz Sanity-ja
export const getTestimonials = cache(async (): Promise<Testimonial[]> => {
  const d = await sanityFetch<any[]>(`*[_type == "testimonial" && active != false] | order(order asc, _createdAt desc)`);
  return (d ?? []).map((x) => ({ id: x._id, text: x.text, name: x.name, role: x.role, rating: x.rating ?? 5 }));
});

// Česta pitanja – isključivo iz Sanity-ja
export const getFaqs = cache(async (): Promise<Faq[]> => {
  const d = await sanityFetch<any[]>(`*[_type == "faq" && active != false] | order(order asc, _createdAt asc)`);
  return (d ?? []).map((x) => ({ id: x._id, question: x.question, answer: x.answer }));
});
