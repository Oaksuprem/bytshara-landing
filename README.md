# Bytshara Consulting Limited — Landing Page

Static HTML/CSS/JS landing page for [bytshara.co](https://bytshara.co).

No build step, no framework, no dependencies. Open `index.html` in any browser.

---

## Project structure

```
bytshara_landing/
│
├── index.html              ← Page markup only. No inline styles or scripts.
│
├── css/
│   ├── tokens.css          ← Design tokens: colours, spacing, typography, radii, shadows
│   ├── base.css            ← Reset, body defaults, scroll-reveal animation classes
│   ├── utilities.css       ← Shared layout (.container, .section), buttons, tags, badges
│   ├── navbar.css          ← Sticky navbar, desktop links, hamburger, mobile menu
│   ├── hero.css            ← Hero section: grid, eyebrow, headline, CTAs, office pills
│   ├── capabilities.css    ← Value props / capabilities: 2×2 card grid
│   ├── services.css        ← Services: 3-column card grid
│   ├── use-cases.css       ← Use cases: tab nav, panels, feature list, diagram containers
│   ├── about.css           ← About: two-column layout, office cards, SDG block
│   ├── contact.css         ← Contact CTA: dark section, headline, mailto button
│   ├── footer.css          ← Footer: three-column grid, bottom bar
│   └── responsive.css      ← All @media breakpoints (1024px, 768px, 480px) in one file
│
├── js/
│   ├── utils.js            ← Shared helpers (dynamic copyright year)
│   ├── navbar.js           ← Scroll shadow + hamburger menu toggle
│   ├── tabs.js             ← Use-case tab switcher (data-panel → panel-* visibility)
│   └── reveal.js           ← IntersectionObserver scroll-reveal (.reveal → .visible)
│
└── assets/
    ├── icons/              ← Place any external SVG icon files here
    └── illustrations/      ← Place any external SVG illustration files here
```

---

## CSS load order

`index.html` loads stylesheets in this order — do not rearrange:

1. `tokens.css`      — defines all CSS custom properties
2. `base.css`        — depends on tokens
3. `utilities.css`   — depends on tokens
4. Section files     — each depends on tokens + utilities
5. `responsive.css`  — overrides everything; must be last

---

## Adding a new section

1. Create `css/<section-name>.css` following the pattern of an existing section file.
2. Add a `<link rel="stylesheet">` for it in `index.html` **before** `responsive.css`.
3. Add any breakpoint overrides to `responsive.css`.
4. Write the HTML markup in `index.html`.
5. If the section needs interactivity, create `js/<section-name>.js` and add a `<script defer>` tag at the bottom of `index.html`.

---

## Deployment

The site is a static export — no server required.

- **Netlify / Vercel:** drag-and-drop the folder or connect the repository; root is `index.html`.
- **GitHub Pages:** push to a repository and set Pages source to the root of the branch.
- **Traditional hosting:** upload all files preserving the directory structure.

---

## Brand tokens (quick reference)

| Token           | Value     | Usage                        |
|-----------------|-----------|------------------------------|
| `--black`       | `#0A0A0A` | Body text, headings          |
| `--green`       | `#16A34A` | Primary actions, accents     |
| `--green-dark`  | `#15803D` | Hover states                 |
| `--green-light` | `#DCFCE7` | Tag backgrounds, icon fills  |
| `--grey`        | `#F5F5F4` | Page background, section alt |
| `--white`       | `#FFFFFF` | Card backgrounds             |

All tokens live in `css/tokens.css`.
