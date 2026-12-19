# San Marino Bonn – Website-Relaunch: Projekt-Briefing

> Übergabedokument für eine neue (lokale) Session. Stand: 19.12.2026.
> Ziel: kompletter Neubau der Website. Alte Seite = nur Informationsquelle, Design/Struktur wird ersetzt.

---

## 0. Kick-off-Prompt für die neue Session

```
Lies docs/BRIEF.md komplett. Das ist das abgestimmte Briefing für den Neubau der
San-Marino-Website. Nutze die GSAP-Skills (GSAP Core) und den ICM-Architect-Skill,
falls verfügbar. Speisekarte ist bereits in src/data/menu.de.json abgetippt (offene Fragen dort
unter meta.openQuestions). Weiter mit: (2) Design-Doc
+ Plan, (3) Umsetzung. Offene Punkte aus Abschnitt 12 vorher mit mir klären.
```

Mitbringen / im Projekt ablegen:
- **Logo** San Marino (Datei, möglichst SVG) → `public/brand/`
- **Font** für „Hidden Indian Kitchen" (indisch-orientalisch angehaucht) → `public/fonts/`
- **Fotos** laut Shotlist (Abschnitt 10) → `public/photos/`

---

## 1. Das Restaurant

| | |
|---|---|
| Name | **San Marino** (Bonn) |
| Adresse | Königswinterer Straße 717, 53227 Bonn (Oberkassel) |
| Telefon | 0228 / 44 19 65 (`tel:+49228441965`) |
| Mobil (laut Karte) | 0151 / 14 381 381 |
| E-Mail | info@sanmarino-bonn.de |
| Domain | **sanmarino-bonn.de** (vorhanden, noch kein Hosting) |
| Online-Bestellung (eigene Bestellseite/App) | https://www.sanmarinobonn.com/ (vom Inhaber bestätigt) |
| Lieferando | https://www.lieferando.de/speisekarte/san-marino-bonn |
| Seit | **35 Jahren** am Standort |
| Plätze | **90** gesamt |
| Extras | **Kegelbahn** im Untergeschoss, Terrasse, bald **beheiztes Glashaus** (Heizstrahler) vor dem Haus |
| Küchen | **Indisch (Nordindien / Punjab)** = Fokus, **Italienisch** |
| Services | Restaurant, Mittagstisch, Abholung, **Lieferservice** (kostenlos, Mindestbestellwert 15 € laut Karte), **Catering & Partyservice auf Anfrage** |
| Social | Instagram, Facebook, Google Business existieren, müssen noch eingerichtet werden → Links als Platzhalter in Config, ausblendbar |

### Öffnungszeiten
- **Entschieden (19.12.2026): wie im Google-Unternehmensprofil → täglich 11:30–14:30 & 17:00–22:30.** Deckt sich mit der Speisekarte-PDF.
- Feiertage (z. B. 24.12. geschlossen laut altem Facebook-Post) als Ausnahmen in der Config pflegbar machen.
- Frühere Varianten (nur zur Info):
  - alte Repo-Seite: täglich 11:00–14:00 & 17:00–23:00
  - Speisekarte-PDF: täglich 11:30–14:30 & 17:00–22:30
  - Inhaber mündlich: Mittagskarte 11–14 Uhr, Pause ca. 14:30–17 Uhr, ab 17 Uhr Abendkarte (meist Tageskarte)
- Öffnungszeiten zentral in **einer** Config-Datei; daraus „Jetzt geöffnet / Öffnet um …"-Badge berechnen (Zeitzone Europe/Berlin).

