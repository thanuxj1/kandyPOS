---
name: KandyCoder
description: Any software a business needs, made in Kandy, shown as working screens on a dark studio stage.
colors:
  night: "#141614"
  night-2: "#1b1e1b"
  panel: "#202420"
  rule: "#2c312c"
  snow: "#eef1ec"
  fog: "#a2aaa0"
  leaf: "#7bc832"
  leaf-bright: "#9be04f"
  leaf-ink: "#0f140c"
  leaf-deep: "#26361a"
  screen: "#f5f6f3"
  screen-line: "#e3e6df"
  screen-ink: "#1a1d1a"
  bezel: "#0d0f0d"
typography:
  display:
    fontFamily: "Inter Tight, Inter, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6.4vw, 4.75rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Inter Tight, Inter, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.4vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Inter Tight, Inter, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "0.06em"
  brand:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.01em"
rounded:
  none: "0px"
  screen: "8px"
  bezel: "14px"
  dot: "9999px"
spacing:
  gutter: "20px"
  heading-gap: "40px"
  section: "76px"
  section-lg: "96px"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.leaf-ink}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.leaf-bright}"
  button-ghost:
    textColor: "{colors.snow}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-ghost-hover:
    backgroundColor: "{colors.panel}"
  icon-button:
    textColor: "{colors.snow}"
    rounded: "{rounded.none}"
    size: "44px"
  showcase-tab:
    textColor: "{colors.fog}"
    rounded: "{rounded.none}"
    padding: "0 14px"
    height: "44px"
  demo-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.snow}"
    rounded: "{rounded.none}"
    padding: "20px"
  service-tile:
    backgroundColor: "{colors.night}"
    textColor: "{colors.snow}"
    rounded: "{rounded.none}"
    padding: "22px"
  service-tile-hover:
    backgroundColor: "{colors.night-2}"
  service-tile-cta:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.leaf-ink}"
    rounded: "{rounded.none}"
    padding: "22px"
  icon-tile:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.leaf}"
    rounded: "{rounded.none}"
    size: "44px"
  announcement-bar:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.leaf-ink}"
    padding: "10px 16px"
  site-header:
    textColor: "{colors.fog}"
    height: "64px"
  app-bar:
    backgroundColor: "{colors.night-2}"
    textColor: "{colors.fog}"
    rounded: "{rounded.none}"
    height: "64px"
  app-bar-action:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.leaf-ink}"
    rounded: "{rounded.none}"
    size: "60px"
  faq-row:
    textColor: "{colors.snow}"
    height: "68px"
---

# Design System: KandyCoder

## Overview

**Creative North Star: "The Night Studio"**

KandyCoder's homepage is a studio after dark. A near-black charcoal ground with a faint green cast holds tight, confident display type, hairline rules and one bright accent: KandyCoder's own leaf green, the colour of the logo's gradient end. Everything else is snow, fog and shades of night. The work is shown, not described: a framed screen in the hero plays through example systems (POS, online shop, LMS, WhatsApp AI), and every demo card carries its own small working screen. The visitor is meant to feel they have walked into a premium studio that happens to be local.

The world moves. Hero words rise in one by one, sections slide up as they arrive, a line draws itself through the steps, businesses drift past in a marquee, and on phones the cards swipe and an app-style bottom menu slides up once the visitor starts scrolling. Motion is always a single expo-out curve, always stoppable (tapping a showcase tab stops autoplay; hovering the marquee pauses it), and switches off under reduced motion.

The only light surfaces in the world are the mock screens, which are illustrations: they hold invented example data (shop items, prices, a chat) and never pose as real client records. Real proof comes from the demo systems in the database; testimonials are not shown because the ones on file are examples.

