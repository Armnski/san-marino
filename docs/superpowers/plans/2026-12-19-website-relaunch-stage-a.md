# San Marino Relaunch – Stufe A Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Die neue, statische San-Marino-Website (Stufe A: alle Launch-Seiten DE/EN, interaktive Speisekarte, Status-Badge, Barrierefreiheits-Menü, SEO, dezente Animationen) ersetzt die alte Onepager-Seite.

**Architecture:** Next.js App Router mit `output: 'export'`. Inhalte liegen in `src/config/site.ts`, `src/data/menu.*.json` und `src/i18n/*`; Logik in reinen, getesteten Funktionen unter `src/lib/`; sprachunabhängige Seiten-Views unter `src/views/`, die von dünnen Routen in `src/app/(de)/…` und `src/app/en/…` mit `locale` gerendert werden.

**Tech Stack:** Next.js 16.1, React 19.2, TypeScript, Tailwind 4, GSAP (ScrollTrigger, DrawSVGPlugin), Lenis, Vitest, sharp (nur Build-Skript).

**Spec:** `docs/superpowers/specs/2026-12-19-website-relaunch-design.md` (Inhalte/Story: `docs/BRIEF.md`)

## Global Constraints

- Statischer Export, kein Server-Code, keine API-Routen. `trailingSlash: true` in `next.config.ts`, damit jede Seite als `…/index.html` auf jedem Host läuft.
- Keine Laufzeit-Requests an Dritte: Schriften über `next/font` (lokal ausgeliefert), kein Maps-Embed, keine Hotlinks, keine Tracking-/Cookie-Skripte.
- Anrede „Sie“, Ton herzlich, warm, authentisch. Keine Stockfotos, keine Taj-Mahal-/Elefanten-Motive.
- Farben (`[data-cuisine="indian"]`): Creme `#F6EFE3`, Holzbraun `#2B1D16`, Granat `#7A1F2B`, Safran `#D89B2B` (nie Fließtext auf Creme), Kardamom `#5E6B3A`. Italienisch (nur angelegt): Terracotta `#B5562E`, Olive `#6B6B2F`, Leinen `#F3EDE2`, Espresso `#2A1E19`.
- Schriften: Fraunces (Display), Manrope (Text), Rubik Spray Paint (nur Wortmarke „Hidden Indian Kitchen“).
- Öffnungszeiten: täglich 11:30–14:30 und 17:00–22:30, Zeitzone `Europe/Berlin`.
- Telefon `0228 / 44 19 65` → `tel:+49228441965`; Mobil `0151 / 14 381 381`; E-Mail `info@sanmarino-bonn.de`; Adresse Königswinterer Straße 717, 53227 Bonn.
- Bestell-Links: `https://www.sanmarinobonn.com/`, `https://www.lieferando.de/speisekarte/san-marino-bonn`. Kostenlose Lieferung, Mindestbestellwert 15 €.
- Feature-Flags: `features.italian = false`, `features.reviews = false`. Leere Links (Google-Reservierung, Social, Liefergebiete) → Element wird nicht gerendert.
- WCAG 2.2 AA; `prefers-reduced-motion` und der Barrierefreiheits-Schalter schalten alle Animationen und Lenis ab.
- Lighthouse mobil ≥ 95 (alle Kategorien), LCP < 2,5 s.

## Review Focus

