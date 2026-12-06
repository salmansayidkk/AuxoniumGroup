---
name: Auxonium
description: One accountable contractor for IT, AC, electrical and fit-out across all seven Emirates, presented as a specification board of real work.
colors:
  ivory: "#f2eee6"
  ivory-deep: "#e7e1d5"
  paper: "#fbf9f5"
  seam: "#d8d1c3"
  seam-strong: "#bdb4a3"
  graphite: "#232427"
  graphite-2: "#4a4b50"
  graphite-3: "#6b6b6f"
  alu: "#b9bbbe"
  alu-dark: "#8d9095"
  copper: "#b87333"
  copper-ink: "#8a4f1f"
  burgundy: "#690924"
  burgundy-press: "#4e061a"
  burgundy-tint: "#f1e4e6"
  night: "#1a1b1e"
  night-2: "#2a2b2f"
  night-ink: "#e9e5dd"
  night-ink-2: "#b4afa6"
typography:
  display:
    fontFamily: "Archivo, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 1.8rem + 3.8vw, 5.4rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Archivo, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.3rem, 1.75rem + 2.6vw, 4.1rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline-sm:
    fontFamily: "Archivo, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 1.5rem + 1.4vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Archivo, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 1.25rem + 0.7vw, 1.85rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title-sm:
    fontFamily: "Archivo, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.15rem, 1.08rem + 0.35vw, 1.35rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.15rem, 1.08rem + 0.35vw, 1.35rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.97rem + 0.15vw, 1.075rem)"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(0.8rem, 0.78rem + 0.1vw, 0.86rem)"
    fontWeight: 400
    lineHeight: 1.6
  label-code:
    fontFamily: "Archivo, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(0.8rem, 0.78rem + 0.1vw, 0.86rem)"
    fontWeight: 600
    letterSpacing: "0.08em"
    fontFeature: "\"tnum\" 1"
  button:
    fontFamily: "Archivo, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.97rem + 0.15vw, 1.075rem)"
    fontWeight: 700
    letterSpacing: "-0.005em"
  arabic:
    fontFamily: "Noto Kufi Arabic, Hanken Grotesk, sans-serif"
    letterSpacing: "0em"
rounded:
  hairline: "2px"
  plate: "3px"
  board: "4px"
  pill: "999px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-5: "24px"
  space-6: "32px"
  space-7: "48px"
  space-8: "64px"
  space-9: "96px"
  space-10: "128px"
  tile-phone: "64px"
  tile-desktop: "96px"
  gutter: "clamp(20px, 4vw, 48px)"
  max: "1344px"
components:
  button-primary:
    backgroundColor: "{colors.burgundy}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.plate}"
    padding: "0 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.burgundy-press}"
    textColor: "{colors.paper}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.graphite}"
    typography: "{typography.button}"
    rounded: "{rounded.plate}"
    padding: "0 24px"
    height: "52px"
  button-line-hover:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.paper}"
  button-sm:
    padding: "0 16px"
    height: "42px"
  button-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.burgundy}"
    rounded: "{rounded.plate}"
    height: "52px"
  mosaic-label:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.hairline}"
    padding: "8px 12px 9px"
  mosaic-label-hover:
    backgroundColor: "{colors.burgundy}"
    textColor: "{colors.paper}"
  trade-plate:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.graphite}"
    padding: "24px 24px 32px"
  sheet-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.plate}"
    padding: "32px 32px 24px"
  panel:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.board}"
    padding: "32px"
  input:
    backgroundColor: "#ffffff"
    textColor: "{colors.graphite}"
    rounded: "{rounded.hairline}"
    padding: "12px 14px"
    height: "50px"
  input-invalid:
    backgroundColor: "{colors.burgundy-tint}"
  tag:
    backgroundColor: "{colors.burgundy}"
    textColor: "{colors.paper}"
    rounded: "{rounded.hairline}"
    padding: "0 8px"
    height: "24px"
  dock-button:
    backgroundColor: "{colors.burgundy}"
    textColor: "{colors.paper}"
    rounded: "{rounded.plate}"
    padding: "0 24px 0 16px"
    height: "56px"
  actionbar-link:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.graphite}"
    height: "60px"
