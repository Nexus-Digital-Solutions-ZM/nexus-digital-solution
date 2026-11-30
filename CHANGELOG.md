# Changelog

Production site: https://nexus-digital-solution.vercel.app/

## Change-tracking convention
- One commit per logical change group, pushed separately, with a prefix: `seo:`, `hosting:`, `privacy:`, `forms:`, `styles:`, `home page:`, `about page:`, `docs:`, `cleanup:`.
- Every fix is documented here with its **cause**, **fix** and **files**, under the version it shipped in.
- Decisions we have not made yet stay in the "Open items" list of the latest version until resolved.
- v2.1-v2.3 were built before this convention and were committed afterwards by area (see `git log`); v2.4 onward follows it.

## v2.5 — Nexus Ticketing on the Work page + SEO (2026-11-30)

Branch `feat/nexus-ticketing-work-page`. Requested by Simeon Mwale. Content taken from the Nexus-ticketing repo README, docs and brand kit; nothing invented.

| Change | Detail | Files |
|---|---|---|
| New project card | "Nexus Ticketing" (badge Product · Event Ticketing, tagline, description, 7 tech tags, 3 metrics, "Live & Active" status, Visit Site link to `https://www.nexusticketing.online/`). Placed before BusLink | `index.html` |
| New case study 006 | Brief & challenge, solution & execution, deliverables, built from the repo README (multi-tenant isolation via PostgreSQL row-level security, Ed25519 signed QR, offline gate manifest, till reconciliation, Nexus AI insights, Flutter staff app) | `index.html` |
| Work page SEO | `/work` meta description now names Nexus Ticketing first | `index.html` |
| Structured data | JSON-LD `Organization` and `SoftwareApplication` (Nexus Ticketing) in the head so search engines can connect the product, its URL and the company. No ratings, prices or unverifiable claims | `index.html` |
| Fix: Work page cards misaligned on desktop | The Flow card's badge ("SaaS · Fuel & Retail Operations") is longer than the others, so with `flex-wrap: wrap` the year dropped onto a second line and made that card's header taller, pushing its logo band and body ~40px lower than the Ticketing and BusLink cards. Fix: header no longer wraps (the badge text wraps inside itself instead) and all headers have a 5rem minimum height at 901px and wider. Mobile is unchanged | `index.html` |

### To confirm before merging
- Is Nexus Ticketing actually **live** at `www.nexusticketing.online`? Staging still uses the mock payment provider per the deploy docs. If it is not live yet, change the card status to "Pilot Open" (amber dot) and the case-study badge to "In Active Development".
- Links point to the public site `https://www.nexusticketing.online/`, not the back-office host `app.nexusticketing.online` (corrected after review).
- No client is named. Add one only with the client's permission.
- Case-study numbering: 006 is appended after BusLink; the existing order (002, 001, 003, 004, 005) is still unresolved (see v2.3 open items).
- Ticketing-site SEO (titles, Open Graph, sitemap, robots, speed) lives in the Nexus-ticketing repo and is a separate piece of work.

## v2.4 — Orbit visibility, metric card bug, scroll-start flash (2026-11-30)

| Issue | Cause | Fix | Files |
|---|---|---|---|
| "Orbs animation not running" | (a) The rings WERE rotating but a thin 12%-opacity circle looks the same at every angle, so only a tiny 6px dot moved. (b) Devices with "reduce animations" on matched the v2.1 reduced-motion rule, which forced every animation to ~0ms, so nothing moved at all | Dashed and dotted rings (rotation is visible), brighter borders, larger glowing satellites (10px, 8px on phones). For reduced-motion users only the slow orbit (30-45s/turn) keeps running; grid, float, code rain stay off | `css/style.css` |
| Floating metric cards ("100% Zambian-Owned", "24/7 Local Support") stacked in the orbit's top-left corner | Positioned with `:nth-child(2)/(3)`, but in the markup they are the last two children, so the rules never matched | Positioned with `:nth-last-child(2)/(1)` | `css/style.css` |
| White line when scrolling starts (mitigation, not reproduced locally) | Suspects: navbar border + background appearing on the first scroll tick right over the orbit on phones; root with no explicit background exposed by address-bar resize; accent hairlines crossing the orbit | Navbar border always present (transparent) and only its colour changes; `html` has an explicit navy background; hairlines hidden below 900px | `css/style.css` |

**If the white line is still there**, bisect in DevTools (Console) while scrolling and note which line removes it:
```js
document.querySelector('#navbar').style.transition='none'          // 1 navbar fade
document.querySelectorAll('.hero-line-h,.hero-line-v').forEach(e=>e.remove())  // 2 hairlines
document.querySelector('.hero-grid-bg').remove()                    // 3 animated grid
document.querySelector('#codeCanvas').remove()                      // 4 code rain
```
To check the reduced-motion theory: `matchMedia('(prefers-reduced-motion: reduce)').matches`