1. **Zeitgrenzen des Status-Badges:** genau 14:30, 17:00, 22:30, nach 22:30 und Sommer-/Winterzeit-Wechsel. Erwartet: um 22:30 „geschlossen, öffnet morgen 11:30“, um 14:30 „öffnet um 17:00“. → Tests in Task 2.
2. **Filter ohne Treffer:** z. B. „vegan möglich“ + „ohne G“ + „ohne H“. Erwartet: leere Kategorien verschwinden, Hinweis „Keine Gerichte passen …“ mit „Filter zurücksetzen“. → Tests in Task 3 und Task 9.
3. **Sprachwechsel auf Seiten ohne Gegenstück** (404, unbekannter Pfad, mit/ohne Slash am Ende). Erwartet: Wechsel auf die EN- bzw. DE-Startseite statt auf einen toten Link. → Tests in Task 4.
4. **Ohne JavaScript / vor der Hydration:** Die Speisekarte ist vollständig lesbar, und das Badge zeigt neutral die Zeiten, keinen erfundenen Status. → Prüfung in Task 13.
5. **Leere optionale Links:** Ohne Google-Reservierungslink und ohne Social-Links darf kein `href=""` und kein leerer Button im Export stehen. → Prüfung in Task 13.

---

### Task 1: Aufräumen und Werkzeuge

**Files:**
- Delete: `src/components/**`, `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/impressum/`, `src/app/favicon.ico`, `out.zip`, `public/{file,globe,next,vercel,window}.svg`
- Move: `public/images/FrontImage.jpg` → `public/photos/source/gastraum.jpg`, `public/images/EndImage.png` → `public/photos/source/ende.png`, `public/images/Speisekarte.pdf` → `public/downloads/speisekarte-san-marino.pdf`
- Modify: `package.json`, `next.config.ts`, `.gitignore`
- Create: `vitest.config.ts`, `src/lib/smoke.test.ts` (wird in Task 2 wieder gelöscht)

- [ ] **Step 1:** Install `npm i gsap lenis` and `npm i -D vitest sharp`. Add scripts `"test": "vitest run"`, `"images": "node scripts/optimize-images.mjs"`.
- [ ] **Step 2:** `vitest.config.ts` with `environment: 'node'`, alias `@` → `./src`, `include: ['src/**/*.test.ts']`.
- [ ] **Step 3:** `next.config.ts`: keep `output: 'export'`, `images.unoptimized: true`, add `trailingSlash: true`.
- [ ] **Step 4:** Delete and move the files listed above. Update the `source` field in `src/data/menu.de.json` to the new PDF path.
- [ ] **Step 5:** Smoke test `expect(1 + 1).toBe(2)`. Run `npm test`. Expected: 1 passed.
- [ ] **Step 6:** Commit `chore: remove old site, add gsap/lenis/vitest`.

(Build stays red until Task 4 adds layouts. That is expected.)

### Task 2: Site-Config und Öffnungszeiten-Logik

**Files:**
- Create: `src/config/site.ts`, `src/lib/opening-hours.ts`, `src/lib/opening-hours.test.ts`
- Delete: `src/lib/smoke.test.ts`

**Interfaces:**
- Produces:
  - `type WeekdayKey = 'mon'|'tue'|'wed'|'thu'|'fri'|'sat'|'sun'`
  - `type TimeWindow = { open: string; close: string }` ("HH:MM", close > open, no window past midnight)
  - `type OpeningHours = { timezone: 'Europe/Berlin'; weekly: Record<WeekdayKey, TimeWindow[]>; exceptions: Record<string /* YYYY-MM-DD */, TimeWindow[]> }` (an empty array means closed)
  - `type OpeningStatus = { state: 'open'; closesAt: string } | { state: 'opens-later-today'; opensAt: string } | { state: 'closed'; next: { weekday: WeekdayKey; isTomorrow: boolean; opensAt: string } | null }`
  - `getOpeningStatus(hours: OpeningHours, now: Date): OpeningStatus`
  - `windowsForDate(hours: OpeningHours, isoDate: string): TimeWindow[]` (an exception beats the weekly entry)
  - `site` (export const) with: `name`, `address {street, zip, city, mapsUrl}`, `phone {display, href}`, `mobile {display, href}`, `email`, `domain: 'https://sanmarino-bonn.de'`, `hours: OpeningHours`, `order {phone, ownShop, lieferando, minOrderEur: 15, freeDelivery: true, deliveryAreas: string[] (empty)}`, `reservation {googleUrl: ''}`, `social {instagram: '', facebook: '', google: ''}`, `features {italian: false, reviews: false}`, `seats: 90`, `since: 1991` (35 years in 2026), `priceRange: '€€'`
