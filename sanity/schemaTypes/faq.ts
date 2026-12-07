import { defineField, defineType } from "sanity";

export const faq = defineType({
  name: "faq",
  title: "Pitanje (FAQ)",
  type: "document",
  fields: [
    defineField({ name: "question", title: "Pitanje", type: "string", validation: (r) => r.required() }),
    defineField({ name: "answer", title: "Odgovor", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "active", title: "Prikaži na sajtu", type: "boolean", initialValue: true }),
    defineField({ name: "order", title: "Redosled prikaza", type: "number", initialValue: 100 }),
  ],
  orderings: [{ title: "Redosled", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "question", subtitle: "answer" } },
});
