# My personal website

### [kszymczycha.github.io](https://kszymczycha.github.io/)

A very small, one-screen personal site for an IT specialist, with a
Fluent-inspired design — built with plain HTML, CSS and a little JavaScript.
No build step, no dependencies.

The layout fits a single viewport by default, with a bilingual PL/EN interface,
custom azure language and theme menus, and accessibility settings for text size,
high contrast and reduced motion. Markup is WCAG 2.1-oriented and tested with
axe-core.

**Contents**

- `index.html` — the page
- `assets/styles/main.css` — design tokens, one-screen layout, themes, contrast
- `assets/scripts/main.js` — custom menus, language, accessibility settings
- `assets/fonts/` — self-hosted Inter variable font
- `assets/icons/` — minimal favicons
- `assets/images/og.png` — social preview image

**Local preview**

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Deployed automatically by GitHub Pages from the `master` branch.
