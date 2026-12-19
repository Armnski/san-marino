# San Marino Website-Relaunch – Design

Stand: 19.12.2026 · Grundlage: `docs/BRIEF.md` (Inhalte, Story, Marke, Zielgruppen). Dieses Dokument legt fest, **was in welcher Stufe gebaut wird und wie**. Bei Widerspruch gilt dieses Dokument.

---

## 1. Absicht

Gäste sollen auf sanmarino-bonn.de **sofort** Speisekarte, Öffnungszeiten und Telefon finden und auf allen Wegen bestellen bzw. reservieren können. Der erste Eindruck soll sein: „Hinter dem italienischen Namen steckt eine richtig gute indische Küche“, warm, edel, nicht kitschig.

Zugleich ist die Seite **Portfolio-Stück** des Inhabers (Webdesign) und **Vorlage für weitere Restaurants**. Deshalb sind Inhalte strikt vom Code getrennt.

**Warum zwei Stufen:** Die Seite soll bald online gehen. Logo, „Hidden Indian Kitchen“-Font, Fotos, italienische Karte und Impressum-Daten fehlen aber noch. Was ohne sie funktioniert, geht zuerst live (Stufe A). Was von echten Fotos lebt, kommt danach (Stufe B).

## 2. Ziele, Nicht-Ziele, Anti-Ziele

**Ziele**
- Mobil mit 1 Tap: Anrufen, Speisekarte, Reservieren.
- Bestellwege in Priorität: Telefon → sanmarinobonn.com → Lieferando → Abholung.
- Speisekarte aus Daten (`src/data/menu.*.json`), quartalsweise pflegbar ohne Code-Änderung.
- DE + EN, WCAG 2.2 AA, Lighthouse mobil ≥ 95, LCP < 2,5 s.
- Inhalte/Zeiten/Links/Farben/Schalter in Config- und Datendateien → als Template wiederverwendbar.

**Nicht-Ziele (dieses Projekt)**
- Eigenes Reservierungssystem (Phase 2 laut Brief, eigenes Projekt).
- CMS / Admin-Oberfläche. Pflege erfolgt über JSON/TS-Dateien.
- Online-Bestellung auf der Seite selbst (läuft über sanmarinobonn.com / Lieferando).

**Anti-Ziele** (aus dem Brief): knallige Bollywood-Farben, Taj-Mahal-/Elefanten-Klischees, Stockfotos fremder Gerichte, Spielereien ohne Funktion, Überanimation, Drittanbieter-Overlay-Widgets, Google-Fonts-CDN oder Maps-Embed ohne Einwilligung.

## 3. Rahmenbedingungen

- Bestehendes Projekt: Next.js 16.1, React 19.2, Tailwind 4, TypeScript, `output: 'export'` (rein statisch, kein Server). Bleibt so.
- Alle bisherigen Komponenten (`src/components/**`, `src/app/page.tsx`, `src/app/impressum`) werden **ersetzt**, nicht umgebaut.
- Aufräumen: `out.zip`, ungenutzte SVGs in `public/` (file, globe, next, vercel, window) löschen; `out/` in `.gitignore`.
- Behalten: `public/images/FrontImage.jpg`, `EndImage.png` (nach `public/photos/` verschieben, als WebP/AVIF ausliefern), `Speisekarte.pdf`.
- Hosting noch offen; statischer Export muss auf Vercel und Netlify ohne Anpassung laufen.

## 4. Ansätze

| Ansatz | Vorteil | Nachteil |
|---|---|---|
| **Alles auf einmal** (Story, Umschalter, alle Seiten) | ein Launch, ein Guss | wartet auf Fotos/Logo/italienische Karte, Launch rückt weit weg |
| **Zwei Stufen** ✅ gewählt | Gäste finden schnell alles Nötige; Wow-Teil kommt mit echten Fotos | Startseite wird in Stufe B nochmal erweitert |
| **Erst Template-Engine, dann San Marino** | maximal wiederverwendbar | viel Abstraktion vor dem ersten sichtbaren Ergebnis |

**Entscheidung des Inhabers (19.12.2026):** Zwei Stufen. Die Template-Trennung (Config/Daten vs. Komponenten) wird trotzdem von Anfang an eingehalten, ohne eigene Engine.

