# Kamil Szymczycha — IT Specialist

A light, single-page portfolio built as a Windows 11–style Fluent app window.
Plain HTML, CSS and JavaScript — no build step, no dependencies.

**Features**

- Desktop-style Mica/Acrylic window, azure accents, soft elevation and rounded surfaces
- Two-column hero with a custom inline IT topology illustration
- Four competence cards, a services list and a contact footer
- PL/EN language switch with persisted preference
- Light/dark theme toggle
- High-contrast mode and adjustable text size (`Aa`)
- Responsive layout for desktop, tablet and mobile
- WCAG 2.1-oriented semantics, focus states and reduced-motion support
- Downloadable EN/PL CV profile sheets

**Contents**

- `index.html` — the page
- `assets/styles/main.css` — Fluent design tokens, layout and themes
- `assets/scripts/main.js` — language, theme, contrast, text size
- `assets/cv/` — generated EN/PL CV PDFs
- `assets/fonts/` — self-hosted Inter variable font
- `assets/icons/` — favicons
- `assets/images/og.png` — social preview image

## Local preview

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Deployed automatically by GitHub Pages from the `master` branch.
