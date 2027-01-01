# Srushti Paryatan: project context

Use this file to resume work. Do not invent prices, reviews, itineraries or addresses.

**Updated:** 31 Dec 2026
**Studio:** DMC Creatives Studio (`DMC2026studio`)
**Local folder:** `C:\Users\FPIN\Desktop\Srushti Paryatan`

| | URL |
|---|---|
| Live preview | https://dmc2026studio.github.io/srushti-paryatan/ |
| GitHub | https://github.com/DMC2026studio/srushti-paryatan |

GitHub CLI account for this repo: **DMC2026studio** (also logged in: `hexiqonsolutions`; do not push this client there).

## Client brief applied 31 Dec 2026

- Name is **Srushti Paryatan** everywhere. Marathi is back: caption `एक अनुभव... सृष्टी विविधतेचा...` under the name, plus an EN / मराठी switch.
- Palette from the client: teal `0,77,86`, emerald `58,168,73`, turquoise `32,178,170`, amber `212,143,24`, off-white `248,248,246`. `--teal-ink` and `--gold-ink` are darker versions for text on light backgrounds.
- "100+ group trips" removed; "Expertise in Customization" instead.
- About, Vision, Mission and Our Focus are the client's own wording. Do not add claims.
- "Where Would You Like To Go?" moved from Home to Tours.
- Tours: Domestic (State wise / Day wise) and International (country wise). Andaman (6) and Himachal (6) packages added 1 Jan 2027 from client PDFs, in our own short wording without superlatives; add more in `js/packages-data.js`.
- The country list was not in the brief. It is our suggestion until the client confirms.
- Enquiry goes by WhatsApp **and** email. The site has no server: each opens prefilled and the visitor presses send.
- PDF leaves out name, mobile and email. It uses browser print so Marathi renders correctly.
- No business hours. No walk-in office: the map shows the area only.

## Files

```
js/config.js      contact details
js/tours-data.js  states, countries
js/packages-data.js  tour packages, inclusions
js/main.js        language switch, contact links, header
js/tours.js       tour finder tabs
js/enquiry.js     form, WhatsApp / email, PDF
css/styles.css    tokens and all styles
gbp-kit/          Google Business Profile material (not part of the site)
```

## Open items

1. Itineraries, country list and Marathi proofreading from the client.
2. Real reviews (the home page cards are labelled placeholders).
3. Client photos preferred over stock. Place photos are hotlinked from Wikimedia Commons and must stay credited in `credits.html`.
4. Automatic email delivery would need a form service or a server.

## How to run

Open `index.html`, or serve the folder as static files. GitHub Pages serves from `main` `/`.