### Open items (carried over from v2.3)
See the list under v2.3.

## v2.3 — Mobile menu fixes, smooth hero animation, performance (2026-11-30)

Applied by `apply-v2.3.ps1` (index.html and css/style.css were locked against direct editing).

### Bugs fixed
| Issue | Cause | Fix |
|---|---|---|
| Mobile banner showed only "Nexus" | A <=380px rule hid `.nav-logo-sub` ("Digital Solutions") | Rule removed; sub-label shown at a smaller size on tiny screens |
| Two X buttons in the mobile menu, one dead | Navbar (z-index 1000) sat above the menu overlay (999), so the hamburger-turned-X showed over the real close button | Overlay raised to z-index 1100 |
| `NEXUS_NAV_MENU` visible in the menu | Placeholder label | Now "// Menu" |
| Background scrolled behind the open menu | Scroll lock only on `<body>` | Lock on `<html>` and `<body>`; `overscroll-behavior: contain` on the menu |
| Placeholder labels | `// NEXT_PROJECT`, `// NEXT_STEP` (rendered "// //"), `NEXUS_METRICS`, `NEXUS_CONSULT_REQUEST` | "Next Project", "Next Step", "// At a glance", "Free Consultation" |
| White line across the orbit animation when scrolling starts (not reproduced locally; best-effort fix) | Likely the full-screen scanline/noise overlays and the navbar's backdrop blur fading in over the rotating rings (compositing seams) | Overlays removed; navbar animates only colour/padding with no blur; hero orbit isolated on its own GPU layer |

### Performance
- Orbs: `filter: blur(100px)` replaced by radial gradients (same look, no blur pass).
- `backdrop-filter` removed from navbar, panels, hero logo and mobile menu (solid translucent backgrounds instead).
- Hero grid animates with `transform` instead of `background-position` (no per-frame repaint).
- Removed the two permanent full-screen fixed overlays (noise + scanlines).
- Navbar no longer transitions `all` properties.
- Rings, logo and metric cards use `will-change: transform` and their own layer.

### Mobile
- Orbit rings, floating logo, drifting grid, third orb and code rain now run on phones (code rain at ~15fps with wider columns). Still paused when the hero is off-screen or the tab is hidden, and disabled for `prefers-reduced-motion`.

### Open items (need an owner decision)
- Case studies run 002, 001, 003, 004, 005 and don't match the project card order.
- About text says "Incorporated in 2026" but the rest of the site says "PACRA Business Name" (a different registration type).
- Unverified claims: "24/7 Local Support", "ISO", "sub-second load times".
- Company contact links point to a personal GitHub account (Simeon-Mwale).
- Not done: separate `work.html` (the `/work` rewrite covers URL/history/SEO), Content-Security-Policy (needs testing against Analytics, Fonts, Formspree and inline scripts).
- Not browser-tested: check at 360px, 390px and 768px, and scroll slowly past the hero orbit to confirm the white line is gone.

## v2.2 — SEO, accessibility, privacy, config (2026-11-30)

Follow-up to v2.1. Resolves every issue that v2.1 flagged but did not change.

### SEO / sharing
| Issue | Fix | Files |
|---|---|---|
| `robots.txt` and `sitemap.xml` pointed at different domains | Sitemap now uses the production domain `nexus-digital-solution.vercel.app` (robots.txt was already correct) | `sitemap.xml` |
| `about.html` and "Our Work" missing from sitemap | Sitemap lists `/`, `/work`, `/about.html` | `sitemap.xml` |
| `og:image` was a relative path, so link previews had no image | Absolute URL + `og:image:width/height`, `og:url`, `og:site_name`, `twitter:card` | `index.html`, `about.html` |
| No canonical URLs | `<link rel="canonical">` on both pages; on the home page it follows the active view (`/` or `/work`) | `index.html`, `about.html` |
| Modern favicon | Added SVG favicon alongside the existing `.ico` | `index.html`, `about.html` |

### "Our Work" now has a real URL
Previously the Work view was switched with JavaScript only: no URL, broken back button, not linkable.

- `/work` is served by the same page through a Vercel rewrite (`vercel.json`).
- `showPage()` now uses the History API: the address bar updates, back/forward work, and `/work` can be opened, bookmarked and shared directly.
- Title, meta description and canonical update per view. The correct view shows before first paint (no flash of the home page).
- Nav links are real `href`s (`/work`, `/#services`, ...) so middle-click, "open in new tab" and no-JS navigation work.
- GA `page_view` now reports the real path and no longer double-counts on a direct `/work` visit.

