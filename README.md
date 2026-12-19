# San Marino Bonn – Website

*EN: Static bilingual (DE/EN) website for the restaurant San Marino, Bonn-Oberkassel. Next.js 16 static export. This guide is for the owner/maintainer; commands are at the end.*

## Überblick

- Next.js 16 (App Router), statischer Export (`out/`), Tailwind 4, TypeScript.
- Deutsch ohne Präfix (`/speisekarte/`), Englisch unter `/en/` (`/en/menu/`).
- Alle Fakten (Adresse, Telefon, Zeiten, Bestell-Links …) stehen zentral in `src/config/site.ts`.
- Texte stehen in `src/i18n/de.ts` und `src/i18n/en.ts`. Platzhalter `{years}`, `{since}`, `{seats}` werden aus `site.ts` befüllt.

## Öffnungszeiten und Feiertage ändern

In `src/config/site.ts`: `daily` bzw. `hours.weekly` für die Regelzeiten, `hours.exceptions` für Feiertage und Sonderfälle (Datum `YYYY-MM-DD` → Zeitfenster, leeres Array = geschlossen). Danach neu bauen und hochladen.

## Speisekarte (vierteljährlich)

1. `src/data/menu.de.json` **und** `src/data/menu.en.json` anpassen. `nr`, `price` und Kennzeichen (`vegetarian`, `veganPossible`, `allergens`, `spice`, `signature` …) müssen in beiden Dateien übereinstimmen – der Test `npm test` prüft das.
2. Neue Speisekarten-PDF nach `public/downloads/speisekarte-san-marino.pdf` legen (gleicher Dateiname) und `site.menuPdf.sizeMb` in `src/config/site.ts` aktualisieren.
3. Die Hervorhebungen auf der Startseite stehen in `site.highlights` (Liste von Gerichtsnummern). Das Gericht mit `"signature": true` wird groß dargestellt, sonst das erste der Liste. Jede Nummer muss in beiden Karten existieren (Test).

## Weitere Einträge in `src/config/site.ts`

- `legal` (Impressum/Datenschutz): Inhaber, Rechtsform, USt-IdNr., Verantwortlicher, Hosting-Anbieter, Streitbeilegung, Register, Aufsichtsbehörde. Leere Felder werden als Platzhalter angezeigt.
- `social`: Instagram-, Facebook-, Google-Link (leer = nicht angezeigt).
- `reservation.googleUrl`: Link zur Google-Reservierung (leer = nicht angezeigt).
- `order`: Eigener Shop, Lieferando, Mindestbestellwert, Liefergebiete.
- `seats`, `since`, `priceRange`, `features` (`italian`, `reviews`).

## Fotos

Originale nach `assets/photos/source/` legen, dann `npm run images`. Das erzeugt die Varianten in `public/photos/` und `src/lib/photos.generated.json`.

## Befehle

```bash
npm install
npm run dev      # lokale Entwicklung
npm test         # Tests
npm run lint
npm run build    # erzeugt das statische Verzeichnis out/
```

## Deployment

`out/` auf einen beliebigen statischen Webspace hochladen. Die Seite muss **nach jeder Änderung** und **einmal jährlich** (Jahreszahl im Footer, „seit X Jahren“) neu gebaut werden.

## Go-live-Checkliste

- [ ] Impressum/Datenschutz: Inhaberdaten in `site.legal` ausfüllen und rechtlich prüfen lassen.
- [ ] Vorab-Deployment: Lighthouse/PageSpeed (mobil ≥ 95) prüfen.
- [ ] Echte Domain eintragen (`site.domain`) und Sitemap/Canonical prüfen.
- [ ] Angaben zu Kegelbahn und Terrasse vom Inhaber bestätigen lassen.
- [ ] Social-Links und Google-Reservierungs-URL ergänzen (falls vorhanden).