---

# Design System: Auxonium

## Overview

**Creative North Star: "The Specification Board"**

Auxonium's four trades are presented like a contractor's specification board: an ivory lacquer ground on a visible ceiling-tile module grid with hairline seams, content set on raised paper plates, and a spec code on each service, standard, package and project (AX-AC, AX-IT-P2, AX-S3), the way a material sample carries its catalogue number. The work itself is shown in real photographs: the home hero is a staggered mosaic of the four trades, each tile labelled with its code like a pinned sample. Projects are shown as drawing sheets with a title block, and the footer is the drawing's title block. (A three.js specimen board was used here earlier and has been retired; it is archived in `legacy/3d-board/`.)

The tone is precise, calm and material. Density is moderate: ruled tables and ruled lists carry most information, not cards in grids. Graphite ink on ivory does almost all the work. Copper is the material accent, used for hairline bullets, dots and spec codes. Burgundy, the shared shopauxonium.com brand colour, is the colour of action and selection: the WhatsApp button, the hovered hero tile label, the current nav item, the focus ring, the closing band. The site rejects the contractor default of one full-bleed stock hero photo with text laid over it above a row of four icon cards. Instead, the hero sets the copy beside four labelled trade photos, and photography throughout is documentary evidence of each service (see Photography).

**Key Characteristics:**
- Ivory ground, paper plates, graphite ink; no gradients. The home hero is a labelled four-trade photo mosaic, never one photo with text over it.
- A 600 mm ceiling-tile module drawn at 96px (desktop) and 64px (phone) sets section rhythm and the seam grid.
- Spec codes on every trade, service, standard, package and project sheet.
- Ruled hairlines (1px seams, 2px graphite heads) instead of boxes and cards.
- Burgundy for action and the one active selection; copper for material detail.
- One authored entrance, then quiet reveals.

## Colors

A warm architectural neutral set (ivory, paper, seam, graphite, aluminium) with copper as the material accent and burgundy as the action colour, plus a graphite "night" field for projects and the footer.

### Primary
- **Auxonium Burgundy** (`burgundy`): every primary action (WhatsApp buttons in the header, hero, service items, dock and mobile action bar), the hovered hero tile label, the current nav and subnav item underline, the featured package tag, focus rings, text selection, form error text, and the full-bleed closing band. Paper text on burgundy is 12.0:1; burgundy on ivory is 10.9:1.
- **Pressed Burgundy** (`burgundy-press`): hover and pressed state of burgundy buttons only.
- **Burgundy Tint** (`burgundy-tint`): background of an invalid field. Burgundy error text on it is 10.2:1.

### Secondary
- **Copper** (`copper`): material detail only: 10px hairline list bullets, the dot separators in the hero facts, the project sheet mark on IT and AC sheets. 3.3:1 on ivory, so it is never used for text.
- **Copper Ink** (`copper-ink`): copper as text, for the material spec code on plates, service items, panels and contact icons. 5.6:1 on ivory, 6.2:1 on paper.

### Neutral
- **Ivory Lacquer** (`ivory`): the page ground and the board.
- **Recessed Ivory** (`ivory-deep`): image wells behind every photo.
- **Specimen Paper** (`paper`): raised plates, photo labels, panels, project sheets, dropdowns, the mobile action bar.
- **Seam** (`seam`) and **Strong Seam** (`seam-strong`): the ceiling-grid hairlines, row rules, plate and field borders. Seam is the quiet divider; strong seam frames objects.
- **Graphite** (`graphite`): primary ink, 13.4:1 on ivory. Also the 2px head rule of every ruled table, the selected state of segmented controls, day and slot pickers, and the language toggle.
- **Graphite 2** (`graphite-2`): secondary ink for ledes, descriptions and spec codes, 7.5:1 on ivory.
- **Graphite 3** (`graphite-3`): tertiary ink for hints, title-block labels and placeholders. 4.6:1 on ivory and 5.1:1 on paper; it drops to 4.1:1 on recessed ivory, so keep it off `ivory-deep`.
- **Aluminium** (`alu`) and **Dark Aluminium** (`alu-dark`): field hover borders, scrollbar, muted text on graphite (`alu` on graphite is 8.1:1).
- **Night** (`night`), **Night 2** (`night-2`), **Night Ink** (`night-ink`), **Night Ink 2** (`night-ink-2`): the projects field and footer. Night ink is 13.7:1 on night; night ink 2 is 7.9:1. Night seams are night ink at 6% opacity; footer rules at 18%.

