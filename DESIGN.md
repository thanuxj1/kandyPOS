---
name: KandyCoder
description: Any software a business needs, made in Kandy, ordered like a line on a shop counter bill book.
colors:
  cover: "#14251a"
  cover-deep: "#0f1d14"
  cover-line: "#2a4133"
  mist: "#b8c7b8"
  paper: "#fbfbf7"
  ink: "#1d2230"
  ink-lift: "#2a3042"
  carbon: "#2b4bb0"
  duplicate: "#e8b9c4"
  leaf: "#7bc832"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(3.1rem, 9.5vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "0em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.6rem, 6vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "0em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0em"
  hand:
    fontFamily: "Caveat, cursive"
    fontSize: "28px"
    fontWeight: 500
    lineHeight: 1.25
  body:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.625
  body-sm:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.33
    letterSpacing: "0.05em"
rounded:
  none: "0px"
  dot: "9999px"
spacing:
  gutter: "20px"
  gutter-sm: "32px"
  stack: "48px"
  section: "80px"
  section-lg: "112px"
components:
  button-send:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "56px"
  button-send-hover:
    backgroundColor: "{colors.ink-lift}"
  button-call:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "64px"
  button-call-hover:
    textColor: "{colors.carbon}"
  stamp:
    textColor: "{colors.carbon}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "6px 12px"
  order-line:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.carbon}"
    typography: "{typography.hand}"
    height: "50px"
  input-handwritten:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.carbon}"
    typography: "{typography.hand}"
    height: "44px"
  nav-call:
    backgroundColor: "{colors.cover}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  contact-bar:
    backgroundColor: "{colors.cover-deep}"
    textColor: "{colors.paper}"
    padding: "12px"
    height: "48px"
---

# Design System: KandyCoder

## Overview

**Creative North Star: "The Shop Counter Bill Book"**

Every KandyCoder surface is a page from the carbon bill book that sits on a Kandy shop counter. A dark bottle-green cover holds sheets of white bill paper ruled in carbon blue; under each top sheet lies a pink duplicate carrying a faint blue impression. Headings are printed in condensed caps, entries are written by hand in blue pen, status is a rubber stamp, and sections part along perforated tear lines. The visitor does not read a brochure; they fill in an order and send it.

The world is deliberately physical and flat: sheets sit on sheets, offset by a few millimetres and a fraction of a degree, never floated on soft shadows. Colour comes from materials (cover, paper, carbon, duplicate) rather than from a brand palette, and the brand green is kept out of the material world so that it reads as the one thing that acts. It rejects the dark-tech SaaS landing page: a headline, two buttons and a row of icon cards.

**Key Characteristics:**
- Cover green ground, white paper sheets, carbon-blue rules and handwriting, pink duplicates.
- Condensed uppercase print for headings, Caveat handwriting for anything the customer "writes", Atkinson Hyperlegible for reading.
- Square corners everywhere; the only round thing is the green send dot.
- Perforations, ruled lines and stamps instead of cards, dividers and badges.
- No shadows; depth is a second sheet lying underneath.

## Colors

A material palette: the book's cover, its paper, its carbon and its duplicate sheet, plus one green signal.