## 5. Stufe A – Launch

### 5.1 Seiten

| Route DE | Route EN | Inhalt |
|---|---|---|
| `/` | `/en` | Hero, Status-Badge, 3 CTAs; darunter kurz: „Zwei Küchen. Ein Haus.“-Intro (nur Indisch, solange `features.italian=false`), Highlights (3–4 Gerichte aus `signature`/Auswahl), Bestellwege, Feiern & Kegelbahn-Teaser, Öffnungszeiten & Anfahrt |
| `/speisekarte` | `/en/menu` | Interaktive Karte + PDF-Download |
| `/bestellen` | `/en/order` | Telefon (primär, groß), sanmarinobonn.com, Lieferando, Abholung; kostenlose Lieferung, Mindestbestellwert 15 €; Liefergebiete als Platzhalter (ausgeblendet, solange leer) |
| `/reservieren` | `/en/reserve` | Telefon + Google-Reservierungslink (Button ausgeblendet, solange Link leer). Als eigenständige Komponente, damit Phase 2 sie austauscht |
| `/feiern` | `/en/celebrations` | Familienfeiern, Trauerfeiern, Firmenessen, Kegelbahn, Terrasse/Glashaus, Catering & Partyservice; CTA Anrufen + E-Mail (`mailto:` mit Betreff) |
| `/kontakt` | `/en/contact` | Adresse, Telefon, Mobil, E-Mail, Öffnungszeiten, „Route planen“ (Link zu Google Maps, **kein Embed**) |
| `/impressum` | `/en/legal-notice` | § 5 DDG; fehlende Daten als sichtbar markierte Platzhalter |
| `/datenschutz` | `/en/privacy` | DSGVO-Text für statische Seite (Hosting, Server-Logs, externe Links, lokale Schriften, keine Cookies/Tracking) |
| 404 | – | eigene Seite mit Links zu Start/Karte/Anrufen |

„Über uns“ bekommt in Stufe A keine eigene Seite; 35 Jahre und Koch-Geschichte stehen kurz auf der Startseite und werden in Stufe B zur Scroll-Story.

### 5.2 Gemeinsame Elemente
- **Header:** Wortmarke links, Nav (Start, Speisekarte, Bestellen, Reservieren, Feiern, Kontakt), Sprachwechsel DE/EN (wechselt auf die Entsprechung der aktuellen Seite), Barrierefreiheits-Button. Mobil: Overlay-Menü.
- **Mobile Aktionsleiste** (fest unten, < 768 px): Anrufen · Speisekarte · Reservieren. Darf Inhalte nicht verdecken (Padding unten am `body`).
- **Footer:** Adresse, Zeiten, Kontakt, Social-Links (nur wenn gesetzt), Impressum/Datenschutz.
- **Status-Badge** „Jetzt geöffnet · bis 22:30“ / „Öffnet um 17:00“ / „Heute geschlossen“: berechnet im Browser aus `site.ts` in Zeitzone Europe/Berlin, aktualisiert minütlich. Beim statischen HTML (vor Hydration) wird stattdessen neutral „Täglich 11:30–14:30 & 17:00–22:30“ gezeigt, damit nichts Falsches im Cache steht.

### 5.3 Speisekarte
- Daten: `src/data/menu.de.json` (vorhanden) + `menu.en.json` (Namen bleiben, Beschreibungen/Überschriften übersetzt).
- Kategorie-Navigation als horizontale, sticky Chip-Leiste (springt zum Abschnitt).
- Filter: „Vegetarisch“, „Vegan möglich“, „Ohne Allergen …“ (Mehrfachauswahl A–N). Filter blenden Gerichte aus, leere Kategorien verschwinden, Trefferzahl wird angezeigt.
- Pro Gericht: Nummer, Name, Beschreibung, Preis (de: „15,90 €“, en: „€15.90“), Allergen-Kürzel mit Tooltip/Legende, Icons für vegetarisch / vegan möglich / Schärfe (nur wenn `spice` gesetzt), Butter Chicken als „Hausfavorit“ hervorgehoben.
- Hinweise aus `meta` (Preise inkl. MwSt., Dips, Reisbeilage, „auf Wunsch gerne scharf“) an passender Stelle.
- PDF-Download-Button. Mittag/Abend- und Indisch/Italienisch-Tabs erst, wenn es diese Karten gibt (Datenmodell lässt `cuisine` und spätere `menu`-Zuordnung zu).
- `meta.openQuestions` wird nie angezeigt.