- [ ] **Step 1: Write the failing tests** in `opening-hours.test.ts`. Times are given as Berlin local time via a helper `berlin('2026-12-19T12:00')`, built with `new Date('2026-12-19T12:00:00+01:00')` in winter and `+02:00` in summer:
  - 12:00 → `{state:'open', closesAt:'14:30'}`
  - 14:30 → `{state:'opens-later-today', opensAt:'17:00'}` (close is exclusive)
  - 11:29 → `{state:'opens-later-today', opensAt:'11:30'}`
  - 22:30 → `{state:'closed', next:{weekday:'sun', isTomorrow:true, opensAt:'11:30'}}` (2026-12-19 is a Saturday)
  - Summer time: `2026-07-01T22:00+02:00` → open, closes 22:30
  - Exception `'2026-12-24': []`: on 12/24 at 12:00 → `{state:'closed', next:{weekday:'fri', isTomorrow:true, opensAt:'11:30'}}`
  - All 7 days with no windows → `{state:'closed', next:null}`
- [ ] **Step 2:** `npm test`. Expected: FAIL (module missing).
- [ ] **Step 3:** Implement. Get the Berlin date and time with `Intl.DateTimeFormat('en-CA', {timeZone, year, month, day, hour, minute, weekday, hourCycle:'h23'})`. Look for the next opening at most 7 days ahead.
- [ ] **Step 4:** `npm test`. Expected: all pass.
- [ ] **Step 5:** Commit `feat: site config and opening-hours logic`.

### Task 3: Speisekarten-Logik und englische Karte

**Files:**
- Create: `src/lib/menu.ts`, `src/lib/menu.test.ts`, `src/data/menu.en.json`

**Interfaces:**
- Consumes: `src/data/menu.de.json` (existing format: `meta`, `allergens`, `categories[].items[]`)
- Produces:
  - `type Locale = 'de'|'en'` (exported from `src/i18n/locale.ts`, created here)
  - `type AllergenCode = 'A'|…|'N'`; `type Spice = 'mild'|'pikant'|'scharf'`
  - `type MenuItem = { nr: string; name: string; description: string; price: number; allergens: AllergenCode[]; vegetarian?: boolean; vegan?: boolean; veganPossible?: boolean; spice?: Spice; signature?: boolean; size?: string; note?: string }`
  - `type MenuCategory = { id: string; cuisine: 'indian'|'italian'; title: string; subtitle?: string; items: MenuItem[] }`
  - `type Menu = { meta: {...}; allergens: Record<AllergenCode,string>; categories: MenuCategory[] }`
  - `type MenuFilter = { vegetarian: boolean; veganPossible: boolean; excludeAllergens: AllergenCode[] }`
  - `getMenu(locale: Locale): Menu` (in the export, `categories` contains only `cuisine:'indian'` while `site.features.italian` is false)
  - `filterMenu(categories: MenuCategory[], f: MenuFilter): MenuCategory[]`
  - `formatPrice(price: number, locale: Locale): string`
- [ ] **Step 1:** Create `menu.en.json` with the same categories and `nr` values. Keep `name`. Translate `title`, `subtitle`, `description`, `meta.*Note` and `allergens` to English. `meta.openQuestions` stays German.
- [ ] **Step 2: Write the failing tests:**
  - `formatPrice(15.9,'de') === '15,90\u00a0€'`, `formatPrice(15.9,'en') === '€15.90'` (`en-GB`)
  - `vegetarian:true` → contains `500`, not `550`; `vegan` items (`501`) count as vegetarian
  - `veganPossible:true` → exactly `450, 455, 501, 509, 512, 513, 516, 616` (vegan counts too)
  - `excludeAllergens:['G']` → no item with G; category `getraenke` disappears completely
  - `veganPossible + excludeAllergens ['G','H']` → only items without G/H; empty categories removed
  - Consistency: the set of `nr` values is the same in `menu.de.json` and `menu.en.json`, and every allergen code used is in `allergens`
