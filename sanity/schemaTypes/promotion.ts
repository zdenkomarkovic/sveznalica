import { defineField, defineType } from "sanity";

export const promotion = defineType({
  name: "promotion",
  title: "Akcija / promocija",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Naslov", type: "string", validation: (r) => r.required() }),
    defineField({ name: "badge", title: "Oznaka (npr. „-20%“, „Novo“)", type: "string" }),
    defineField({ name: "description", title: "Opis ponude", type: "text", rows: 3 }),
    defineField({ name: "active", title: "Aktivna", type: "boolean", initialValue: true }),
    defineField({ name: "validUntil", title: "Važi do", type: "date" }),
    defineField({ name: "image", title: "Slika (opciono)", type: "image", options: { hotspot: true } }),
    defineField({
      name: "showInBanner",
      title: "Prikaži u traci na vrhu sajta",
      type: "boolean",
      initialValue: false,
    }),
  ],
  orderings: [{ title: "Rok važenja", name: "valid", by: [{ field: "validUntil", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "badge", media: "image" } },
});