### 5.4 Look & Feel (Stufe A)
- **Farben** (CSS-Variablen unter `[data-cuisine="indian"]`; Italienisch-Satz wird angelegt, aber erst in Stufe B genutzt):
  - Creme `#F6EFE3` (Hintergrund), Holzbraun `#2B1D16` (Text/dunkle Flächen), Granat `#7A1F2B` (Primär, CTAs), Safran `#D89B2B` (Akzente, nicht für Fließtext auf Creme), Kardamom `#5E6B3A` (vegan/vegetarisch). Kontraste für Text ≥ 4,5 : 1 prüfen.
  - Italienisch (Stufe B): Terracotta `#B5562E`, Olive `#6B6B2F`, Leinen `#F3EDE2`, Espresso `#2A1E19`.
- **Schriften** (lokal ausgeliefert über `next/font`, kein CDN zur Laufzeit): Display-Serif **Fraunces**, Text **Manrope**, Wortmarke-Platzhalter **Rubik Spray Paint** (Spray-Charakter). Echter Font ersetzt später nur die Datei.
- **Wortmarke-Platzhalter**: „San Marino × Hidden Indian Kitchen“ als Lockup im Stil der Mangal-Döner-Collabs: zwei Marken, großes „ד dazwischen. Als Komponente `BrandLockup`, die später echte Logo-Dateien aus `public/brand/` nutzt, sobald vorhanden.
- **Bilder**: Nur die zwei vorhandenen eigenen Raumfotos; sonst ruhige Farbflächen mit Mandala-Linien. Keine Stockfotos.
- **Animation (dezent)**: Mandala-Linienornament zeichnet sich beim ersten Sichtbarwerden (GSAP DrawSVG + ScrollTrigger), sanftes Einblenden von Abschnitten, Lenis Smooth-Scroll. Bei `prefers-reduced-motion` oder Barrierefreiheits-Schalter: alles aus, Lenis aus.

### 5.5 Barrierefreiheit
- Eigenes Menü (Button im Header): Schriftgröße (3 Stufen), hoher Kontrast, Animationen aus, Lesbarkeitsschrift (System-Sans, größerer Zeilenabstand). Speichert in `localStorage`, setzt Klassen/Attribute auf `<html>` vor dem ersten Paint (kleines Inline-Script), damit nichts flackert.
- Semantisches HTML, Skip-Link, sichtbare Fokus-Styles, Alt-Texte, Tastatur-bedienbares Menü/Filter.

### 5.6 SEO
- Pro Seite Titel/Beschreibung (DE/EN), Canonical, `hreflang`-Paare, OpenGraph (OG-Bild aus FrontImage generiert/zugeschnitten), Favicon aus Platzhalter-Wortmarke.
- `Restaurant`-JSON-LD auf der Startseite: Name, Adresse, Telefon, Öffnungszeiten (aus `site.ts`), `servesCuisine` (Indian; Italian nur bei Flag), `hasMenu`, `priceRange` „€€“, `acceptsReservations`.
- `sitemap.xml`, `robots.txt` (statisch erzeugt).

## 6. Stufe B – sobald Material da ist

- **Scroll-Story** auf der Startseite (4 Kapitel aus dem Brief) mit sich zeichnender Mandala-Linie; Architektur erlaubt später eine Canvas-Bildsequenz (After Effects) gekoppelt an ScrollTrigger.
- **Küchen-Umschalter** Indisch ⇄ Italienisch (Toggle/Swipe), GSAP-Übergang der CSS-Variablen, Muster, Hero-Bild, Highlights und Karten-Tab. Nur bei `features.italian: true`.
- Echtes Logo, echter Font, Fotos laut Shotlist; Bewertungen-Abschnitt; Liefergebiete; Social-Links.
- Stufe B bekommt ein eigenes kurzes Design-Update, wenn das Material vorliegt.