### Named Rules
**The Action Colour Rule.** Burgundy means "act here" or "this one is selected". It is never decoration, never a section background except the closing band, and never a second accent beside copper.

**The One Burgundy Label Rule.** In the hero mosaic only the hovered or focused tile's label turns burgundy; resting labels stay paper.

**The Copper Is Material Rule.** Copper marks material and specification detail. As text, use `copper-ink`, never `copper`.

## Typography

**Display Font:** Archivo (variable 400-900), falling back to Hanken Grotesk and system-ui
**Body Font:** Hanken Grotesk (variable 300-800), falling back to system-ui
**Arabic:** Noto Kufi Arabic (400-700) replaces both under `lang="ar"`, with letter-spacing reset to 0

All three are self-hosted woff2 with `font-display: swap` and unicode-range subsets.

**Character:** Archivo is a tight, heavy industrial grotesk for headings, labels, buttons and numbers; it reads like stencilled spec sheets. Hanken Grotesk is a quiet humanist grotesk for running text. Fluid type steps run on `clamp()` from a 1rem body.

### Hierarchy
- **Display** (Archivo 800, step 5, 1.05, -0.035em): page h1 only. Home hero is capped at 16ch, service heroes at 14ch, with `text-wrap: balance`.
- **Headline** (Archivo 800, step 4, 1.05, -0.03em): section h2.
- **Headline small** (Archivo 800, step 3, -0.025em): service group heads and project sheet titles; also prices and the estimate readout (with tabular numbers).
- **Title** (Archivo 700, step 2, 1.15, -0.015em): h3 on plates, service items, panels and pricing rows.
- **Title small** (Archivo 700, step 1, -0.01em): h4, spec-table rows, contact values.
- **Lede** (Hanken 400, step 1, 1.6): section intros, `graphite-2`, 58-62ch.
- **Body** (Hanken 400, step 0, 1.6): running text, max about 60ch, `text-wrap: pretty`.
- **Small** (Hanken 400, step -1): plate descriptions, notes, hero facts, form footnotes.
- **Spec code** (Archivo 600, step -1, 0.08em, uppercase, tabular): the AX codes. Smaller variants (0.58-0.72rem) inside hero tile labels, the menu sheet and the dock.
- **Title-block label** (Archivo 600, 0.6-0.78rem, 0.06-0.1em, uppercase, `graphite-3`): the small label above a value in title blocks, contact lines, day pickers and footer column heads.

### Named Rules
**The Code Belongs To A Thing Rule.** A spec code always labels a specific trade, service, standard, package or sheet, set beside or inside it. It is never a free-floating label above a section heading.

**The Numbers Are Tabular Rule.** Prices, counts, dates, phone numbers and sheet codes use tabular figures (`.num` or `font-variant-numeric: tabular-nums`).

## Layout

The grid is a ceiling-tile module: `--tile` is 64px on phones and 96px from 900px up. Sections pad by one tile on desktop (1.25 tiles top, 1 tile bottom on phones). The page container is `min(100% - 2 * gutter, 1344px)`, 14 desktop tiles, with a fluid gutter of 20-48px. Hero and service-hero sections and the night projects field show the seam grid as 1px lines on the tile.

Spacing uses a fixed 4-128px scale (4, 8, 12, 16, 24, 32, 48, 64, 96, 128). Section heads sit 64px above their content; ruled rows pad 24-32px vertically.

