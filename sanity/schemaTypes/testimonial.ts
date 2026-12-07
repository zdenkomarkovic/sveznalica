import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Utisak klijenta",
  type: "document",
  fields: [
    defineField({ name: "text", title: "Tekst utiska", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "name", title: "Ime (npr. „Marija S.“)", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", title: "Opis (npr. „studentkinja vaspitačkog smera“)", type: "string" }),
    defineField({
      name: "rating",
      title: "Ocena (1–5)",
      type: "number",
      initialValue: 5,
      validation: (r) => r.min(1).max(5).integer(),
    }),
    defineField({ name: "active", title: "Prikaži na sajtu", type: "boolean", initialValue: true }),
    defineField({ name: "order", title: "Redosled prikaza", type: "number", initialValue: 100 }),
  ],
  orderings: [{ title: "Redosled", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "text" } },
});
