# NOVA DETAIL — Premium Automotive Detailing Studio Website

A responsive, two-page static frontend website built for **NOVA DETAIL**, a fictional boutique automotive detailing studio in Białystok, Poland. Created as a clean, production-style frontend portfolio project using semantic HTML5, modern CSS3, and vanilla JavaScript (ES6+) with zero frameworks or external build dependencies.

> **Portfolio Demonstration Notice:** NOVA DETAIL is a fictional business created solely for frontend development and UI/UX portfolio presentation. All contact information (phone number, email, street address), pricing tables, portfolio project titles, and client reviews are placeholders and sample content—not verified business claims.

---

## Main Features

- **Two-Page Architecture:**
  - `index.html` — Brand hero, studio overview, 4-card services preview, filterable 8-project portfolio gallery with accessible lightbox, studio standards, clearly marked sample reviews, and contact section.
  - `services.html` — Detailed 8-service catalogue with quick-add calculator buttons, 3 structured service packages (Basic, Premium Recommended, Ultimate), interactive PLN price calculator, and accessible FAQ accordion.
- **Interactive Price Calculator (`assets/js/calculator.js`):**
  - Vehicle size selection with multipliers (`Compact ×1.00`, `Sedan / Estate ×1.15`, `SUV ×1.30`, `Large SUV / Van ×1.45`).
  - Multi-select detailing services with transparent PLN base pricing.
  - Vehicle condition selection (`Good ×1.00`, `Moderate ×1.10`, `Heavily Soiled ×1.20`).
  - Live recalculation without page reloads, empty-state handling, **Clear Selection** reset button, and a dynamically generated `mailto:` quote request prefilled with selected services and the rounded PLN estimate range.
- **Portfolio Filtering & Lightbox (`assets/js/main.js`):**
  - Category filters (`All`, `Paint Correction`, `Interior Detailing`, `Paint Protection`) with ARIA state updates and screen-reader announcements.
  - Lightweight modal lightbox supporting close button, backdrop click, `Escape` key, `ArrowLeft`/`ArrowRight` browsing through active filtered items, and focus restoration.
- **Accessible Navigation & FAQ Accordion:**
  - Sticky header, active-page visual indicator, responsive mobile drawer that closes on link click or `Escape`, and single-open keyboard-accessible FAQ accordion.
- **Dynamic Footer Year:** Automatically keeps the copyright year current via JavaScript.

---

## Technology Stack

- **HTML5** — Semantic landmarks, heading hierarchy, ARIA attributes, Open Graph metadata, lazy loading.
- **CSS3** — Custom properties (`:root`), CSS Grid & Flexbox, fluid typography (`clamp()`), `tabular-nums`, reduced-motion support, responsive breakpoints.
- **Vanilla JavaScript (ES6+)** — Modular IIFE scripts separated by concern (`main.js` for shared UI interactions; `calculator.js` with pure pricing/calculation logic decoupled from DOM updates).
- **Fonts:** Google Fonts (`Plus Jakarta Sans` and `Inter`) with clean system sans-serif fallbacks.

No React, Vue, Angular, TypeScript, Tailwind CSS, Bootstrap, jQuery, or backend technologies are used.

---

## Project Structure

```text
nova-detail/
├── index.html                 # Homepage
├── services.html              # Services, packages, interactive calculator, FAQ
├── README.md                  # Project documentation
├── ASSETS.md                  # Visual asset manifest and replacement guide
├── favicon.svg                # Geometric vector brand favicon
└── assets/
    ├── css/
    │   ├── style.css          # Core design system, layout, homepage styles
    │   └── services.css       # Services catalogue, packages, calculator, FAQ
    ├── js/
    │   ├── main.js            # Mobile nav, gallery filters, lightbox, FAQ, year
    │   └── calculator.js      # Pure pricing logic + live calculator controller
    └── images/
        ├── hero.jpg           # Homepage full-width hero visual (1920x1080)
        ├── workshop.jpg       # Studio bay introduction visual (1200x900)
        ├── service-01.jpg     # Detailing Wash preview (900x675)
        ├── service-02.jpg     # Interior Detailing preview (900x675)
        ├── service-03.jpg     # Paint Correction preview (900x675)
        ├── service-04.jpg     # Ceramic Coating preview (900x675)
        └── gallery/
            ├── project-01.jpg # Portfolio project 1 (1000x750)
            ├── project-02.jpg # Portfolio project 2 (1000x750)
            ├── project-03.jpg # Portfolio project 3 (1000x750)
            ├── project-04.jpg # Portfolio project 4 (1000x750)
            ├── project-05.jpg # Portfolio project 5 (1000x750)
            ├── project-06.jpg # Portfolio project 6 (1000x750)
            ├── project-07.jpg # Portfolio project 7 (1000x750)
            └── project-08.jpg # Portfolio project 8 (1000x750)
```

---

## How to Run Locally

Because this is a pure static frontend project, no build step or package installation is needed.

### Option 1: Open directly in a browser
1. Unzip or clone the `nova-detail` folder.
2. Double-click `index.html` to open it in any modern browser.

### Option 2: Run a local static server (recommended)
Using Python 3:
```bash
cd nova-detail
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

Or use **VS Code Live Server** (right-click `index.html` → *Open with Live Server*).

---

## Interactive Calculator Architecture

The calculator in `assets/js/calculator.js` separates **pricing data**, **pure mathematical logic**, and **DOM presentation**:

1. **`PRICING_CONFIG`** holds all service base prices (PLN) and size/condition multipliers in one place for effortless maintenance.
2. **`calculateEstimate({ serviceKeys, sizeKey, conditionKey })`** executes the deterministic formula:
   ```text
   Base Price     = Sum of selected service prices
   Adjusted Price = Base Price × Vehicle Size Multiplier × Condition Multiplier
   Min Estimate   = Math.round(Adjusted Price × 0.90)
   Max Estimate   = Math.round(Adjusted Price × 1.10)
   ```
3. **`buildQuoteMailto(estimate)`** formats the user's selections and calculated PLN range into a URI-encoded `mailto:` quote inquiry—no fake backend alerts or simulated form submissions.

---

## Design & Responsiveness

- **Palette:** Near-black obsidian (`#0B0C0E`), dark graphite surfaces (`#121418`, `#181B21`), high-contrast off-white/slate typography (`#F4F4F2`, `#A8ADB8`), and restrained warm champagne gold (`#C8A96E`).
- **Breakpoints:** Fluid grid layouts adapt cleanly across large desktop (`1440px`), laptop (`1024px`), tablet (`768px`), and mobile screens (`390px` and `360px`) with `overflow-x: clip`, touch-friendly controls (`44px+`), visible `:focus-visible` states, and `prefers-reduced-motion` support.

---

## Assets & Attribution

See [`ASSETS.md`](ASSETS.md) for the complete local asset inventory, exact pixel dimensions, and step-by-step instructions for swapping in royalty-free Unsplash/Pexels photography if desired.