- [ ] **Step 3:** `npm test`. Expected: FAIL.
- [ ] **Step 4:** Implement. `formatPrice` via `Intl.NumberFormat(locale==='de'?'de-DE':'en-GB',{style:'currency',currency:'EUR'})`.
- [ ] **Step 5:** `npm test`. Expected: PASS.
- [ ] **Step 6:** Commit `feat: menu logic and English menu`.

### Task 4: i18n, Routen und Root-Layouts

**Files:**
- Create: `src/i18n/routes.ts`, `src/i18n/routes.test.ts`, `src/i18n/de.ts`, `src/i18n/en.ts`, `src/i18n/index.ts`, `src/app/(de)/layout.tsx`, `src/app/(de)/page.tsx` (temporary: heading only), `src/app/en/layout.tsx`, `src/app/en/page.tsx` (temporary), `src/app/global-not-found.tsx`

**Interfaces:**
- Produces:
  - `routes = { home:{de:'/',en:'/en/'}, menu:{de:'/speisekarte/',en:'/en/menu/'}, order:{de:'/bestellen/',en:'/en/order/'}, reserve:{de:'/reservieren/',en:'/en/reserve/'}, celebrations:{de:'/feiern/',en:'/en/celebrations/'}, contact:{de:'/kontakt/',en:'/en/contact/'}, legal:{de:'/impressum/',en:'/en/legal-notice/'}, privacy:{de:'/datenschutz/',en:'/en/privacy/'} } as const`
  - `type RouteKey = keyof typeof routes`
  - `href(key: RouteKey, locale: Locale): string`
  - `routeKeyForPath(pathname: string): RouteKey | null` (works with or without a trailing slash)
  - `alternatePath(pathname: string, target: Locale): string` (falls back to `routes.home[target]`)
  - `type Dictionary` (shape of `de`; `en` uses `satisfies Dictionary`) with at least `nav.*`, `cta.{call,menu,reserve,order}`, `status.{open,opensAt,closedOpens,tomorrow,neutral}`, `a11y.*`, `menu.{filters,vegetarian,veganPossible,without,noResults,reset,download,houseFavourite,allergenLegend}`, `footer.*`, `weekdays`
  - `getDictionary(locale: Locale): Dictionary`
  - Root layouts render `<html lang>` and `<body>`, and load the fonts via CSS variables `--font-display`, `--font-text`, `--font-brand` (wired up in Task 5)
