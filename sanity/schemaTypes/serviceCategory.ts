import { defineArrayMember, defineField, defineType } from "sanity";

export const serviceCategory = defineType({
  name: "serviceCategory",
  title: "Kategorija usluga",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Naziv kategorije", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Slug (adresa)",
      type: "slug",
      options: { source: "title", maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "order", title: "Redosled prikaza", type: "number", initialValue: 100 }),
    defineField({
      name: "mark",
      title: "Oznaka (veliko slovo uz naslov, npr. „C“ ili „CV“)",
      type: "string",
      validation: (r) => r.max(3),
    }),
    defineField({ name: "description", title: "Kratak opis", type: "text", rows: 3 }),
    defineField({
      name: "services",
      title: "Usluge i cene",
      description: "Dodajte novu uslugu ili promenite cenu. Ako cena nije uneta, prikazuje se „Na upit“.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "name", title: "Naziv usluge", type: "string", validation: (r) => r.required() }),
            defineField({ name: "price", title: "Cena (npr. „od 1.500 RSD“)", type: "string" }),
            defineField({ name: "note", title: "Napomena (opciono)", type: "string" }),
          ],
          preview: { select: { title: "name", subtitle: "price" } },
        }),
      ],
    }),
  ],
  orderings: [{ title: "Redosled", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "description" } },
});
