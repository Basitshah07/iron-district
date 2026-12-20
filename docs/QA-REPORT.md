# IRON DISTRICT FITNESS — Phase F/G/H QA Report

Date: 2026-12-20. Harness: `scripts/qa.mjs` (BASE_URL env, default http://localhost:3200), run against production build (`next build` + `next start`).

## Result: 129/129 checks passed

- **Responsive** 320/375/430/768/1024/1440px: zero horizontal overflow at every width, correct nav mode (hamburger <1024, full nav ≥1024), hero fills viewport, single H1, heading order sane, all 28 images load with alt (1 decorative empty alt), zero console/page errors and zero failed/≥400 requests at every width.
- **Tap targets** at 375px (mobile menu open): every link/button/input/select/textarea ≥44px tall, icon-only ≥44px wide.
- **Links**: 51 links crawled (24 anchors); all internal anchors resolve, no dead `#`; tel:/mailto: well-formed; external links https + noopener + new tab; /privacy, /terms, /icon.svg return 200 with zero console errors; logo returns to top; sticky header solid after scroll; active nav verified at About/Programs/Trainers/Membership/Contact; mobile menu open/Escape/close-on-select.
- **Programs**: all 6 modals open with correct title/what's included/who it's for; Escape, backdrop and close-button paths; scroll lock; focus in, Tab and Shift+Tab trap wrap, focus return; modal CTA preselects program in trial form.
- **Membership**: all 3 CTAs preselect plan interest in trial form.
- **FAQ**: all 6 expand/collapse via keyboard (Enter/Space) with aria-expanded/panel visibility.
- **Gallery lightbox**: open 1/8, next/prev buttons, ArrowRight/ArrowLeft, counter correct, scroll lock, Tab/Shift+Tab trap, backdrop + Escape close, focus return to thumbnail.
- **Hover**: program card border changes on hover.
- **Trial form**: empty submit → 6 required errors, first focused with aria-invalid/describedby; bad email, short phone, letters phone, past date rejected; today date accepted; +92 and 03xx numbers accepted; success states plainly demo-only (nothing sent, trial not booked); reset clears; all labels associated.
- **Hours** (mocked clock, Asia/Karachi): Mon 10:00 open→closes 11PM; Mon 05:00 closed→today 6AM; Sat 22:30 open; Sat 23:30 closed→tomorrow 8AM; Sun 21:00 closed→tomorrow 6AM; Sun 07:00 closed→today 8AM; today row highlighted correctly in all cases.
- **Accessibility**: focus-visible ring via real Tab; contrast computed from live styles — body/muted 7.80:1, muted on card 6.46:1, accent-light eyebrow 5.81:1, accent-light on card 5.28:1, white on accent button 4.83:1, footer accent-light 6.38:1, today label 5.28:1, demo pricing label 7.11:1 (all ≥4.5:1).
- **Reduced motion**: smooth scroll off, hero animation none, transitions ~0.
- **Security headers** (curl): CSP, X-Content-Type-Options nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy present; no X-Powered-By.
- **Build**: `next build`, `tsc --noEmit`, `eslint .` all clean at end.

## Defects found and fixed (Phase H)

1. **Accent red small text failed contrast** (3.37:1 on card, 3.71:1 on surface, 4.07:1 on iron — eyebrows, trainer specialty, Learn More, footer Free Trial, today label). Fixed with `--color-accent-light: #ff5a47` token used for all accent text/icons (50 usages); brand #D92D20 retained for backgrounds/borders/buttons. Retest: 5.28–6.38:1.
2. **Form placeholder contrast** `placeholder:text-muted/70` ≈4.27:1 → full muted (7.80:1).

Harness-only issues corrected during QA (not site defects): stale dev server serving mismatched CSS, FAQ first item open by default, Karachi vs UTC date for "today", lab() colour parsing, fixed-header overlay in element screenshots.

## Temporary-data checks

Not applicable: the hours data model (`src/lib/hours.ts`) has no closed-day state — the demo gym is open 7 days per approved defaults, so there is no closed-day rendering to exercise. All open/closed badge states were covered via mocked clock instead.

## Screenshots

`docs/screenshots/phase-g-desktop.png`, `phase-g-mobile.png`, `phase-g-320.png` (full page) plus `qa-{320,375,768,1440}-{home,programs,membership,gallery,trial}.png` section shots, visually inspected — no overlap/clipping; fixed header overlays element screenshots only (capture artifact).

## SRS acceptance criteria

1. Navigation functions — DONE
2. Mobile menu opens/closes — DONE
3. Program interactions — DONE
4. Membership CTAs navigate/preselect — DONE
5. FAQ accordion — DONE
6. Gallery lightbox — DONE
7. Trial form validation — DONE
8. All sections mobile — DONE
9. No broken images — DONE
10. No console errors — DONE
11. No horizontal overflow — DONE
12. Deployed public URL — PENDING Phase I (GitHub repo + Vercel deploy + NEXT_PUBLIC_SITE_URL + live verification)
