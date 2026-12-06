# Soumik Shanto Mondol · Personal Academic Website

A classic editorial, accessible, static GitHub Pages website. Warm Ivory & Ink with a persistent light/dark toggle.

## What is included
- `index.html` — page structure, biography, contact details, SEO, verification tag, Tolkien quotation.
- `css/style.css` — editorial styling and responsive design.
- `js/content.js` — **edit this file** for new publications and chronological updates.
- `js/main.js` — rendering, safe link handling, theme switching, navigation.
- `assets/profile.jpg` — approved personal portrait.
- `assets/Soumik_Shanto_Mondol_CV.pdf` — public CV; replace this file to update it.
- `robots.txt` and `sitemap.xml` — existing SEO endpoints retained.

## Add a publication
Open `js/content.js` and add an object to the beginning of the `publications` array, using the existing examples: `year`, `type`, `title`, `authors`, `venue`, and `links` (each link has a `label` and an `https://` `url`).

## Add a note
Add `{date:'Dec 2026', text:'...'} ` at the start of the `updates` array. Optionally add a `link` URL. The newest six notes are shown initially; older entries are expandable. Change `visibleUpdateCount` to adjust that number.

## Privacy and publication policy
Only discuss public, published, or completed research. Do not publish ongoing architectures, datasets, experimental methods, private collaborators' plans, personal phone number, or private contact data. Remember that the linked CV itself is public.

## Deploy
GitHub Pages serves the root `index.html` from `main`. Files are static; no bundler is required. Review changes on the `editorial-redesign-2026` branch, then merge the pull request when satisfied. Preserve the Google Search Console meta tag in `<head>`.

## Colors
Light: `#f7f5f0` / `#242424`. Dark: `#191919` / `#eeeae3`. Typography: Newsreader with Georgia fallback and DM Sans with system font fallback.
