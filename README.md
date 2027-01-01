# Srushti Paryatan

Travel website for Srushti Paryatan, New Panvel. English and Marathi. Plain HTML, CSS and JavaScript, no build step.

## Pages

- `index.html`: Home
- `tours.html`: Tours & Services (state wise, day wise, country wise)
- `blog.html` and `blog-*.html`: Blog
- `contact.html`: enquiry form (WhatsApp, email, PDF)
- `credits.html`: photo credits (required by the photo licences)

## Editing

- **Phone, email, WhatsApp number:** `js/config.js`. The PDF footer in `contact.html` and the `noscript` line in `tours.html` repeat them.
- **Marathi:** next to the English in the HTML, in `data-mr="..."`. Attributes use `data-mr-placeholder`, `data-mr-alt` and so on.
- **After changing any CSS or JS:** change the `?v=` number on the style and script links in every HTML page, so browsers load the new files.
- **States and countries:** `js/tours-data.js`.
- **Tour packages:** `js/packages-data.js`. The comment at the top explains the fields.

## Before going live

- Replace the placeholder reviews on the home page, or remove the section.
- Have the client proofread the Marathi.
- Add the client's remaining packages (Andaman and Himachal are in) and confirm the country list.

## How to open

Serve the folder with any static server, for example `python -m http.server 5510`.