Breakpoints actually used: 420px (brand subline hides), 560px (two-column form rows), 700px (specimen strip goes to 2 columns), 800px (spec table and notes go multi-column), 900px (tile grows, hero splits 5fr/7fr, service hero 6fr/5fr, project sheets 2 columns, hero mosaic staggers), 1000px (tools and contact split), 1080px (desktop nav, header CTA and dock appear; mobile menu and action bar go), 1100px (strip goes to 4 columns).

The home first viewport is two columns at 900px+: copy on 5 parts (headline, lede, WhatsApp plus quote buttons, a ruled facts line), the photo mosaic on 7, the whole capped at `min(820px, 100svh - 72px)`. Mosaic tiles are square (5:4 on screens under 960px tall) and the right column drops 48px for a staggered rhythm. Under 900px it stacks copy over a 2 x 2 mosaic of 4:5 tiles. Every page keeps contact within a thumb: a sticky 72px header, a 60px fixed mobile action bar (WhatsApp / call / quote) under 1080px, and a WhatsApp dock above it.

Content is mostly ruled lists and tables (standards, pricing schedule, service items, contact lines, emirates grid), not card grids. The trade strip is the one deliberate row of identical items, joined on a single rail with 1px gaps.

RTL is first class: layout uses logical properties (`inset-inline`, `padding-inline`, `border-inline-start`), arrows flip under `dir="rtl"`, and the select chevron moves left.

## Elevation & Depth

Depth is physical and shallow: paper plates rest on the ivory board with a soft two-layer shadow, and only floating objects (dropdowns, the dock panel) lift higher. Most structure is carried by hairline rules, not shadows. The one deep shadow is the project sheets on the night field, which read as paper laid on a dark table. On scroll the hero mosaic drifts 4% slower than the page while the copy stays put.

### Shadow Vocabulary
- **Plate** (`box-shadow: 0 1px 1px rgba(35,36,39,.06), 0 6px 18px -8px rgba(35,36,39,.22)`): resting objects: photo wells, photo labels, panels.
- **Lift** (`box-shadow: 0 2px 2px rgba(35,36,39,.07), 0 18px 40px -16px rgba(35,36,39,.35)`): floating objects: services dropdown, trade-band caption plates, dock panel.
- **Sheet on night** (`box-shadow: 0 30px 60px -30px rgba(0,0,0,.6)`): project sheets on the night field only.
- **Burgundy glow** (`0 8px 20px -10px rgba(105,9,36,.7)` on buttons, `0 16px 34px -14px rgba(105,9,36,.8)` on the dock): primary action only.

### Named Rules
**The Rules Before Shadows Rule.** Separate content with 1px seams and 2px graphite head rules first. A shadow is for an object that physically rests on, or floats over, the board.

## Shapes

Corners are nearly square, like cut sheet material: 2px for fields, photo labels, toggles and tags; 3px for buttons, panels, sheets and photo wells; 4px for hero tiles, the strip and instrument panels. The only round shapes are the 4px copper dot separators. Borders are 1px hairlines; ruled tables open with a 2px graphite rule. List bullets are 10-12px copper hairlines, not dots or glyph icons. Icons are inline SVG sprites at 18-24px.

## Components

### Buttons
Solid, square-cornered and heavy, set in Archivo 700.
- **Shape:** near-square (3px), 52px tall, 24px side padding; small variant 42px tall, 16px padding.
- **Primary:** burgundy with paper text, an inner top highlight and a burgundy glow. Used for every WhatsApp action. Hover goes to pressed burgundy.
- **Line:** 1px graphite outline on transparent; hover fills graphite with paper text. Used for "Request a quote", "View the service" and secondary package buttons.
- **On night:** ghost with `night-ink-2` outline; hover fills night ink.
- **On burgundy (closing band):** paper fill with burgundy text, or a ghost with a 60% paper outline.
- **Press:** every button moves down 1px on `:active`. Disabled is 45% opacity.
- **Arrow link:** Archivo 700 text with an 18px arrow that slides 3px forward on hover.

