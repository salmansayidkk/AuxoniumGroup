# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static multi-page site built with Vite and vanilla JS (user choice, Dec 2026). Three.js for one lazy-loaded 3D showcase, GSAP for motion. Output is plain HTML/CSS/JS with the existing page URLs kept (`index.html`, `ac-services.html`, `electrical-services.html`, `fitout-services.html`, `it-services.html`, `portfolio-gallery.html`, `video-testimonials.html`, `thank-you.html`). Hosted on shared hosting / cPanel (Apache), so security headers go in `.htaccess`. `server/` is an optional Express chatbot backend that is not deployed.

## Users

- Businesses and offices in the UAE needing office IT setup, networking, CCTV, cloud, commercial fit-out and maintenance contracts.
- Homeowners and villa owners needing AC repair/maintenance, home electrical work and small fit-outs, often urgently.
- Property and facility managers running maintenance across several sites.
- Retail and F&B operators fitting out shops and restaurants (electrical, AC, interiors).

They arrive comparing contractors, usually on a phone, and want to know quickly: can this company do my job, in my emirate, soon, and how do I reach them.

## Product Purpose

Auxonium General Contracting LLC - S.P.C is a UAE general contractor offering four service lines under one roof: IT Solutions, AC Mechanics, Electrical Works and Fit-out (interior, gypsum, glass and partitions). The website exists to turn visitors into conversations. Success is a WhatsApp chat started (primary), or a quote request / booking (secondary).

The site also serves as a showpiece: Auxonium sells IT and web services, so the site itself must demonstrate that Auxonium can build premium websites.

## Positioning

One accountable contractor for IT, AC, electrical and fit-out across all seven Emirates, so a client does not have to coordinate four trades.

## Operating Context

- Primary contact: WhatsApp / phone +971563536545. Email info@auxonium.com.
- Quote and callback forms post to FormSubmit and redirect to `thank-you.html`.
- Booking scheduler and price calculator hand off to WhatsApp with a prefilled message.
- Coverage: Dubai, Abu Dhabi, Sharjah, Ajman, Fujairah, Ras Al Khaimah, Umm Al Quwain.
- Sister site: shopauxonium.com (the Auxonium store), whose brand burgundy `#690924` the company uses.
- English primary; an Arabic toggle exists (`language-support.js`).

## Capabilities and Constraints

- Keep every existing service, sub-service list, contact path, form, booking and calculator working.
- Prices shown are "starting from": IT packages Starter AED 999, Business AED 2,999, Enterprise custom. The instant calculator stays, labelled as an estimate.
- The AI chatbot is replaced by a WhatsApp quick-chat panel (no server). `server/` is kept and hardened in case it is deployed later.
- Keep page URLs stable for SEO.

## Brand Commitments

- Name: Auxonium (legal: Auxonium General Contracting LLC - S.P.C).
- Logo: `logo.jpg`.
- Brand colour burgundy `#690924`, aligned with shopauxonium.com.

## Evidence on Hand

- 45+ projects completed (confirmed real).
- Four real projects: office IT setup, 50+ workstations, servers and CCTV (Business Bay, Dubai); 120 TR VRF central AC for an 8-floor commercial building (Al Ain); 3-phase power distribution for a manufacturing facility (Ras Al Khaimah); AWS cloud migration with hybrid connectivity and backup (Dubai).
- Images: `gypsum.png`, `n8n.png` (6 MB, needs optimising) plus Unsplash/hotlinked stock.
- **Absent, do not fabricate:** client testimonials (the three on the old site are not real and were removed), named reviews, star ratings, live-activity notifications, certifications or licence numbers, client logos. The video-testimonials page must not present invented testimonials.

## Product Principles

1. Contact in one tap: WhatsApp is never more than a thumb away.
2. Truthful proof only: show real projects and capabilities, never invented social proof.
3. Four trades, one standard: every service line gets equal craft.
4. The site is the portfolio: it should be the best-built contractor site in the UAE, and fast on a mid-range phone.

## Accessibility & Inclusion

WCAG 2.2 AA. Respect `prefers-reduced-motion`. Arabic (RTL) support must keep working.
