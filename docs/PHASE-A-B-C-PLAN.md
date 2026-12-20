# IRON DISTRICT FITNESS — Phases A/B/C Plan (Project 02)

SRS received 2026-12-20. Frontend only. Next.js + TypeScript + Tailwind CSS 4 + Lucide, React state.
Security headers (CSP, nosniff, X-Frame-Options DENY, Referrer/Permissions-Policy, poweredByHeader off) from day one — lesson from NOIR TABLE VibeGuard scan.

## Requirement checklist (SRS §5–10)
- [ ] Navbar: logo, Home/About/Programs/Trainers/Membership/Contact, Join Now CTA, sticky, active state, mobile hamburger, smooth scroll
- [ ] Hero: "BUILD YOUR STRONGER SELF.", supporting text, gym bg + dark overlay, Join Now + Explore Programs, trust indicators (no invented counts/awards), entrance animation
- [ ] Introduction: overview, mission, philosophy, interior image, 4 highlights
- [ ] Why Choose Us: 4 cards (Modern Equipment, Professional Training, Flexible Membership, Supportive Environment), icon+hover
- [ ] Facilities: 6 image cards (Strength, Cardio, Free Weights, Functional, Locker Rooms, Group Studio), hover, responsive
- [ ] Programs: 6 cards (Strength, Weight Loss, Muscle Building, Personal Training, Functional, Beginner), difficulty, Learn More → detail modal (focus trap, Escape)
- [ ] Trainers: profile cards photo/name/specialty/bio/socials, labelled fictional demo
- [ ] Membership: 3 pricing cards, recommended highlighted, demo pricing labelled, CTA → trial form with plan preselected
- [ ] Gallery: ≥6 images, lightbox prev/next/Escape/scroll-lock/focus trap, no fabricated transformation claims (labelled training gallery)
- [ ] Testimonials: sample, labelled demo
- [ ] FAQ: 6 questions accordion, keyboard accessible, aria-expanded
- [ ] Free trial form: name/email/phone/program/date/experience/message, validation (PK phone +92/03xx, no past date), demo-only success (not booked)
- [ ] Contact: address/phone/email/hours/map preview/directions/socials, labelled demo details
- [ ] Footer: logo, description, nav, programs, contact, socials, copyright, Privacy/Terms routes
- [ ] SEO: title, meta, OG (NEXT_PUBLIC_SITE_URL), semantic HTML, heading hierarchy, alt text, lazy images
- [ ] Responsive 320/375/430/768/1024/1440, no overflow, tap targets ≥44px
- [ ] Acceptance 1–12 incl. deployed public URL (GitHub repo + Vercel, same route as NOIR TABLE)

## Design system
- Colours: bg #0B0B0B, secondary #171717, text #FFFFFF, muted #A3A3A3, accent #D92D20, card #202020, border #303030
- Type: Bebas Neue headings (uppercase, tight), Inter body/buttons semibold — via next/font
- Sharp/angular feel: small radius, red accent bars, uppercase eyebrow labels, large imagery, subtle hover lift/zoom, reduced-motion respected

## Architecture
src/app (layout, page, privacy, terms, icon), src/components/layout, src/components/sections, src/components/ui (Button, cards, Modal, Lightbox, Accordion, FormField), src/data (gym, programs, trainers, plans, gallery, testimonials, faqs), src/lib (validation, hours). Images local in public/images (Unsplash, licence-clear, visually checked, modest clothing where possible for local market). QA harness scripts/qa.mjs adapted from NOIR TABLE.

## Proposed defaults (Basit to approve/change)
- Currency PKR; demo prices: Basic Rs. 3,500/mo, Standard Rs. 5,500/mo (recommended), Premium Rs. 9,000/mo — labelled demo pricing
- Location: labelled demo address, F-7 Markaz Islamabad; phone +92 300 0000000; email train@irondistrict.example
- Hours: Mon–Sat 6:00 AM–11:00 PM, Sun 8:00 AM–8:00 PM (editable sample)
- 4 fictional trainers, labelled demo; socials = demo platform links new tab
- Gallery labelled "Inside the District" training photos, no before/after claims
- Trial form success states demo-only, nothing sent/booked, call CTA
- Map: preview panel + real Google Maps/directions links (embed blocked in build env last time)
- Repo: Basitshah07/iron-district public, Vercel Hobby deploy, no card

## Phases
D homepage (nav/hero/intro/why-choose) → screenshots review. E remaining sections. F/G interactions + QA matrix. H fixes. I GitHub push (web upload) + Vercel deploy + NEXT_PUBLIC_SITE_URL + live verify + security headers check.