### Karten
- **Mittagskarte** 11–14 Uhr, **Abendkarte / Tageskarte** ab 17 Uhr.
- Karte wird **ca. alle 3 Monate** aktualisiert → muss als Datendatei (JSON) pflegbar sein, PDF-Download zusätzlich anbieten.
- PDF `public/images/Speisekarte.pdf` (6 Seiten, reine Bilder). Struktur: Nummern (z. B. 450), Name, Beschreibung, Preis, Allergen-Kürzel A–N, Hinweis „Vegan möglich". Tapas mit 3 Dips (Mango, Tamarinde, Minze).
- Allergen-Legende (aus PDF): A glutenhaltiges Getreide, B Krebstiere, C Ei, D Soja, E Erdnüsse, F Fisch, G Milch/Laktose, H Schalenfrüchte, I Sellerie, J Senf, K Sesam, L Sulfite, M Lupine, N Weichtiere.
- Italienische Karte: noch nicht vorhanden → vom Inhaber anfordern.

---

## 2. Story & Positionierung

- **Gehoben, aber klassisch & gemütlich**: Holz, Tischdecken, keine Bar. Familienrestaurant und Nachbarschafts-Liebling seit 35 Jahren.
- **Der Koch**: 5-Sterne-Koch aus Indien, vom Vater des Inhabers **extra nach Deutschland geholt** – nach monatelangen Hürden (Visum/Bürokratie). Hat eine **eigene Station in der Küche** und trägt inzwischen den Großteil der Arbeit. Foto des Kochs: eher **nein** → Story über Hände, Tandoor, Küche erzählen.
- **Was Gäste sagen**: „Das Butter Chicken ist perfekt." Viele Gäste bestellen nach dem ersten Mal nur noch indisch.
- **USP ggü. Wettbewerb**: Zwei Küchen unter einem Dach (Indisch + Italienisch), Kegelbahn, 90 Plätze, Glashaus, 35 Jahre Vertrauen.
- **Wettbewerber**: Il Borgo (Bonn-Oberkassel), L'Osteria, Bollywood (Siegburg).

### Marke
- **San Marino × Hidden Indian Kitchen** – San Marino ist das (italienisch wirkende) Bestandslogo; „Hidden Indian Kitchen" als Sub-Brand mit eigener Schrift, damit klar ist: hinter dem italienischen Namen steckt eine indische Küche.
- **Logo-Lockup (Entscheidung Inhaber):** aufgebaut wie die **Collab-Logos von Mangal Döner** – zwei Marken nebeneinander, getrennt durch ein großes **„×“**.
- **Schrift „Hidden Indian Kitchen“:** Spray-/Graffiti-Charakter mit indischem Einschlag (Hindi/Devanagari- bzw. Punjabi/Gurmukhi-Anmutung, z. B. Kopfstrich-Linie). Nur für die Wortmarke, lokal eingebunden, Lizenz für Web prüfen.

---

## 3. Zielgruppen

- **Stammgäste** (ca. 70–80 %): lokale Familien, Paare, Business-Lunch (sehr häufig).
- **Feiern & Anlässe**: Geburtstage, Familienfeiern, Trauerfeiern (Beerdigungskaffee), Firmenessen, Kegelabende.
- **Neue Gäste** (ca. 20–30 %): Business-Reisende/Touristen, Leute aus der Umgebung.
- **Wunsch-Zielgruppe**: **Studenten** (aktuell kaum) → z. B. Mittagstisch-Preise, Lieferung, Instagram-taugliche Momente prominent.

---

## 4. Ziele der Website

1. Erstbesucher: **„Wow, genau das suche ich."** – Indisch **und** Italienisch sofort verständlich.
2. **Speisekarte** schnell erreichbar (mobil: 1 Tap).
3. **Bestellen** in allen Wegen sichtbar, Priorität:
   1. **Telefonisch bestellen** (bevorzugt!)
   2. Online-Bestellseite sanmarinobonn.com
   3. Lieferando
   4. Abholung vor Ort