- [ ] **Step 1: Failing tests** for `routes.test.ts`: `alternatePath('/speisekarte/','en') === '/en/menu/'`, `alternatePath('/speisekarte','en') === '/en/menu/'`, `alternatePath('/en/order/','de') === '/bestellen/'`, `alternatePath('/gibtsnicht/','en') === '/en/'`, `routeKeyForPath('/en') === 'home'`.
- [ ] **Step 2:** `npm test`. Expected: FAIL. Implement. `npm test`. Expected: PASS.
- [ ] **Step 3:** Create the layouts and temporary pages. Use `global-not-found.tsx` (with `experimental.globalNotFound: true` in `next.config.ts` if Next 16 still needs it).
- [ ] **Step 4:** `npm run build`. Expected: success, `out/index.html` has `lang="de"`, `out/en/index.html` has `lang="en"`, `out/404.html` exists. **If the 404 or the multiple root layouts break the export:** switch to one root layout `src/app/layout.tsx` with `lang="de"` and put `lang="en"` on the wrapper in `src/app/en/layout.tsx` (the spec's fallback). Note the decision in the commit message.
- [ ] **Step 5:** Commit `feat: i18n routes and locale layouts`.

### Task 5: Theme, Schriften und Barrierefreiheits-Menü

**Files:**
- Create: `src/app/globals.css` (new), `src/lib/fonts.ts`, `src/lib/a11y.ts`, `src/lib/a11y.test.ts`, `src/components/A11yScript.tsx`, `src/components/A11yMenu.tsx`
- Modify: both root layouts (fonts, `data-cuisine="indian"`, `<A11yScript/>` in `<head>`)

**Interfaces:**
- Produces:
  - CSS tokens `--c-bg, --c-fg, --c-primary, --c-accent, --c-green, --c-muted` per `[data-cuisine]`, plus a `[data-contrast="high"]` override (black/white/dark garnet). Tailwind `@theme` maps them to `bg-bg`, `text-fg`, `bg-primary` etc.
  - `type A11yPrefs = { fontScale: 0|1|2; contrast: boolean; reduceMotion: boolean; readable: boolean }`
  - `parseA11yPrefs(raw: string | null): A11yPrefs` (defaults to `{0,false,false,false}` for invalid input)
  - `applyA11yPrefs(el: HTMLElement, p: A11yPrefs): void` sets `data-font-scale`, `data-contrast`, `data-motion="reduce"`, `data-readable`
  - localStorage key `sm-a11y`
  - `prefersReducedMotion(): boolean` (media query OR `html[data-motion="reduce"]`)
- [ ] **Step 1: Failing tests:** `parseA11yPrefs(null)` → defaults; `parseA11yPrefs('{"fontScale":2,"contrast":true}')` → fontScale 2, contrast true, everything else false; `parseA11yPrefs('kaputt')` → defaults; `fontScale: 7` → 0.
- [ ] **Step 2:** `npm test`. Expected: FAIL. Implement. `npm test`. Expected: PASS.
- [ ] **Step 3:** `A11yScript` is an inline `<script>` that runs `parseA11yPrefs` + `applyA11yPrefs` before the first paint (logic as a small IIFE string, no import at runtime). `A11yMenu` is a dialog (button `aria-expanded`, focus trap, Esc closes) with 4 controls and a "Zurücksetzen" button. Font scales 100/112.5/125 % on `html`.
- [ ] **Step 4:** `npm run build`. Expected: success. Commit `feat: theme tokens, fonts, accessibility menu`.

### Task 6: Seitenrahmen – Header, Footer, Aktionsleiste, Wortmarke, Status-Badge

**Files:**
- Create: `src/components/BrandLockup.tsx`, `Header.tsx`, `NavOverlay.tsx`, `LanguageSwitch.tsx`, `Footer.tsx`, `ActionBar.tsx`, `StatusBadge.tsx`, `SkipLink.tsx`, `src/components/SiteShell.tsx`
- Modify: both root layouts use `<SiteShell locale>`

**Interfaces:**
- Consumes: `site`, `getOpeningStatus`, `getDictionary`, `href`, `alternatePath`
- Produces: `<SiteShell locale={Locale}>{children}</SiteShell>`, `<StatusBadge locale />`, `<BrandLockup size="sm"|"lg" />`
- [ ] **Step 1:** `BrandLockup`: "San Marino" (Fraunces) · large "×" · "Hidden Indian Kitchen" (Rubik Spray Paint). If `public/brand/san-marino.svg` / `hidden-indian-kitchen.svg` exist (checked at build time via `fs.existsSync`), use the images instead.
- [ ] **Step 2:** `StatusBadge` is a client component. The SSR/first render shows `dict.status.neutral` ("Täglich 11:30–14:30 & 17:00–22:30", generated from `site.hours`). After mount it uses `getOpeningStatus`, updates every 60 s, and wraps the text in `aria-live="polite"`.
- [ ] **Step 3:** Header with nav (6 entries in `routes` order), language switch via `usePathname` + `alternatePath`, A11y button. Below 768 px: burger → `NavOverlay` (full screen, focus trap, Esc). `ActionBar` is `fixed bottom-0`, below 768 px only, with `tel:` · menu · reserve. `body` gets `padding-bottom` equal to the bar height on mobile.
- [ ] **Step 4:** Footer: address, hours (all windows from `site.hours`), phone, email, social links only when set, legal links.
- [ ] **Step 5:** `npm run build && npx serve out`, check in the browser at 375 px and 1280 px: the badge switches after hydration, the language switch keeps the page, Tab order makes sense. Commit `feat: site shell, brand lockup, status badge`.

### Task 7: Bewegung – Lenis, Mandala, Einblenden

**Files:**
- Create: `src/components/motion/SmoothScroll.tsx`, `src/components/motion/Mandala.tsx`, `src/components/motion/Reveal.tsx`
- Modify: `SiteShell.tsx` (wraps in `SmoothScroll`)

**Interfaces:**
- Consumes: `prefersReducedMotion()`
- Produces: `<Mandala variant="divider"|"corner" className? />` (own SVG line drawing, `stroke="currentColor"`, `aria-hidden`), `<Reveal as? delay?>`
- [ ] **Step 1:** `SmoothScroll` starts Lenis only when `!prefersReducedMotion()`, couples it to `ScrollTrigger.update` and stops on unmount and when the A11y switch changes (listen to the `MutationObserver` on `html[data-motion]`).
- [ ] **Step 2:** `Mandala` registers `DrawSVGPlugin` + `ScrollTrigger` and draws its paths once from 0 % to 100 % when it enters the viewport. With reduced motion it is drawn fully straight away. `Reveal`: opacity/translateY 16 px, once, same rule.
- [ ] **Step 3:** Build, check in the browser: animations run; with OS reduced motion and the A11y switch, everything is static immediately, no scroll jump. Commit `feat: motion primitives with reduced-motion support`.

### Task 8: Bild-Pipeline

**Files:**
- Create: `scripts/optimize-images.mjs`, generated files under `public/photos/` (committed), `src/lib/photos.ts`, `src/components/Photo.tsx`

**Interfaces:**
- Produces: `photos.gastraum` / `photos.ende` = `{ src: string; srcSet: { avif: string; webp: string }; width: number; height: number }`; `<Photo photo={…} alt="…" sizes="…" priority? />` renders `<picture>` with AVIF/WebP `srcset` and `loading`/`fetchpriority`.
- [ ] **Step 1:** The script reads `public/photos/source/*`, writes `{name}-{640,1280,1920}.{avif,webp}` plus `og-image.jpg` (1200×630 from `gastraum`) and writes `src/lib/photos.generated.json` with the dimensions. `photos.ts` reads that JSON.
- [ ] **Step 2:** `npm run images`. Expected: files exist, the 1280 WebP of `gastraum` is < 250 KB. Commit `feat: image pipeline and photo component`.

### Task 9: Speisekarte

**Files:**
- Create: `src/views/MenuView.tsx`, `src/components/menu/MenuBrowser.tsx` (client), `MenuCategoryNav.tsx`, `MenuFilters.tsx`, `MenuItemRow.tsx`, `AllergenLegend.tsx`, `src/app/(de)/speisekarte/page.tsx`, `src/app/en/menu/page.tsx`

**Interfaces:**
- Consumes: `getMenu`, `filterMenu`, `formatPrice`, `MenuFilter`, `getDictionary`
- Produces: `<MenuView locale />`
- [ ] **Step 1:** The server renders the full menu as HTML (all categories, all dishes). `MenuBrowser` filters only on the client (progressive: without JS everything is visible).
- [ ] **Step 2:** The sticky chip bar jumps to `#cat-{id}` and the active chip follows the scroll position. The filter toggles "Vegetarisch", "Vegan möglich" and the "Ohne …" multi-select A–N show the hit count. Empty state: `dict.menu.noResults` + a "Filter zurücksetzen" button.
- [ ] **Step 3:** Each row shows nr, name, description, price, allergen letters (`<abbr title>`), icons for vegetarian / vegan possible / spice, and a "Hausfavorit" badge when `signature`. The category subtitle shows under the heading, `meta.priceNote` + `meta.disclaimer` under the menu, and a PDF download button pointing to `/downloads/speisekarte-san-marino.pdf`.
- [ ] **Step 4:** Build, check in the browser: "Vegan möglich" shows 8 dishes; "Vegan möglich" + "Ohne G" + "Ohne H" shows the empty state where it applies; reset works; usable with the keyboard; the EN page shows English descriptions and € prices in en format. Commit `feat: interactive menu page`.

### Task 10: Startseite

**Files:**
- Create: `src/views/HomeView.tsx`, `src/components/home/{Hero,Intro,Highlights,OrderWays,CelebrationsTeaser,VisitInfo}.tsx`
- Modify: `src/app/(de)/page.tsx`, `src/app/en/page.tsx`

**Interfaces:**
- Consumes: `BrandLockup`, `StatusBadge`, `Photo`, `Mandala`, `Reveal`, `getMenu`, `site`, `href`
- Produces: `<HomeView locale />`, `<OrderWays locale variant="teaser"|"full" />` (reused in Task 11)
- [ ] **Step 1:** Hero: `BrandLockup size="lg"`, one-line promise (e.g. "Nordindische Küche aus dem Tandoor – seit 35 Jahren in Bonn-Oberkassel"), `StatusBadge`, three CTAs (primary: call `tel:`; then menu, reserve), `gastraum` with `priority` as the LCP image.
- [ ] **Step 2:** Intro (35 years, the chef from Punjab with his own station, 90 seats, bowling alley) with the `Mandala` divider; Highlights = Butter Chicken (`signature`) + 550/601/504/455 from the menu with price, linking to the menu; `OrderWays` in the order phone → sanmarinobonn.com → Lieferando → pick-up; celebrations teaser; `VisitInfo` (hours, address, "Route planen" → `site.address.mapsUrl`, `target="_blank" rel="noopener"`).
- [ ] **Step 3:** Build, check in the browser at 375/1280 px. Commit `feat: home page`.

### Task 11: Bestellen, Reservieren, Feiern, Kontakt

**Files:**
- Create: `src/views/{OrderView,ReserveView,CelebrationsView,ContactView}.tsx`, `src/components/ReservationOptions.tsx`, routes `src/app/(de)/{bestellen,reservieren,feiern,kontakt}/page.tsx` and `src/app/en/{order,reserve,celebrations,contact}/page.tsx`

**Interfaces:**
- Consumes: `OrderWays`, `site`, `getDictionary`
- Produces: `<ReservationOptions locale />` (a self-contained component; Phase 2 replaces it)
- [ ] **Step 1:** Order: `OrderWays variant="full"` + "Kostenlose Lieferung, Mindestbestellwert 15 €"; the delivery-area list renders only when `site.order.deliveryAreas.length > 0`.
- [ ] **Step 2:** Reserve: `ReservationOptions` = phone (large) + Google button only when `site.reservation.googleUrl` is set, plus notes for groups (from 10 people, call) and the bowling alley.
- [ ] **Step 3:** Celebrations: sections for family celebrations, funeral receptions, company dinners, bowling alley, terrace/glass house ("bald"), catering & party service (Indian and Italian); CTA call + `mailto:` with the subject "Anfrage Feier".
- [ ] **Step 4:** Contact: address, phone, mobile, email, hours, "Route planen", a note on parking/public transport as a placeholder text from `dict` (still to be confirmed by the owner).
- [ ] **Step 5:** Build, browser check. Commit `feat: order, reserve, celebrations, contact pages`.

### Task 12: Impressum, Datenschutz, 404

**Files:**
- Create: `src/views/{LegalView,PrivacyView,NotFoundView}.tsx`, routes `src/app/(de)/{impressum,datenschutz}/page.tsx`, `src/app/en/{legal-notice,privacy}/page.tsx`; modify `src/app/global-not-found.tsx` (or the fallback from Task 4)
- Modify: `src/config/site.ts` → `legal { ownerName: '', legalForm: '', vatId: '', responsible: '' }`
- [ ] **Step 1:** Legal notice under § 5 DDG from `site` + `site.legal`. Empty fields render as a visible marker `[fehlt: Inhabername]` with the class `legal-missing` (red border).
- [ ] **Step 2:** Privacy policy for a static site: controller, hosting/server logs (provider as a placeholder until hosting is decided), no cookies/tracking, locally served fonts, external links (sanmarinobonn.com, Lieferando, Google), rights of data subjects, supervisory authority NRW (LDI NRW). EN versions as translations with the note "German version prevails".
- [ ] **Step 3:** 404 in DE and EN (one bilingual page is fine) with links to home, menu and phone.
- [ ] **Step 4:** Build, check that `out/impressum/index.html` contains `legal-missing`. Commit `feat: legal pages and 404`.

### Task 13: SEO und Abnahme

**Files:**
- Create: `src/lib/seo.ts`, `src/lib/seo.test.ts`, `src/components/RestaurantJsonLd.tsx`, `src/app/(de)/sitemap.ts` (or `src/app/sitemap.ts`, depending on the layout decision), `src/app/robots.ts`, `src/app/icon.svg`
- Modify: every `page.tsx` (`generateMetadata` via `pageMetadata`)

**Interfaces:**
- Produces:
  - `pageMetadata(key: RouteKey, locale: Locale): Metadata`: title "… | San Marino Bonn", description, `alternates.canonical`, `alternates.languages {de, en, 'x-default': de}`, OpenGraph with `/photos/og-image.jpg`
  - `restaurantJsonLd(locale: Locale): object` with `@type: 'Restaurant'`, address, telephone, `openingHoursSpecification` (from `site.hours.weekly`), `servesCuisine: ['Indian']` (+`'Italian'` only when the flag is on), `hasMenu`, `priceRange`, `acceptsReservations: true`
- [ ] **Step 1: Failing tests:** `restaurantJsonLd('de').openingHoursSpecification` has 14 entries (7 days × 2 windows) with `opens:'11:30'`, `closes:'14:30'`; `servesCuisine` is `['Indian']`; `pageMetadata('menu','en').alternates.canonical === 'https://sanmarino-bonn.de/en/menu/'`.
- [ ] **Step 2:** `npm test`. Expected: FAIL. Implement. `npm test`. Expected: PASS.
- [ ] **Step 3:** Wire up the JSON-LD on both home pages, plus sitemap (all 16 URLs), robots and icon (monogram "SM×").
- [ ] **Step 4: Acceptance checks:**
  - `npm test && npm run lint && npm run build`. Expected: everything green.
  - `grep -L 'Butter Chicken' out/speisekarte/index.html` prints nothing (the dish is in the static HTML).
  - `grep -o 'href=""' -r out | wc -l` → `0`.
  - `out/index.html` contains the neutral hours text, not "Jetzt geöffnet".
  - `grep -r "fonts.googleapis\|unsplash" out | wc -l` → `0`.
  - `npx serve out`, then in the browser: all 16 pages, 375 px and 1280 px, keyboard only, OS reduced motion, A11y menu (all 4 switches), language switch on every page.
  - Lighthouse mobile on `/`, `/speisekarte/` and `/en/`: ≥ 95 in all four categories. Fix anything below that.
- [ ] **Step 5:** Commit `feat: SEO metadata, JSON-LD, sitemap; stage A complete`.