### Primary
- **Bottle-Green Cover** (#14251a): the page ground, nav and every dark section. Also the default perforation hole colour where paper meets cover.
- **Deep Cover** (#0f1d14): the footer, the mobile menu panel and the fixed mobile contact bar; the book's back board.
- **Cover Seam** (#2a4133): hairline borders on the cover (nav underline, hero definition list rules, ghost call button outline).

### Secondary
- **Carbon Blue** (#2b4bb0): rules on paper, handwritten entries, pen ticks, stamps, order-sheet title, the highlighted half of a headline, focus rings on paper and text selection.
- **Duplicate Pink** (#e8b9c4): the sheet lying under the order form, the carbon-copy message preview and the filed-demos register. Never a text colour.

### Neutral
- **Bill Paper** (#fbfbf7): top sheets and light sections; the headline colour on the cover.
- **Counter Ink** (#1d2230): text on paper and the solid send button. Secondary text is the same ink at 70 to 85% opacity, never a new grey.
- **Ink Lift** (#2a3042): hover state of solid ink buttons only.
- **Mist** (#b8c7b8): body and secondary text on the cover, nav links at rest.

### Tertiary
- **Leaf** (#7bc832): the logo gradient end, the single dot inside a send/WhatsApp action, and the focus ring on the cover.

### Named Rules
**The One Green Dot Rule.** Leaf never fills a surface, a button, a border or text. It is the logo's gradient end, a 10 to 12px dot inside the action that sends to WhatsApp, and the keyboard focus ring on the dark cover. If green appears anywhere else, it is wrong.

**The Materials Not Colours Rule.** Every colour names a thing in the bill book. A new colour needs a new material in the book to justify it; tints of ink by opacity cover secondary text.

## Typography

**Display Font:** Barlow Condensed (fallback Arial Narrow), weights 600/700/800, always uppercase. The printed type of the bill book and the approved logo face.
**Body Font:** Atkinson Hyperlegible (fallback system-ui), 400/700, for anything the visitor must read quickly on a phone.
**Hand Font:** Caveat 500/600, for anything written into the book: order lines, form input, the date, step and row numbers, the carbon-copy message.

### Hierarchy
- **Display** (800, clamp(3.1rem, 9.5vw, 6rem), line-height 0.9, balanced wrap): the single hero headline.
- **Headline** (800, clamp(2.6rem, 6vw, 4.5rem), line-height 0.92; the closing slip runs up to 5rem): one per section.
- **Title** (700, 26 to 30px, line-height 1, uppercase): order-sheet title, demo system names, step names, definition terms (20px), "Demo & quote".
- **Hand** (Caveat 500, 25 to 28px entries; 44px for step numerals; 22 to 24px for the carbon copy): written entries in carbon blue.
- **Body** (400, 18px on lg 20px, line-height 1.625, max 34 to 36rem): section intros. **Body-sm** (16px) for row descriptions and step copy; 13 to 15px for notes.
- **Label** (700, 12px, uppercase, 0.05em tracking, ink at 70 to 85%): printed field labels on the form and register column heads.

### Named Rules
**The Print or Pen Rule.** If the business prints it, it is Barlow Condensed caps; if the customer writes it, it is Caveat in carbon blue; if it must be read, it is Atkinson. Never set reading copy in Caveat or Barlow.

## Layout

A single centred column, max 1280px, with 20px side gutters (32px from 640px). Sections stack vertically at 80px padding (112px from 1024px); headings sit 48px above their sheet. The hero splits at 1024px into copy and a 560 to 600px order sheet column, the sheet spanning the full hero height; on phones the headline comes first, the sheet directly after, and the definition list moves below the sheet. The demo register is a four-column table at 768px (56px number, system, description, 190px demo) and a two-column number-plus-stack list below. Steps run as one strip: one column, two at 768px, four at 1280px. Breakpoints are Tailwind defaults (640, 768, 1024, 1280). Below 1024px a fixed contact bar sits at the bottom, so the footer carries 112px bottom padding.

## Elevation & Depth

No box shadows anywhere. Depth is physical layering: a duplicate sheet sits beneath the order form, offset 10 to 14px right and 12 to 16px down and turned 0.8deg, and the carbon-copy strip tucks under the form inset 8 to 14px each side. Sections change by material (cover to paper to cover) joined by a perforation.

**Shadow Vocabulary:** none.

### Named Rules
**The Sheet Under Sheet Rule.** To lift something, put another sheet under it; never add a shadow, glow or blur.

## Shapes

Square corners throughout (0px). The only curve is the 12px leaf dot (10px in the contact bar). Borders are print-weight: 1px seams on the cover, 2px carbon or ink rules on paper, 3px stamp frames, 2px dashed ink between stacked stubs. Signature forms:
- **Ruled line:** a 1px carbon rule at 22% opacity under each order line and register row.
- **Perforation:** a 14px strip of 7px holes every 18px, hole colour set to the material on the other side (cover on paper, paper on cover).
- **Stub perforation:** the vertical version, holes every 18px, between side-by-side stubs.
- **Stamp:** bordered caps text, rotated -2 to -8deg, roughened by the page-level `#stamp-ink` SVG filter.

## Components

### Send Button (primary action)
The only solid button. Ink (#1d2230) block, paper text, bold 18 to 20px Atkinson, 56px tall in the order form and 64px on the closing slip, full width of its column, square. A 12px leaf dot leads the label. Hover lifts to Ink Lift and scales the dot 125%; active nudges 1px down. Labels state where it goes ("Send order on WhatsApp", "Message us on WhatsApp").

### Call Button (secondary action)
Paper ground, 2px ink border, ink text with a stroke phone icon, 64px tall. Hover turns border and text carbon. On the cover, the call link is a 1px seam-bordered ghost (nav) or a seam-bordered half of the contact bar.

### Order Sheet (signature)
A paper form under a perforated top edge, on a rotated duplicate sheet. Header: "Order No. 0001" in carbon title caps over a 2px carbon rule, with the business line and a handwritten date at right. Seven ruled order lines, each a 48 to 50px checkbox row: row number, an 18px square box, the service in Caveat, a short note right-aligned. Ticking draws a hand-stroked carbon tick (300ms). Below: two handwritten inputs, a "Demo & quote" total line with a FREE stamp, the send button, a reassurance line, and the carbon-copy strip on pink showing the live WhatsApp message. Sending tears the perforation away (500ms) and stamps "Sent to WhatsApp".

### Handwritten Input
No box: a 2px ink underline, 44px tall, Caveat 26px carbon entry, Atkinson placeholder at 16px. Focus turns the underline carbon. Labelled by a printed label above.

### Demo Register
Filed on a duplicate-pink sheet under a perforation, an ink-ruled table of live demos. Each row is one link: Caveat number, system name in title caps (carbon on hover), description, and a status stamp: carbon "Open live demo" or ink "Ask for access" when locked. Hover straightens the stamp.

### Step Stubs
Four stubs on one paper strip separated by stub perforations (dashed rules when stacked). Caveat numeral at 44px in carbon, title caps, ink-75% body.

### Closing Slip
A full-width paper slip with a perforated top edge: headline left, send and call buttons right, location line under.

### Navigation
72px (80px desktop) cover bar with a seam underline: logo left, Mist links that turn paper with an underline on hover, and a seam-bordered call link. Below 1024px a 44px menu button opens a Deep Cover panel of Barlow caps links. The fixed mobile contact bar pairs a seam-bordered "Call us" with a paper "WhatsApp" button carrying the leaf dot.

### Logo
The approved KANDYCODER wordmark, Barlow Condensed 700 uppercase, gradient white to #c9e6a6 to #7bc832, always on cover. Never recoloured or restyled.

## Do's and Don'ts

### Do:
- **Do** build every new surface from the book's materials: cover (#14251a) ground, paper (#fbfbf7) sheets, carbon (#2b4bb0) rules and writing, duplicate (#e8b9c4) underlays.
- **Do** join sections of different material with a perforation whose hole colour is the material across the tear.
- **Do** set headings in uppercase Barlow Condensed 800 at line-height 0.9, customer entries in Caveat carbon, and reading copy in Atkinson Hyperlegible.
- **Do** put the leaf dot only inside actions that open WhatsApp or send an order.
- **Do** use stamps for status (Free, Open live demo, Ask for access, Sent), tilted -2 to -8deg with the stamp-ink filter.
- **Do** keep tap targets at least 44px and keep the fixed Call / WhatsApp bar on screens below 1024px.
- **Do** honour reduced motion: the tick, tear and smooth scroll all switch off.

### Don't:
- **Don't** use Leaf (#7bc832) as a fill, border, text or highlight colour.
- **Don't** add box shadows, glows, background gradients or blurs; layer a sheet underneath instead (the logo's gradient is the one exception).
- **Don't** round corners on sheets, buttons or inputs.
- **Don't** build rows of icon cards or a headline-plus-two-buttons SaaS hero.
- **Don't** set body copy in Caveat or Barlow, or introduce new greys instead of ink at opacity.
- **Don't** bring back the falling letters hero, intro scramble, snowfall or Santa hat.
