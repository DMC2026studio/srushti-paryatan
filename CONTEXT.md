# Shrushti Prayatan — project context

Use this file to resume work. Do not invent prices, reviews, phone, email, or addresses.

**Updated:** 13 Dec 2026  
**Studio:** DMC Creatives Studio (`DMC2026studio`)  
**Local folder:** `C:\Users\FPIN\Desktop\Srushti Paryatan`

## Status

Client **preview** of a 3-page static travel site. Direction is locked enough to show; it is **not** production-ready. Client was sent a preview message asking if they like the direction before proceeding.

| | URL |
|---|---|
| Live preview | https://dmc2026studio.github.io/srushti-paryatan/ |
| GitHub | https://github.com/DMC2026studio/srushti-paryatan |
| Remote | `origin` → `https://github.com/DMC2026studio/srushti-paryatan.git` (`main`) |

GitHub CLI account for this repo: **DMC2026studio** (also logged in: `hexiqonsolutions` — do not push this client there).

## Client / brand

- Legal-ish English name used in copy: **Shrushti Prayatan**
- Header / visual name: **Srushti Paryatan**
- **Marathi removed from the site (13 Dec 2026, client request).** Site is English-only. Do not re-add Devanagari text or fonts unless asked.
- Tagline: Travel planned around you / Your Journey. Our Planning. Unforgettable Memories.
- Location: Navi Mumbai, Maharashtra, India
- Claims used (from brief, keep unless client changes): 4+ years, 100+ group trips
- Category: Travel & Tourism — Maharashtra Devdarshan, India pilgrimage, group, couple, international, customized
- **No fake prices.** Budget cards are stay *styles* only (Budget / Standard / Premium / Luxury).
- **No fake testimonials.** Review cards are labelled placeholders.

Spelling is mixed on purpose from the brief vs logo: keep header as `Srushti Paryatan`, body/SEO as `Shrushti Prayatan` until the client picks one.

## Stack

Vanilla **HTML / CSS / JS**. No build step, no framework.

```
index.html          Home
tours.html          Tours & Services (6 blocks)
contact.html        Inquiry + WhatsApp + map placeholder
css/styles.css      All styles + tokens
js/config.js        window.SITE + window.whatsappUrl()
js/main.js          WhatsApp hrefs, header scroll/menu, form fake-success, year, reveal
assets/logo.png     SP monogram (favicon too) — PNG still has a baked black background
.gitignore          .env, logs, design-system/
design-system/      Local notes only; not in git
CONTEXT.md          This file
README.md           Short go-live checklist
```

Scripts load as: `js/config.js` then `js/main.js`. WhatsApp links use `[data-whatsapp]`. Contact fields use `[data-phone]`, `[data-email]`, `[data-address]`, `[data-hours]`, `[data-whatsapp-number]`.

Inquiry form **does not send email**. Submit hides the form and shows success; WhatsApp is the real CTA.

## Design tokens (from logo)

```
--forest:      #0a4548
--forest-deep: #062e31
--teal:        #1b8a7a
--gold:        #c4a24a
--gold-soft:   #e6d7a2
--cream:       #f7f4ee
--paper:       #fbfaf6
--ink:         #1a2a28
--whatsapp:    #128c4b
```

Extra tokens: `--gold-ink #8a6a1c` (gold *text* on light backgrounds, passes AA; plain `--gold` only on dark or decorative), `--teal-ink #146b5f`, 8-pt spacing `--s-1`…`--s-8`, radii `--r-sm/md/lg`.

Fonts (Google): **Playfair Display** headings, **Manrope** body. CSS vars: `--serif`, `--sans`.

Section headers use `.eyebrow` (uppercase label with a gold rule; `.eyebrow-light` on dark) instead of the old `.gold-line` + Marathi line.

Feel: premium Maharashtrian tourism, forest + gold + cream. No neon, no gold overload, no emoji icons, no catalogue prices.

## Page map

**Header (all pages):** logo + `Srushti Paryatan` | Home | Tours & Services | Contact | WhatsApp. Fixed, transparent over hero; `.is-scrolled` / `.is-open` cream blur. Do **not** add “Navi Mumbai” in the header brand.