### Hero mosaic (signature)
Four trade photos in a 2 x 2 grid, each a link to its service page. A tile is a photo well with a 4px corner, hairline border and plate shadow; a paper label pinned in its lower corner holds the spec code over the trade name. Hover or focus scales the photo 1.04 and fills the label burgundy, with the code in pale pink (`#e9c9d0`). From 900px the right-hand column sits 48px lower.

### Trade plates
Four identical paper plates on one rail, joined by 1px strong-seam gaps inside a 4px frame: a head row (copper code, service count) over a hairline, a 4:3 photo well that bleeds to the plate edges, the title and blurb, a copper-bulleted capability list, and an arrow link. Hover turns the plate white, scales the photo 1.035 and turns the link burgundy. The whole plate is one link.

### Project sheets (signature)
Real projects as drawing sheets on the night field: paper, 3px corners, the deep sheet shadow, title, summary, copper-bulleted scope, a faint sheet mark at top right (copper on IT and AC sheets), and a three-cell title block (Sheet code, Location, Trade) with uppercase micro-labels over Archivo values.

### Photography
Self-hosted Pexels photos in `public/photos/` (sources in `PHOTO-CREDITS.md`; mapped by spec code at the top of `build/render.js`). Every photo is a natural, documentary scene of the trade at work, never a staged handshake or a glowing-globe concept. Photos sit in hairline-bordered wells on `ivory-deep` with 3px corners, cropped 16:9 (headers, bands) or 4:3 (cards), with width/height, `srcset` and lazy loading.
- **Trade bands (home):** one full-bleed band per trade, joined by 1px seams. From 900px the photo fills the band and the copy sits on a paper plate with the lift shadow, alternating left and right; below 900px the plate stacks under the photo. The photo scales 1.03 on hover.
- **Service header:** the trade photo fills the hero's right column (4:3, plate shadow).
- **Service items:** each item's lead column opens with its own 4:3 photo (16:9 under 900px).
- **Project sheets:** a 16:9 photo above the sheet body, labelled "Representative photo" until real job photos replace it.

### Ruled tables
Standards (spec code, title, description in 120px / 1fr / 2fr columns), the IT pricing schedule (name with code, price, inclusions, action), service items (4fr lead with title, code and "Ask about this" button / 7fr two-column spec list) and contact lines all open with a 2px graphite rule and separate rows with 1px strong seams. The featured pricing row is raised onto paper with a 1px strong-seam outline and a burgundy tag. Service spec lists show 8 items and fold the rest into a "Show all N" disclosure.

### Instrument panels and inputs
The estimate and booking tools are paper panels (4px corners, plate shadow) with a ruled head. Fields are white, 50px tall, 2px corners, 1px strong-seam border; hover goes to dark aluminium; focus sets a graphite border with a 3px burgundy ring at 18% opacity. Invalid fields take a burgundy border and burgundy tint with bold burgundy error text below. Segmented controls, day and slot pickers are joined white cells that fill graphite when chosen. The estimate readout is an ivory well with a heavy tabular figure and always reads as an estimate.

### Navigation
A sticky 72px header in translucent ivory (92%, 10px blur) over a seam rule: logo and wordmark with an uppercase "General Contracting" subline, Archivo 600 links that turn burgundy on hover, the current page marked by a 2px burgundy underline, a Services dropdown (a two-column paper panel of the four trades with code, name and blurb), an EN / Arabic toggle, and the WhatsApp button. Under 1080px a 48px menu button opens a full-height ivory sheet that wipes down (clip-path), listing trades in large Archivo with their codes. Service pages add a sticky subnav that underlines the section in view in burgundy.

### WhatsApp dock and action bar
Desktop: a burgundy 3px-cornered "Chat on WhatsApp" button fixed bottom-right (on the home page it appears only once the hero has scrolled away), opening a paper panel with a graphite header and one prefilled chat link per trade. Under 1080px: a fixed paper action bar with WhatsApp (burgundy, wider), call and quote, 60px tall and clear of the safe area. Both hide while the mobile menu is open.

### Footer
The drawing title block: a night field with a ruled block of four cells (brand, services, company, contact) at 18% night-ink rules, uppercase micro-headings, and a legal strip below.

