# AInžinjering — frontend

Next.js 15 (App Router) landing stranica: statički sadržaj iz `lib/site-config.ts`, kontakt forma preko **Resend** API-ja.

## Razvoj

```bash
npm install
cp .env.example .env.local
npm run dev
```

Otvori [http://localhost:3000](http://localhost:3000).

## Kontakt forma (produkcija)

1. Registruj se na [Resend](https://resend.com) i kreiraj API ključ.
2. Verifikuj **domenu** (DNS zapisi koje Resend traži) — nakon kupovine domene i emaila.
3. U Resend-u dodaj **From** identitet s adrese s tvoje domene (npr. `kontakt@tvojadomena.ba`).
4. U `.env.local` (ili env varijable na hostingu) postavi:

   - `RESEND_API_KEY` — tajni ključ
   - `CONTACT_TO` — gdje primaš upite (npr. `info@tvojadomena.ba`; više adresa odvoj zarezom)
   - `CONTACT_FROM` — npr. `AInžinjering <kontakt@tvojadomena.ba>` (mora odgovarati verifikovanoj domeni)

Bez ovih varijabli API vraća `503` i forma prikazuje poruku o konfiguraciji.

## Ostalo u projektu

- **SEO:** `app/sitemap.ts`, `app/robots.ts` (bazni URL iz `site.seo.url` u `site-config.ts`).
- **Privatnost:** stranica `/privatnost` — prilagodi tekst pravniku ako treba.
- **Sigurnost:** HTTP security headers u `next.config.ts`.
- **CI:** GitHub Actions (lint, test, build) u `.github/workflows/ci.yml`.

## Skripte

| Komanda        | Opis              |
| -------------- | ----------------- |
| `npm run dev`  | Razvojni server   |
| `npm run build`| Produkcijski build|
| `npm run start`| Pokreni build     |
| `npm run lint` | ESLint            |
| `npm run test` | Vitest (šema forme)|

## Deploy

Npr. **Vercel**: poveži repo, u Project Settings → Environment Variables dodaj `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` za Production (i Preview po želji).

Ažuriraj `site.seo.url` u `lib/site-config.ts` na stvarnu HTTPS adresu prije lansiranja.
