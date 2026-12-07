import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Sveznalica")
    .items([
      S.documentTypeListItem("serviceCategory").title("Usluge i cene"),
      S.documentTypeListItem("promotion").title("Akcije i promocije"),
      S.documentTypeListItem("testimonial").title("Utisci klijenata"),
      S.documentTypeListItem("faq").title("Česta pitanja (FAQ)"),
    ]);