### Closing band
The single full-bleed burgundy field, at the end of service and content pages, holding the closing headline, a pale-pink lede (`#ead3d8`, 8.9:1) and paper / ghost-paper buttons.

## Motion

Motion uses GSAP and ScrollTrigger, loaded on demand, with an expo-out character (`cubic-bezier(.16,1,.3,1)` in CSS; `expo.out` in GSAP) and three CSS durations: 140ms (button and field state), 260ms (hovers, dropdowns, panels), 520ms (menu sheet, plate image zoom).

- **Entrance:** one authored hero entrance per page. Hero copy children rise 22px from 0 opacity and 6px blur over 0.9s, staggered 0.07s. The hero mosaic tiles rise 28px over 1.1s, staggered 0.08s, 0.1s later (transform only, so the photos paint immediately).
- **Scroll depth:** the hero mosaic scrubs 4% upward as the hero scrolls out; copy does not move.
- **Reveals:** `[data-reveal]` elements below 92% of the viewport at load rise 24px and fade in once, in batches staggered 0.06s over 0.8s. Elements already on screen are never hidden.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, GSAP never loads (no entrance, scrub or reveals), smooth scrolling is off, and every CSS transition and animation is cut to 1ms. All content is visible on load.

**The One Entrance Rule.** A page gets one authored entrance at the top. Everything after it reveals quietly or not at all.

## Proof and honesty

Proof is part of the visual system: the site shows real things or nothing.

**The Real Proof Only Rule.** Only evidenced claims appear: 45+ projects, the four real projects (Business Bay office IT, Al Ain 120 TR VRF, RAK 3-phase industrial power, Dubai AWS migration), seven Emirates, "from" prices for IT packages, and an instant calculator that is labelled as an estimate. Testimonials, star ratings, review counts, client logos, certifications or licence numbers, and live-activity pop-ups are not shown, because none exist yet.

**The Honest Placeholder Rule.** Where proof is not yet available, say so plainly (the client stories page reads "Client stories are being recorded" and is noindexed) and point to the project sheets or WhatsApp. Never fill the gap with invented quotes, faces or metrics.

**The Documentary Photo Rule.** Every image is a real photograph of the work (stock for now, Auxonium's own over time). No 3D renders, illustrations or concept imagery stand in for a trade.

**The Representative Photo Rule.** Stock photos illustrate a service; they never pose as Auxonium's own work. Next to a real project, a stock photo carries a visible "Representative photo" label. Replace stock with real job photos as they become available.

## Do's and Don'ts

### Do:
- **Do** set every page on ivory with the tile seam grid behind the hero, and keep section padding on the tile (96px desktop, 64px phone).
- **Do** give every trade, service, standard, package and project its own AX spec code, set beside the thing it labels.
- **Do** use ruled tables (2px graphite head, 1px strong-seam rows) for lists of services, standards, prices and contacts.
- **Do** keep burgundy for WhatsApp and other primary actions, the one active selection, the current location, focus and errors.
- **Do** use copper-ink for copper text and plain copper only for hairline bullets, dots and marks.
- **Do** keep WhatsApp one tap away on every page: header button, dock on desktop, action bar on phones.
- **Do** keep motion transform-only and skip it entirely under reduced motion.
- **Do** use logical properties and test every component in Arabic RTL with Noto Kufi Arabic.

### Don't:
- **Don't** use a stock hero photo over four icon cards, or present a stock photo as a photo of an Auxonium job.
- **Don't** put a spec code or any small uppercase label above a heading as a section kicker.
- **Don't** add gradients, glass panels or decorative glows; the only glow is the burgundy shadow on primary actions.
- **Don't** use burgundy as a second decorative accent.
- **Don't** use `copper` for text (3.3:1) or `graphite-3` on `ivory-deep` (4.1:1).
- **Don't** round corners past 4px. The only round shapes are the copper dot separators.
- **Don't** show testimonials, ratings, client logos, certifications or activity pop-ups that are not real.
- **Don't** hide content that is already on screen for a reveal, or run any entrance when reduced motion is on.