4. **Reservieren**: heute meist über Google. Ziel: **eigenes Online-Reservierungssystem** (Phase 2, s. Abschnitt 8).
5. **Portfolio-Stück** des Inhabers (Webdesign-Business) + **wiederverwendbares Template** für andere Restaurants („da hat jemand die Idee genommen und richtig gut verpackt").

### Anti-Ziele
- Keine knalligen Bollywood-Farben, keine Elefanten/Taj-Mahal-Klischees.
- Keine Spielereien ohne Funktion (Spice-Slider wurde verworfen: „unnötig").
- Nicht überanimiert. „Nicht zu viel, nicht zu wenig."
- Keine Stockfotos fremder Gerichte.

---

## 5. Look & Feel

- **Drei Worte**: herzlich, warm, authentisch. Dazu: **aufmerksam & detailverliebt** („Wenn das Kölsch leer ist, bringen wir ein neues, weil wir wissen, dass er noch eins trinkt.").
- **Tonalität**: formell **„Sie"**, aber freundlich und nahbar.
- **Sprache**: **Deutsch + Englisch**.
- **Farben**: gut gewählt, edel, dezent indisch. Vorschlag:
  - Indisch: Safran/Kurkuma-Gold, tiefes Granat-/Weinrot, Kardamomgrün, warmes Creme, dunkles Holzbraun.
  - Italienisch: Terracotta, Olive, Leinen/Creme, Espresso.
- **Ornamentik**: kleine, minimalistische **Mandala-Linien** (SVG, Linienzeichnung), z. B. sich selbst zeichnend beim Scrollen. Sparsam.
- **Typo**: Serifen-Display (edel) + gut lesbare Sans für Text; „Hidden Indian Kitchen"-Font nur als Akzent/Wortmarke.

---

## 6. Konzept & Signature-Elemente

### „Zwei Küchen. Ein Haus."
- **Küchen-Umschalter** (Swipe auf Mobil / Toggle auf Desktop): **Indisch ⇄ Italienisch**. Beim Wechsel ändern sich per GSAP-Transition Farben (CSS-Variablen), Hintergrundmuster (Mandala ↔ dezentes Fliesen-/Olivenmotiv), Hero-Bild, hervorgehobene Gerichte und Speisekarte.
- **Italienisch per Feature-Flag abschaltbar** (`site.config.ts → features.italian: false`): Umschalter verschwindet, Seite ist eine reine Indian-Seite und ergibt trotzdem vollständig Sinn. **Default beim Launch: Indisch.**

### Scroll-Story (Startseite)
Kapitel, z. B.:
1. **35 Jahre** San Marino in Bonn
2. **Ein Koch aus Punjab** – die Geschichte der Anwerbung
3. **Seine eigene Station** – Tandoor, Gewürze, Handarbeit
4. **Butter Chicken** – das Gericht, für das man wiederkommt
→ begleitet von einer Mandala-Linie, die sich beim Scrollen zeichnet (DrawSVG + ScrollTrigger).
- Optional: Inhaber kann Animationen in **After Effects** liefern (Frame-by-Frame/Bildsequenz oder Parallax-Layer) → Architektur so anlegen, dass eine Canvas-Bildsequenz an ScrollTrigger gekoppelt werden kann.

### Weitere Wow-Momente (dosiert)
- „Jetzt geöffnet"-Live-Badge.
- Speisekarte als schönes interaktives Element (Tabs Mittag/Abend/Indisch/Italienisch, Filter vegan/vegetarisch/Allergene, Schärfegrad-Icons).
- Sanfte Seitenübergänge, Lenis Smooth-Scroll, `prefers-reduced-motion` respektieren.

---

## 7. Informationsarchitektur

Balance: **fokussierte Infos ganz oben** auf der Startseite + **schöne Navigationsleiste** zu Unterseiten.

| Route | Inhalt |
|---|---|
| `/` Start | Hero (Brand, Küchen-Umschalter, Status-Badge, CTAs: Anrufen & bestellen / Speisekarte / Reservieren), Scroll-Story, Highlights, Bestellwege, Feiern-Teaser, Bewertungen, Anfahrt/Öffnungszeiten |
| `/speisekarte` | Interaktive Karte (aus JSON), Mittag vs. Abend, Allergene, PDF-Download |
| `/bestellen` (oder Abschnitt) | Telefon (primär), sanmarinobonn.com, Lieferando, Abholung, Liefergebiete & Mindestbestellwert |
| `/reservieren` | Phase 1: Telefon + Google-Reservierung; Phase 2: eigenes System |
| `/feiern` | Familienfeiern, Trauerfeiern, Firmenessen, **Kegelbahn**, **Glashaus**, Catering & Partyservice, Anfrage-CTA |
| `/ueber-uns` (optional, oder in Start) | 35 Jahre, Familie, der Koch |
| `/kontakt` | Adresse, Karte/Anfahrt (Parken, ÖPNV), Telefon, E-Mail |
| `/impressum`, `/datenschutz` | Pflicht |
| `/en/...` | Englische Versionen |

**Mobil**: feste **Aktionsleiste unten** (Anrufen · Speisekarte · Reservieren/Bestellen). Nav als elegantes Overlay-Menü.

---

## 8. Funktionen

### Phase 1 (Launch – heute/morgen)
- Statische Seite (Next.js `output: 'export'`), überall hostbar.
- Karte aus `src/data/menu.*.json`, Öffnungszeiten/Kontakt/Links/Flags aus `src/config/site.ts`.
- i18n DE/EN (statische Routen).
- **Barrierefreiheits-Menü**: Schriftgröße, hoher Kontrast, Animationen reduzieren, ggf. Lesbarkeitsschrift. (Eigenbau bevorzugt, leichtgewichtig; Overlay-Widgets von Drittanbietern vermeiden.) Basis: semantisches HTML, Fokus-Styles, Alt-Texte, WCAG 2.2 AA Kontraste.
- SEO: `Restaurant`-JSON-LD (Adresse, Öffnungszeiten, Telefon, Küche, Menü-URL, Preisniveau), OpenGraph, Sitemap, robots.txt, Canonical, eigenes Favicon/OG-Bild.
- Reservierung: Telefon + Google-Reservierungslink (stabilen Link aus Google Business verwenden, keine Tracking-URL).

### Phase 2 – Eigenes Reservierungssystem
- Wunsch: Online-Formular → Buchung landet zentral → **Benachrichtigung an den Vater** (App/Push, SMS oder z. B. Telegram/WhatsApp) → optional Druck im Restaurant.
- Braucht Server (z. B. Vercel/Next.js API-Routes oder kleiner Node-Server) + DB, Bestätigungs-E-Mail an Gast, DSGVO (Datenschutz, Löschfristen), Spam-Schutz, Kapazitätslogik (90 Plätze, Kegelbahn separat).
- Alternative prüfen: fertige Systeme (z. B. resmio, Quandoo, OpenTable, aleno) vs. Eigenbau.
- Phase-1-Architektur so bauen, dass `/reservieren` später nur getauscht werden muss.

---

## 9. Technik

- **Basis**: bestehendes Next.js 16 / React 19 / Tailwind 4 / TypeScript-Projekt – aber **Komponenten komplett neu**.
- **Animation**: **GSAP** (ScrollTrigger, DrawSVG, SplitText, ggf. Flip/MorphSVG – Plugins sind kostenlos) + **Lenis**.
- **Bilder**: lokal, WebP/AVIF, responsive Größen, `alt`-Texte. Keine Hotlinks (Unsplash raus).
- **Theme-System**: CSS-Variablen pro Küche (`[data-cuisine="indian"|"italian"]`), GSAP animiert den Wechsel.
- **Template-Gedanke**: Inhalte (Texte, Karte, Zeiten, Links, Farben, Flags) strikt von Komponenten trennen → für andere Restaurants wiederverwendbar.
- **Hosting**: noch keins. Empfehlung: Vercel oder Netlify (statisch, kostenlos, Domain sanmarino-bonn.de verbinden); bei Phase 2 Vercel.
- **Performance-Ziel**: Lighthouse ≥ 95 mobil, LCP < 2,5 s.

---

## 10. Fotoliste (Inhaber fotografiert)

Querformat **und** Hochformat, kein Blitz, natürliches/warmes Licht:
1. **Butter Chicken** in Kupferschale, von oben, dunkler Holztisch, seitliches Fensterlicht
2. **Naan** im/aus dem Tandoor, mit Dampf
3. **Gewürze** in kleinen Schälchen von oben (Kurkuma, Chili, Kardamom, Garam Masala)
4. **Hände des Kochs** beim Anrichten (kein Gesicht nötig)
5. **Gedeckter Tisch**: Tischdecke, Kerze, Kölsch, abends
6. **Gastraum** weit, abends, warmes Licht
7. **Kegelbahn**
8. **Terrasse / Glashaus** (sobald fertig)
9. **Außenansicht** mit Schild
10. **Italienisches Hero-Gericht** (Pasta/Pizza)
11. Optional: Biryani, Tandoori-Platte, Mango Lassi, Samosa mit den 3 Dips

---

## 11. Rechtliches (Pflicht vor Go-Live)
- **Impressum** nach § 5 DDG: Inhaber/Betreiber (vollständiger Name), Rechtsform, Anschrift, Telefon, E-Mail, USt-IdNr. (falls vorhanden), ggf. Verantwortlicher nach § 18 MStV.
- **Datenschutzerklärung** (DSGVO): Hosting, Server-Logs, externe Links (Google, Lieferando), ggf. Karten-Einbettung (Google Maps nur per Klick-Einwilligung oder statisches Bild + Link), Kontaktformular/Reservierung (Phase 2).
- Schriften lokal einbinden (keine Google-Fonts-CDN).
- Allergen- und Zusatzstoffkennzeichnung auf der Online-Karte.

---

## 12. Offene Punkte (vom Inhaber zu liefern/bestätigen)
- [x] Finale **Öffnungszeiten**: wie Google (täglich 11:30–14:30 & 17:00–22:30); Feiertagsausnahmen noch offen
- [ ] **Liefergebiete** (+ Mindestbestellwerte je Gebiet)
- [ ] **Logo**-Datei + **„Hidden Indian Kitchen"-Font** (Richtung steht: Mangal-Döner-Collab-Lockup mit „ד, Spray-Font mit indischem Einschlag)
- [ ] **Fotos** (Abschnitt 10)
- [ ] **Italienische Karte**
- [ ] Ist die Mittagskarte eine eigene Karte (Preise)?
- [ ] **Impressum-Daten** (Inhabername, Rechtsform, USt-IdNr.)
- [ ] **Social-Links** (Instagram, Facebook, Google Business) sobald eingerichtet
- [ ] Stabiler **Google-Reservierungslink** / Google-Business-Profil-URL
- [ ] Ausgewählte **Bewertungen** (Google/Tripadvisor) mit Erlaubnis zum Zitieren
- [ ] Hosting-Entscheidung + DNS-Zugang für sanmarino-bonn.de
- [ ] Phase 2: gewünschter Benachrichtigungsweg für Reservierungen (App, SMS, WhatsApp, E-Mail, Drucker)

---

## 13. Ist-Zustand Repo (alte Seite)
- Next.js 16 Static Export, Onepager: Hero, Cuisine, Atmosphere, Menu (4 Karten-Karussell), Authenticity, Reservation, Footer, `/impressum`.
- Probleme: Unsplash-Hotlinks (Stock, keine eigenen Gerichte), keine Navigation, kein Datenschutz, unvollständiges Impressum, „Social Media"-Block ohne Links, kein JSON-LD/OG, Default-Favicon, Inline-Styles statt Tailwind, `out.zip` (3,5 MB) eingecheckt, ungenutzte SVGs in `public/`, kein 404.
- Lokal starten: `npm install && npm run build`, dann `out/` statisch ausliefern (z. B. `npx serve out`) – `next start` funktioniert mit `output: 'export'` nicht.
- Wiederzuverwenden: `public/images/FrontImage.jpg` (Gastraum), `EndImage.png`, `Speisekarte.pdf`, Texte als Inhaltsquelle.
