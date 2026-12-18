# My personal website

### [kszymczycha.github.io](https://kszymczycha.github.io/)

A very small, static personal site with a Fluent-inspired design — built with
plain HTML, CSS and a little JavaScript. No build step, no dependencies.

The layout is designed to fit a single viewport, with a bilingual PL/EN
interface, light/dark theme selection and WCAG 2.1-oriented accessibility.

**Contents**

- `index.html` — the page
- `assets/styles/main.css` — design tokens, single-screen layout and themes
- `assets/scripts/main.js` — theme select, language switch, scroll reveals
- `assets/fonts/` — self-hosted Inter variable font
- `assets/icons/` — minimal favicons
- `assets/images/og.png` — social preview image

**Local preview**

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Deployed automatically by GitHub Pages from the `master` branch.