## 7. Technischer Aufbau

```
src/
  config/site.ts         # Name, Kontakt, Zeiten (+ Ausnahmen), Links, Social, Features, Theme-Farben
  data/menu.de.json      # vorhanden
  data/menu.en.json
  i18n/de.ts, en.ts      # UI-Texte; routes.ts: Zuordnung DE-Pfad ↔ EN-Pfad
  lib/opening-hours.ts   # reine Funktionen: Status zu einem Zeitpunkt (Europe/Berlin)
  lib/menu.ts            # Typen, Laden, Filtern, Preisformat
  views/                 # Seiten-Inhalte, sprachunabhängig (bekommen locale)
  components/            # Header, Footer, ActionBar, StatusBadge, BrandLockup, MenuBrowser, A11yMenu, Mandala …
  app/                   # dünne Routen: /, /speisekarte, … und /en, /en/menu, …
```

- **i18n**: Eigene kleine Lösung ohne Bibliothek. DE ohne Präfix, EN unter `/en/...` mit englischen Pfaden. Jede Route ist eine dünne Datei, die die View mit `locale` rendert. `<html lang>` über zwei Root-Layouts (Route Groups `(de)` und `en`). Die 404-Seite läuft dann über `global-not-found`. Falls das im statischen Export nicht sauber funktioniert: ein einziges Root-Layout mit `lang="de"`, EN-Seiten setzen `lang="en"` auf ihrem Wrapper (Entscheidung beim Bau, im Plan festhalten).
- **Öffnungszeiten** in `site.ts`: `weekly` (pro Wochentag Liste von Zeitfenstern; aktuell täglich 11:30–14:30, 17:00–22:30) und `exceptions` (Datum → geschlossen oder abweichende Fenster). Daraus: Badge, Kontakt-/Footer-Anzeige, JSON-LD.
- **Feature-Flags**: `features.italian` (false), `features.reviews` (false), `features.googleReservation` (automatisch, wenn Link gesetzt).
- **Abhängigkeiten neu**: `gsap`, `lenis`. Für Tests `vitest`.
- **Bilder**: `next/image` mit `unoptimized` funktioniert im Export, liefert aber keine Varianten → Bilder vorab als WebP/AVIF in 2–3 Breiten erzeugen (einmaliges Skript `scripts/optimize-images.mjs` mit `sharp`), `<picture>`/`srcset` selbst setzen.

## 8. Tests & Abnahme
- Unit-Tests (vitest) für `opening-hours` (vor/zwischen/nach den Fenstern, Mitternacht, Sommer-/Winterzeit, Ausnahmen) und `menu` (Filter, Preisformat).
- `npm run build` und `npm run lint` ohne Fehler; der Export enthält alle DE- und EN-Seiten.
- Manuell im Browser: mobil (375 px) und Desktop; Tastatur-Bedienung; reduced motion; Lighthouse mobil ≥ 95 in allen vier Kategorien.

## 9. Was vor Go-live (Stufe A) noch vom Inhaber kommen muss
- Impressum-Daten (Name, Rechtsform, USt-IdNr.) — ohne sie nicht live schalten.
- Hosting-Entscheidung + DNS-Zugang.
- Optional (Seite funktioniert ohne): Google-Reservierungslink, Social-Links, Klärungen aus `meta.openQuestions`.

## 10. Calls, die ich (Claude) getroffen habe
- Konkrete Farbwerte, Schriften (Fraunces, Manrope, Rubik Spray Paint als Platzhalter).
- Eigene i18n statt Bibliothek; englische Pfade.
- Kein Maps-Embed, nur Link „Route planen“.
- Status-Badge erst nach Hydration, vorher neutrale Zeiten.
- Keine „Über uns“-Seite in Stufe A.
- Englische Speisekarten-Beschreibungen übersetze ich selbst; Gerichtnamen bleiben.

## 11. Dem Umsetzer überlassen
- Genaue Abstände, Typo-Skala, Komponentendetails im Rahmen von 5.4.
- Form des Mandala-Ornaments (eigene SVG-Linienzeichnung, keine fremde Grafik).
- Texte der Seiten (Ton: „Sie“, herzlich, warm, authentisch; Inhalte aus dem Brief).