**Key Characteristics:**
- Charcoal night ground (#141614) with green-cast neutrals; one accent, leaf green (#7bc832).
- Inter Tight 600 display with tight negative tracking; Inter for reading; Barlow Condensed only in the logo.
- Square chrome everywhere; rounded corners live only inside the mock product screens.
- Hairline 1px rules and inset rings instead of filled cards; depth by tone, blur and soft leaf glow.
- Scroll-reveal motion on one expo-out curve; swipe carousels and an app-style bottom bar on phones.

## Colors

A night palette of green-tinted charcoals and greys, lit by a single leaf green.

### Primary
- **Leaf** (#7bc832): the brand accent and the one thing that acts. Primary buttons, the announcement bar, the services CTA tile, the raised WhatsApp button, active states (showcase tab progress, carousel dot, app-bar icon, steps line and numbers, open FAQ icon), demo category labels, the accented half of the hero headline, marquee dots, text selection and the keyboard focus ring. It is also the logo gradient's end.
- **Leaf Bright** (#9be04f): hover state of every leaf-filled control only.
- **Leaf Ink** (#0f140c): text and icons on leaf (9.0:1).
- **Leaf Deep** (#26361a): secondary text on the leaf CTA tile.

### Neutral
- **Night** (#141614): the page ground, tile backgrounds in the services grid, step number plates.
- **Night 2** (#1b1e1b): the closing CTA band, tile hover, the app-bar body.
- **Panel** (#202420): demo cards, icon tiles, ghost-button hover.
- **Rule** (#2c312c): every hairline, border, inset ring, the undrawn steps line and the scrollbar thumb.
- **Snow** (#eef1ec): headings, primary text, active labels.
- **Fog** (#a2aaa0): secondary text, nav links at rest, inactive tabs (7.6:1 on night, 6.6:1 on panel).

### Illustration (mock screens only)
- **Screen** (#f5f6f3), **Screen Line** (#e3e6df), **Screen Ink** (#1a1d1a): the light app UI drawn inside the device frame and demo cards. Pastel product swatches inside these screens are illustration and carry no system meaning.
- **Bezel** (#0d0f0d): the device frame and demo-art backdrop.

### Named Rules
**The One Light Rule.** Leaf is the only saturated colour on the night ground. It marks what acts or what is active; it is never a decorative border or a large background except the announcement bar, the services CTA tile and the raised WhatsApp button. Leaf text on night is allowed (8.8:1).

**The Green Cast Rule.** Every neutral carries the same faint green hue as the ground. A new grey is pulled from night, night-2, panel, rule, fog or snow, never a pure or blue-grey.

## Typography

**Display Font:** Inter Tight (fallback Inter, system-ui), weights 500/600/700, used at 600 with negative tracking for every heading.
**Body Font:** Inter (fallback system-ui) for all reading copy, labels and controls.
**Brand Font:** Barlow Condensed 700, loaded only for the KANDYCODER wordmark.

### Hierarchy
- **Display** (600, clamp(2.5rem, 6.4vw, 4.75rem), line-height 1.05, -0.025em, max 15ch): the hero headline only; its second clause is leaf.
- **Headline** (600, clamp(2rem, 4.4vw, 3.25rem), line-height 1.05, -0.025em): one per section, centred. The closing CTA runs to clamp(2.1rem, 5vw, 3.75rem); the 404 numeral to 9rem at -0.04em.
- **Title** (600, 20px, -0.02em; 22px on demo cards): service, step and demo names.
- **Lead** (400, 17px, 18px from 640px, fog, max 54ch): the hero sub-line.
- **Body** (400, 16px, fog, max 46 to 52ch): section intros and FAQ answers. FAQ questions are 18px 500 snow.
- **Body-sm** (400, 15px, fog): card, tile and step copy; nav links.
- **Label** (600, 12px, uppercase, 0.06em, leaf): the demo category on cards.

### Named Rules
**The Tight Display Rule.** Headings are Inter Tight 600 at line-height 1.05 with -0.02 to -0.025em tracking; reading copy is never set in Inter Tight or Barlow Condensed.

## Layout

One centred container, max 1200px, with 20px side gutters. Sections open at 76px top padding (96px from 1024px) and are centred: heading block, then content 40px below. The closing CTA sits 110px below the FAQ as a full-bleed night-2 band with 90px vertical padding. The hero is centred text over a device frame up to 980px wide, followed by a full-bleed marquee strip ruled top and bottom.

Below 1024px, demo cards (84% wide, max 380px) and service tiles (74% wide, max 320px) become horizontal snap-scroll rails that bleed to the screen edges with hidden scrollbars. From 1024px, services become a 4-column grid with 1px rule gaps; demo cards keep the rail with arrows and dots on every screen size. Steps stack with a vertical line at 21px on phones and run as four columns on a horizontal line from 1024px. The app bar floats 10px from the sides and bottom (plus safe area) below 1024px, so the footer carries 120px bottom padding there. Breakpoints are Tailwind defaults (640, 768, 1024). The page clips horizontal overflow and has no sideways scroll at 320px.

## Elevation & Depth

Mostly flat and tonal: surfaces separate by stepping night to night-2 to panel and by 1px rule hairlines or inset rings. Lift is reserved for the things that should feel like objects on the stage.

**Shadow Vocabulary:**
- **Stage drop** (`0 40px 80px -30px #000`): the hero device frame. Demo-art windows use the smaller `0 20px 40px -10px #000`.
- **Leaf lift** (`0 10px 24px -6px rgba(123,200,50,0.5)`): the raised WhatsApp button in the app bar only.
- **Leaf glow** (radial-gradient closest-side, leaf at 0.14 to 0.22 alpha to transparent): behind the hero device (blurred), the closing CTA and the 404 page.
- **Inset ring** (`inset 0 0 0 1px var(--color-rule)`; 2px on step numbers): outlines ghost buttons, icon buttons, tabs and icon tiles without changing their size.
- **Glass**: the sticky header (night at 80%, `backdrop-blur-md`) and the app bar (night-2 at 90%, `backdrop-blur-lg`).

### Named Rules
**The Stage Light Rule.** Only the hero device, demo screens and the WhatsApp action cast shadows, and a soft leaf glow sits only behind the hero device, the closing CTA and the 404 numeral; page chrome, cards and tiles stay flat and use tone and hairlines.

## Shapes

Site chrome is square (0px): buttons, cards, tiles, tabs, the header CTA, the announcement badge, the app bar and its raised button. Round forms are limited to small dots (marquee dots, the three window dots) and everything inside the mock screens, which imitate real app UI: bezel 14px, screen 8px, inner cards 6 to 8px, chat bubbles 10px, progress bars full-round. Borders are 1px rule; the steps line is 2px. Active carousel dots stretch from a 7px square to a 22px bar.

### Named Rules
**The Square Chrome Rule.** If it belongs to the KandyCoder site, its corners are square; if it is drawn inside a mock screen, it may round like the app it imitates.

## Components

### Primary Button
Solid leaf, quietly loud. Leaf fill, leaf-ink 16px semibold Inter, 52px tall, 24px horizontal padding, square, often led by a 20px WhatsApp mark. Hover lifts to leaf-bright; press scales to 0.97; focus shows the 2px leaf ring at 3px offset. The desktop header version is 40px tall, 16px padding, 14px text. Labels say where they go ("Get a free demo on WhatsApp", "WhatsApp us").

### Ghost Button
Transparent, snow text, 1px inset rule ring, 52px tall, square, with a trailing arrow or leading phone icon. Hover fills panel.

### Icon Button
44px square, inset rule ring, a 16px arrow; used for carousel previous and next. Disabled drops to 40% opacity.

### Device Showcase (signature)
A bezel frame (#0d0f0d, 14px radius, three window dots, stage drop and blurred leaf glow) around a 16:9 light screen that cross-fades (700ms, scale 1.02 to 1) through four example systems every 3.6s. Each screen animates its own content: progress bars fill, chat bubbles arrive in turn. Below sit 44px square tabs with inset rule rings; the active tab is snow with a 2px leaf progress bar that fills over the dwell. Tapping a tab shows that screen and stops autoplay; reduced motion never autoplays.

### Demo Card
A swipe card from the database: panel ground, 1px rule border (lighter on hover), a mini mock screen on top, then a leaf category label, a 22px title, fog description, and a 44px "Open live demo" or "Ask for access" line with an arrow that nudges up-right on hover. Arrows and stretch-dots sit centred below; a polite live region announces the current card.

### Service Tile
Night tile with a 44px panel icon tile (leaf line icon, inset ring), 20px title and 15px fog copy, min 220px tall. Swipe cards with rule borders on phones; on desktop a borderless cell in a 4-column grid whose 1px gaps show rule. The last tile is a leaf CTA ("Not sure what you need?") with a leaf-ink arrow tile.

### Steps
Four numbered steps on a 2px rule line. When revealed, a leaf line draws over it (1.6s) and each 44px number plate turns its ring and numeral leaf in turn, 400ms apart.

### FAQ Accordion
Rule-ruled rows, max 760px, each a 68px-minimum button with an 18px question and a 24px plus that rotates 45deg and turns leaf when open. Answers expand by grid-row transition. Questions and answers are also emitted as FAQPage JSON-LD.

### Navigation
A full-width leaf announcement bar ("FREE" badge in leaf-ink) above a sticky 64px header: night at 80% with backdrop blur, rule underline appearing after 10px of scroll, logo left, fog links at 15px (snow on hover) and a leaf CTA from 1024px; on phones a 44px call icon replaces both.

### App Bar (phones)
A floating 64px night-2 glass bar, inset 10px, with five slots: Home, Services, a raised 60px leaf WhatsApp button (lifted 14px, leaf lift shadow), Demos, Steps. It slides up (500ms expo-out) after 200px of scroll and marks the section in view: the active label turns snow and its icon leaf.

### Marquee
A full-bleed strip between rules, edges faded by a mask, listing business types in 17px fog with 6px leaf dots, looping every 32s; pauses on hover or focus; a screen-reader sentence carries the list.

### Logo
The approved KANDYCODER wordmark, Barlow Condensed 700 uppercase, -0.01em, gradient white to #c9e6a6 to #7bc832; 28px in header and 404, 24px in the footer. Never recoloured or restyled.

## Do's and Don'ts

### Do:
- **Do** build on night (#141614) with snow (#eef1ec) and fog (#a2aaa0) text, rule (#2c312c) hairlines, and leaf (#7bc832) for whatever acts or is active.
- **Do** set headings in Inter Tight 600 at line-height 1.05 and -0.025em, and reading copy in Inter.
- **Do** keep buttons, cards, tiles and bars square; round only inside mock screens.
- **Do** animate with the single expo-out curve (cubic-bezier(0.16, 1, 0.3, 1)), reveal sections once on scroll, and switch all of it off under prefers-reduced-motion.
- **Do** let the visitor stop any autoplay: a tap stops the showcase, hover or focus pauses the marquee.
- **Do** turn horizontal sets into snap-scroll swipe rails below 1024px, with arrows, dots and a live region where position matters.
- **Do** keep every tap target at least 44px and the page free of sideways scroll at 320px.
- **Do** fill mock screens only with invented example data, labelled as example screens.

### Don't:
- **Don't** introduce a second accent colour or a neutral without the green cast.
- **Don't** put shadows or glows on chrome, cards or tiles; they belong to the device, demo screens, the WhatsApp action and the closing-CTA and 404 backdrops.
- **Don't** show testimonials or client names that are not real.
- **Don't** set Barlow Condensed anywhere but the logo.
- **Don't** bring back the falling letters hero, the intro scramble or snowfall.
