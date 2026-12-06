# Sveznalica

Next.js 15 + Tailwind 4 + Sanity (Studio na `/studio`).

## Pokretanje

```
npm install
npm run dev      # http://localhost:3000   | Studio: http://localhost:3000/studio
```

## Podešavanje Sanity-ja (jednom)

1. Na https://sanity.io/manage napraviti projekat (dataset `production`) i kopirati **Project ID**.
2. Upisati u `.env.local`: `NEXT_PUBLIC_SANITY_PROJECT_ID=...`
3. U Sanity Manage → API → CORS origins dodati `http://localhost:3000` i produkcioni domen (sa "Allow credentials").
4. Otvoriti `domen/studio`, prijaviti se i urediti sadržaj.

5. Uvesti početne usluge (jednom): `npx sanity@latest login`, pa `npx sanity@latest dataset import sanity/seed.ndjson production`.

## Šta se uređuje u Studiju

- **Usluge i cene** – kategorije, dodavanje usluga, cene (prazno = „Individualna ponuda“).
- **Akcije i promocije** – ponude sa rokom važenja i opcijom trake na vrhu sajta.

Usluge, cene i akcije postoje samo u Sanity-ju (nema ih u kodu). Izmene se vide na sajtu u roku od ~60 sekundi.

## Kontakt formular

Šalje mejl preko Mailjet-a (`MAILJET_API_KEY`, `MAILJET_SECRET_KEY`, `SITE_MAIL_SENDER`, `SITE_MAIL_RECEIVER` u `.env.local`).
Ako je `SITE_MAIL_RECEIVER` neispravan, koristi se `izradaradova.zafakultet@gmail.com`. Prilog: do 4 MB.
