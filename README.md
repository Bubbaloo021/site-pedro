# Pedro Duarte: personal website

My portfolio and services website, in **English and Portuguese**: projects at their real stage, services, pricing, how I work and a form to start a project.

**Live:** https://bubbaloo021.github.io/site-pedro/ (force a language with `?lang=en` or `?lang=pt`)

## Two languages

- The page is written in Portuguese in `index.html`; the English texts live in `assets/js/en.js`.
- **Detection:** `?lang=` in the address, then the choice saved in this browser, then the browser language (Portuguese opens in Portuguese, anything else in English).
- **EN / PT button** in the menu switches language and keeps the section you were on.
- Project cards and the details window are filled from the same project data (`PROJETOS` in `site.js` for Portuguese, `projetos` in `en.js` for English), so a new project is one block in each file plus its card in `index.html`.
- Form error messages follow the page language.

## Stack

- Semantic HTML5
- CSS3 with variables, Grid and Flexbox, dark purple palette
- Plain JavaScript, no libraries: language, mobile menu, slot-machine logo and project details window
- Contact form powered by [Lead Capture](assets/js/lead-capture.js), which sends each lead to a Google Sheet and an email alert

## Page structure

- Sticky header with the slot-machine logo that spells BUBBA (Pedro Limeira underneath) and the menu (a button on phones)
- Hero with a call to action
- Projects: featured cards, all projects grid and a details window per project
- Lab
- What I do: presence, lead capture and automation
- Pricing in 4 levels
- How I work, in 4 steps
- Start a project: form with project type, budget and timeline
- Footer

## Files

- `index.html`: content and structure (Portuguese)
- `assets/css/style.css`: colors, styles and responsive layout (palette at the top)
- `assets/js/site.js`: language, menu, footer year and project details (Portuguese project data)
- `assets/js/en.js`: every English text and the English project data
- `assets/js/lead-capture.js`: form validation and submission
- `assets/img/`: project images and favicon

## Running it

Static site, no install or build step. Open `index.html` in a browser or run `python -m http.server 8092` in the folder.

## Tested

- Chromium at 1280 px and 375 px, in both languages, with no JavaScript errors and no horizontal scroll.
- Mobile menu, details window, form error messages, full submission and thank-you message.
- Real test on 2026-12-01: a message sent through the form became a row in the Google Sheet and arrived as a "New lead" email.

---

**Em português:** site pessoal com projetos, serviços, preços e formulário. Abre em português para navegadores em português e em inglês para os demais; o botão EN / PT do menu troca o idioma. Os textos em português ficam no `index.html` e no `site.js`; os em inglês, no `assets/js/en.js`.