**Home (`index.html`)**
1. Hero — eyebrow, English H1, lead, Explore / WhatsApp, then an inline facts row (4+ years · 100+ group trips · Maharashtra · India · International). Left-aligned. No overlapping mini-cards.
2. Place ticker — CSS marquee, English names in Playfair italic with gold diamond separators; two `<ul>`s (second `aria-hidden`) for the loop; pauses on hover.
3. About — cruise image with Unsplash fallback, check-icon list.
4. Stats strip — 4+ years / 100+ group trips / 6 ways to travel / 4 stay styles, centered.
5. Six overlay **photo-cards** (`.card-tag` + title + button): Maharashtra Devdarshan (Jyotiba), India Devdarshan, Group, Couple, International (Eiffel), Customized (Goa). CTA on cards: “Discover Now”, not Enquire on every card.
6. Budget — 4 cream cards; Luxury is featured gold.
7. Destinations — Maharashtra, Rajasthan, Kashmir, Kerala, Himachal, International (ideas only).
8. Benefits — 6 cards, text centered.
9. Reviews — 3 placeholders.
10. CTA band + footer + floating WhatsApp.

**Tours:** six `service-block`s with ids `#maharashtra` `#india` `#group` `#couple` `#international` `#custom`. Jyotiba for Maharashtra, Goa for custom, Eiffel for international.

**Contact:** form, WhatsApp, map iframe from `SITE.mapEmbed`.

## Config placeholders (`js/config.js`)

Replace before go-live:

- `whatsappNumber`: currently `91XXXXXXXXXX` (digits + country code, no +)
- `phone`, `email`, `address`, `hours`
- `instagram`, `facebook`, `youtube` (`#`)
- `mapEmbed`

## Known issues / do not “fix” blindly

1. **`assets/logo.png` has an opaque black background in the file.** CSS must not add another black plate or `mix-blend-mode: screen` (that washed it out). Client must re-export a **transparent PNG** and overwrite `assets/logo.png`.
2. Many Unsplash IDs 404. Pattern: Wikimedia or working Unsplash + `onerror` fallback. Classes `.photo-card-eiffel`, `.photo-card-goa`, `.photo-card-jyotiba`, `.photo-card-ghat`, `.photo-card-hawa` exist for CSS background-image backups.
3. Contact form is client-side only.
4. `design-system/MASTER.md` still says Cormorant/Outfit — **outdated**. Live fonts are Playfair / Manrope.
5. `.reveal` only hides content when JS adds `html.js` (main.js), so no-JS still shows everything.
6. Tours page hero image (Unsplash `photo-1524492412937…`) does not load — needs a replacement. Group tour image on tours.html is a non-India desert road; swap for a client photo.
7. Local preview: `.claude/launch.json` serves the folder at http://localhost:5510 (`python -m http.server`).

## Decisions already made (client-driven)

- Work only in this folder; 3 pages only for preview.
- Transparent navbar over hero.
- Overlay photo cards (ticket-plan style).
- Hero text left-aligned with logo/brand, not centered under the full viewport.
- Header shows business name, not city.
- ~~Marathi on headlines~~ → removed 13 Dec 2026; English-only.
- Ticker sits **below the hero**.
- Stats centered; benefit cards centered.
- No “Enquire” on every homepage card.
- No repeating mini service cards on the hero.
- WhatsApp is the primary lead channel.

## Next when client says proceed

1. Real WhatsApp number, phone, email, address, hours, socials.
2. Transparent logo PNG.
3. Real testimonials (or remove the section).
4. Client photos preferred over stock (Jyotiba, groups, Goa, etc.).
5. Confirm English spelling: Shrushti vs Srushti, Prayatan vs Paryatan.
6. If they want a real inquiry backend, add it then — not before.
7. Push to `main` under **DMC2026studio** so Pages stays in sync: https://dmc2026studio.github.io/srushti-paryatan/

## How to run

Open `index.html`, or serve the folder as static files. GitHub Pages serves from `main` `/`.