> Design note: the Work content still lives inside `index.html` (one document, two views). Splitting it into a physical `work.html` is possible later; the URL, history, SEO metadata and sitemap entry are already in place.

### Navigation consistency
- `about.html` now has the same menu, in the same order, as the home page: About, Services, Why Nexus, **Our Work**, Contact (desktop and mobile).

### Accessibility
- Hamburger is now a real `<button>` with `aria-expanded` / `aria-controls` (was a `div role="button"`).
- Mobile menu traps keyboard focus while open, moves focus into the menu, and restores it on close; Escape closes it.
- Skip-to-content link and `<main id="main">` landmark on both pages.
- `aria-current="page"` on the active nav link.
- Visible `:focus-visible` outline site-wide.
- Text that was 0.52-0.6rem (8-9px) raised to a 0.68rem (about 11px) minimum.

### Privacy / analytics
- Google Analytics now uses **Consent Mode v2**: analytics cookies are denied by default.
- New consent banner (`js/consent.js`): Accept / Decline, choice remembered in `localStorage`.
- "Cookie settings" button in the footer lets visitors change their choice.

### Forms / configuration
- The Formspree endpoint is defined once in `js/config.js` (`window.NEXUS.formEndpoint`) and used by both the contact form and the consultation wizard. The `action` attribute on the contact `<form>` remains only as a no-JavaScript fallback.
- Submissions are now distinguishable in the Formspree inbox: hidden `form_type` field (`contact` / `consultation`) and a distinct `_subject` for each.

### Performance / hosting
- New `vercel.json`: `/work` rewrite, `trailingSlash: false`, 1-day browser cache (+7-day stale-while-revalidate) for `/css`, `/js`, `/images`, and security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

### New files
`vercel.json`, `js/config.js`, `js/consent.js`, `CHANGELOG.md`

### Not done in this change
- **Duplicate favicon:** `nexus_favicon.ico` has the same size as `favicon.ico` (17.06 KB) and is referenced nowhere, so it looks like a copy. Confirm with `fc /b favicon.ico nexus_favicon.ico`, then remove it with `git rm nexus_favicon.ico`.
- **PNG logo compression:** `images/nexus_logo_dark.png`, `nexus_logo_light.png`, `nexus_logo_stacked.png` (and `nexus_logo_light.svg`) are not referenced by any page, so they cost visitors nothing. Compress them (e.g. with Squoosh or TinyPNG) only if they are used elsewhere.
- **Content-Security-Policy header:** not added; the site relies on inline scripts plus Google Analytics, Google Fonts and Formspree, and a policy needs testing against all of them before enabling.

---

## v2.1 — Mobile overflow, responsive layout, performance (2026-11-30)

### The right-hand gap on mobile (root causes)
1. Grid/flex children could not shrink below their content width, so the long email address (`nexusdigitalsolutions.zm@gmail.com`) widened the page by about 40px at 375px.
2. `.project-client-badge` had `white-space: nowrap` and stretched the project cards on the Work view.
3. Form inputs under 16px made iOS Safari zoom the page on focus and leave it shifted sideways.

Fixes: `min-width: 0` and `overflow-wrap: anywhere` on grid/flex children; `overflow-x: clip` on `html` and `body`; project grid uses `minmax(min(100%, 340px), 1fr)`; badges wrap; form inputs are 16px on small screens.

### Responsive layout
- Hamburger menu now appears at 1000px (the desktop menu overflowed between 900-1000px); status badge hides below 1180px.
- Case studies collapse to one column at 1024px; services grid goes to two columns at 1000px.
- Phone and 380px breakpoints: stacked buttons, smaller hero ring and logo (the logo overflowed its circle), tighter paddings, consultation-form buttons stack, WhatsApp button respects iPhone safe areas.
- `100svh` hero height (no jump when the mobile address bar collapses).
- Visible dropdown arrow on the contact form's service select.
- `.page-title .accent` colour fixed (accent word was not coloured).
- `-webkit-mask-image` prefixes added for Safari.

### Performance
- Removed the duplicate Google Fonts `@import` (fonts load once, via `<link>`).
- Removed the infinite full-screen scanline animation; on screens up to 900px the scanline overlay, code-rain canvas, grid animation, one hero orb and heavy `backdrop-filter` blurs are disabled.
- Code-rain canvas capped at about 20fps, paused when the hero is off-screen or the tab is hidden, skipped for reduced-motion users, resize debounced.
- Scroll handler for active-nav highlighting throttled with `requestAnimationFrame`.
- `prefers-reduced-motion` support; no-JS fallback so content is visible if scripts fail.
