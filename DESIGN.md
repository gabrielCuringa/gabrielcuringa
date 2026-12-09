---
name: Gabriel Curinga
description: One-page showcase of an independent mobile & web software engineer, in Corsica and remote.
colors:
  ink: "#151515"
  ink-soft: "#4a5354"
  ink-muted: "#647071"
  muted: "#808d8e"
  background: "#ffffff"
  surface: "#f3f4f4"
  border: "#dde1e1"
  surface-dark: "#151515"
  surface-dark-raised: "#222324"
  on-dark-muted: "#b7c0c1"
  device: "#0b0b0c"
  device-edge: "#5b5d60"
typography:
  display:
    fontFamily: "League Spartan, sans-serif"
    fontSize: "104px"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "League Spartan, sans-serif"
    fontSize: "48px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "League Spartan, sans-serif"
    fontSize: "48px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  title-small:
    fontFamily: "League Spartan, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  pitch:
    fontFamily: "League Spartan, sans-serif"
    fontSize: "34px"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  figure:
    fontFamily: "League Spartan, sans-serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "League Spartan, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "League Spartan, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "League Spartan, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.45
rounded:
  xs: "4px"
  sm: "10px"
  md: "14px"
  lg: "18px"
  xl: "24px"
  2xl: "40px"
spacing:
  related: "8px"
  block: "32px"
  columns: "64px"
  gutter-mobile: "20px"
  gutter: "32px"
  section: "80px"
  content-max: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.background}"
    typography: "{typography.body}"
    rounded: "16px"
    padding: "0 22px"
    height: "52px"
  services-surface:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: "6px"
  service-card:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "10px 20px 10px 10px"
  service-card-hover:
    backgroundColor: "{colors.background}"
  service-card-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.background}"
  icon-chip:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    size: "40px"
  tab-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "6px 12px"
  tab-chip-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.background}"
  step-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "24px"
  contact-panel:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.background}"
---

# Design System: Gabriel Curinga

Tokens live in `src/app/globals.css` (`@theme` and `:root`). When this file and the CSS disagree, the CSS is the truth: update this file.

## Overview

**Creative North Star: "The Semicolon"**

The system takes after the logo's sign: a precise piece of punctuation that structures without decorating. A semicolon joins two complete thoughts; the site does the same between what Gabriel does and what the client gets. The palette is near-monochrome and there is one typeface. Space is generous. The only flourish is the comma: one corner of buttons, chips and panels is left square (`rounded-bl-none`), echoing the comma under the dot. Colour on the page comes from real client screenshots, never from the interface.

Density is low and confident. Each section spends its boldness in one place (a large title, the dark contact panel, a device composition) and keeps the rest quiet. Interactive pieces feel tactile and crisp: stylised physical objects that sink when pressed and switch cleanly, without a gradual blend.

**Key Characteristics:**
- One family, League Spartan, from the display title down to the smallest label.
- A near-black ink on white, with three greys doing all the secondary work.
- The comma corner on every brand or action shape; plain containers stay fully rounded.
- Real device mockups as the only imagery.
- No drop shadows: depth comes from light against dark and from the mockups' own shadows.

## Colors

A near-monochrome palette: ink, white and a cool grey family. The client screenshots bring the colour.

### Primary
- **Deep Black** (ink): text, primary buttons, selected states, the active service card. It also serves as the dark panel colour (surface-dark).

### Neutral
- **Slate Grey** (ink-soft): body copy and secondary text on white. It is the lightest grey allowed for paragraphs.
- **Ash Grey** (ink-muted): captions and meta on white (the header's role line, « Références » and the client names, a project's client line, an app's support and the « Note technique » caption, the slide counter). It is the lightest grey that reads at 4.5:1 on white (5.1:1).
- **Steel Grey** (muted): the logo's dot and comma only. At 3.4:1 on white it never carries text.
- **White** (background): the page.
- **Very Light Grey** (surface): cards, step cards, project visuals, quiet chips, the icon chip's surround.
- **Hairline Grey** (border): hairlines, separators, input borders, and the hover state of surface pieces.
- **Section Black** (surface-dark): the contact panel. On it, primary text is white and secondary text is **Mist Grey** (on-dark-muted). Raised cards and chips use **Raised Charcoal** (surface-dark-raised), and lines are white at 6 to 14 % opacity.
- **Device Black** and **Device Edge** (device, device-edge): drawn device frames only.

### Named Rules
**The No Accent Rule.** The interface has no accent colour. If something needs to stand out, use ink, weight or size, never a new hue.

**The Readable Grey Rule.** Paragraphs are Slate Grey or darker on white, Mist Grey or lighter on dark. Short captions may go down to Ash Grey; Steel Grey never carries text.

## Typography

**Display Font:** League Spartan (with sans-serif)
**Body Font:** League Spartan (with sans-serif)

**Character:** one geometric family at 400, 500, 600 and 700. Tight negative tracking on the big sizes gives the titles their density; the small sizes stay open and plain.

### Hierarchy
- **Display** (700, 104px, 0.98): the hero title only. It steps down with Tailwind's scale on smaller screens (3.4rem → 7xl → 8xl).
- **Headline** (700, 30px → 48px from `sm`, -0.02em): every section `h2`. Its size is set once on `h2` in `globals.css`; never add a `text-*` size class to an `h2`.
- **Title** (700, 48px, 1, -0.03em): a large standalone title; 36px below `sm`. Not in use since the projects are sorted by product.
- **Title small** (600, 26px, 1.15, -0.02em): card and step titles.
- **Pitch** (500, 24px → 30px from `sm` → 34px from `xl`, 1.15, -0.02em): a service's pitch in its detail panel, Slate Grey with semibold ink keywords, at most 24ch. The one place body copy speaks at title size.
- **Figure** (700, 30px, 1, -0.03em): key figures such as user counts.
- **Lead** (400, 19px, 1.55): intro paragraphs and section descriptions, at most ~70 characters per line (`max-w-130`).
- **Body** (400, 16px, 1.5): default text.
- **Label** (600, 14px, 1.45): tags, captions, meta, segmented tabs.

### Named Rules
**The Sentence Case Rule.** Sentence case everywhere. There are no all-caps labels, except the two-letter language codes.

**The Cap Centring Rule.** League Spartan keeps more room below its capitals than above, so a line centred plainly in a shape sits about 0.13em high. Every label inside a shape (buttons, tabs, tags, chips, badges, the language switcher) is centred on its capitals with the `cap-center` utility: its box is trimmed to the capitals (`text-box`) and the trimmed room is given back evenly as margin, so the shape keeps its size and only the letters move. Put it on the label, never on the shape. Never name a utility `text-*`: `cn` would merge it away against the text size and colour classes.

**The Keyword Rule.** Inside a description, a few keywords may stand out in semibold ink against the Slate Grey text. They are marked `**…**` in the dictionary and rendered by `Highlighted`. Titles never highlight a single word.

## Layout

- **Content width:** 1280px (`max-w-7xl`), with 20px side gutters on mobile and 32px from `md`.
- **Sections:** each one fills the viewport below the 80px sticky header (`screen-section`: `min-height: 100svh − header`, with a scroll margin for anchors). Vertical padding is 80px (`py-20`).
- **Columns:** two-column layouts appear on `lg` (copy left, visual or description right) and stack into one column below.
  - In a section header, the description faces the title on `lg` and sits under it on smaller screens.
- **Alignment:** text is left-aligned. The hero is the one centred composition.
- **Spacing:** Tailwind's 4px scale. Related items sit 8 to 12px apart, blocks 32px, columns 64px.
- **Page rhythm:** the page is light from the hero to the projects. The dark contact panel closes it.
- **Numbering:** only for real sequences, such as method steps and slide position. A method step's number is a plain digit (no leading zero) in a 32px Deep Black chip with the comma corner, the same family as the icon chips; it is decorative, the `<ol>` carries the order. Borders appear only to separate content.

## Elevation & Depth

The system is flat. No UI element casts a drop shadow. Depth comes from the contrast between White, Very Light Grey and the dark contact panel, and from the shadows already baked into the device mockups. The sticky header is the one exception: once the page scrolls, it shows a 1px hairline (`0 1px 0` in Hairline Grey) over a 90 % white blur.

### Named Rules
**The Flat Rule.** Surfaces never lift. If a piece needs to stand apart, change its tone (surface → ink), not its elevation.

## Shapes

Radii grow with the element: 4px for small badges and fields, 10px for tags, check marks and tab chips, 14px for chips and icon chips, 18px for service cards and selected rows, 24px for cards and project visuals, 40px for large panels. Buttons use 16px. Never put the same radius on everything.

### Named Rules
**The Comma Corner Rule.** Brand and action shapes (buttons, chips, tags, icon chips, active cards, step cards, project visuals) drop their bottom-left radius (`rounded-bl-none`), echoing the logo's comma. Plain containers keep all four corners. On a service card, the comma appears only when the card is selected.

## Components

### Buttons
Direct and solid: one strong action per block.
- **Shape:** 16px radius with the comma corner, 52px high, 22px side padding.
- **Primary:** Deep Black fill, white 16px text, optional trailing arrow. On hover the arrow nudges 4px to the right (300 ms).
- **One action in the hero:** the primary stands alone. The way into the rest of the page is the scroll cue, not a secondary button.
- **Scroll cue:** at the foot of the hero, above the clients band, a centred link to the services: a Slate Grey 14px semibold label over a 44px Very Light Grey icon chip (comma corner) with a down arrow. On hover the label turns ink and the chip Deep Black. Once the hero has entered, the arrow drops 6px and settles three times, then rests; reduced motion keeps it still.
- **Focus:** one mark for every interactive element, set once in `globals.css`: a solid 2px outline in `--ring` (Deep Black), offset 2px (4px on text buttons and links whose shape is only text). The contact panel sets `--ring` to white. Never `outline-none` on a control: in Tailwind 4 it also removes the focus outline that `focus-visible:outline-*` would draw.

### Chips (tab chips, language switcher)
- **Style:** a Very Light Grey fill with Slate Grey 14px semibold text, a 10px radius with the comma corner, and 6px × 12px padding.
- **State:** the selected chip turns Deep Black with white text. The others darken their text to ink on hover.

### Cards / Containers
- **Corner Style:** 24px with the comma corner for step cards and project visuals.
- **Background:** Very Light Grey on white, Raised Charcoal on dark.
- **Shadow Strategy:** none (see The Flat Rule).
- **Border:** none. Separation comes from tone.
- **Internal Padding:** 24px.

### Navigation
- **Header:** sticky and 80px high, on a 90 % white blur. It carries the animated logo with its role line in Ash Grey, then the section links, the language switcher and the contact button. Only the logo is the home link (the role line sits outside it), so the link's spoken name contains all its visible text.
- **Skip link:** the keyboard's first stop, « Aller au contenu », hidden above the viewport until focused, then a Deep Black chip with the comma corner at the top left. It leads to `<main id="contenu">`.
- **Language switcher:** one option per locale of `i18n/config` (`locales`, named by `localeNames`), drawn like the Surface Tabs: the options sit on a Very Light Grey surface that surrounds them (14px radius with the comma corner, 4px inset), each a 28px-high, 10px-radius option in 12px semibold uppercase Slate Grey, centred on its capitals (see the Cap Centring Rule). Hover lifts an option to white and ink; the current locale is Deep Black with white text and the comma corner; a press sinks it like a tab. A shadcn ButtonGroup holds them, without joining their corners. Each code's accessible name starts with the visible code (« fr, Français »); an invisible extension makes each one 44px high to the touch.
- **Section links:** Body size (16px) medium, Slate Grey, ink on hover. The link of the section in view turns bold ink, and that is its only mark; a hidden bold copy of the label reserves its width so nothing shifts. It carries `aria-current="location"`. The section in view comes from `ActiveSectionProvider` (React context), which watches the `<main>` sections; the linked ids are `navSections` in `content/shared.ts`.
- **Mobile:** below `lg` the section links move to a menu button (40px Very Light Grey chip with the comma corner, Deep Black while open). It opens a panel hanging under the header: the section links in 24px semibold Slate Grey on hairlines, bold ink for the section in view, then a full-width Contact button. A disclosure, not a modal: Escape closes it and returns focus to the button; a link, a tap outside or widening past `lg` close it too.

### Service Card (signature)
Tactile and crisp: a stylised physical button.
- **At rest:** a compact card with no fill of its own: it sits on the shared services surface, with an 18px radius. It holds a 40px white icon chip (14px radius, comma corner) and the service name in 16px semibold ink. On hover the card turns white and its icon chip Very Light Grey.
- **Pressed:** the card sinks to 95 % in 100 ms (ease-out) and keeps its colour.
- **Released:** the card is selected. Fill, text, icon chip and the comma corner switch to Deep Black, white and white at 10 % in 75 ms, while the card springs back to full size with a slight overshoot (350 ms, `ease-spring`: `cubic-bezier(0.34, 1.56, 0.64, 1)`). Selection happens on release (click, Enter or Space), never on press or focus.
- **Layout:** a 2×2 grid up to `lg` (14px names on phones, 36px icon chips, hidden below 360px so the names fit), then one row. Every card is at least 44px high.

### Services Surface (signature)
The cards and the selected service's detail share one Very Light Grey surface (24px radius, comma corner), so the choice and its content read as a single object, like a segmented control and its page.
- **Inset:** 6px. The card radius (18px) plus the inset equals the surface radius (24px), so the corners stay concentric.
- **Detail:** no fill of its own (no card inside a card). Its text lines up with the cards' icon chips, 24 to 48px below them depending on the screen.
- **Pitch:** across the top of the panel, at most 34ch on `lg` (24ch below), in League Spartan medium at 24 to 34px, Slate Grey with its keywords in semibold ink. The service name is not repeated: the selected card already shows it, so it stays a visually hidden `h3`.
- **Offer areas:** a ruled spec sheet under the pitch, no bullets or check chips. Each area: its name in 18 to 20px semibold ink, then one sentence in Body Slate Grey. Below `lg` they are rows between hairlines (`border`); on `lg` they sit side by side in equal columns (3 or 4), each topped by its hairline, so the rules read as one line drawn in segments, pinned to the bottom of the panel so they fall at the same height on every service.
- **Constant height:** every detail stays mounted in the same grid cell, so the surface always takes the height of the longest one and never resizes when the selection changes. Inactive details are `invisible`: out of sight, the tab order and the accessibility tree.
- **Below:** one sentence on the agile way of working, in Slate Grey label type with its icon, as a link to the method section: light underline that turns ink on hover, a down arrow kept after the last word.

### Section Header (signature)
The Headline `h2` and a required Lead description in Slate Grey with its keywords highlighted, and nothing above them: **no kicker or eyebrow**, the title carries the section on its own (the hero's status pill is information, not a kicker).
- **Small screens:** the description sits 16px under the title.
- **`lg`:** a 12-column grid. The title leads on 7 columns; the description faces it on the last 5, flush with the right edge of the content it introduces, and both end on the same baseline (`align-items: last baseline`).

### Skills Sheet
The technical profile after the projects, written for recruiters and clients looking for a freelancer: groups by field (front-end, mobile, back-end, architecture, quality and CI/CD, cloud and tools). One row per group between hairlines (`border`), no cards and no sentences: the tags say it. On `lg`, the name in 20px semibold ink (no icon) on 3 of 12 columns, then the technologies as tags (comma corner, 14px) on the other 9, so the whole sheet fits one desktop screen (checked down to 1280×800). The main stack comes first, in Deep Black tags with white semibold text (spoken as such through a visually hidden suffix; no visible legend); the rest are Very Light Grey tags in medium ink. Stacked below `lg`. Technology names and the main stack live in `content/shared.ts` (not translated); group names in the dictionaries.

### Surface Tabs
The generic choice between a few views (`SurfaceTabs`, built from `SurfaceTab`, the same tab as the services): label-only cards on a Very Light Grey surface (24px radius, 6px inset, comma corner, concentric with the 18px cards), 44px high, Outfit semibold ink labels (14px, 16px from `sm`) with an optional count at 60 % opacity, shown from `sm`. The cards behave like the service cards: white on hover, a press that sinks them, Deep Black with white text and the comma corner once selected. Below `sm` the surface takes the full width and the cards share it, each at least as wide as its longest word: a label wraps between words or after a hyphen (« E-/commerce »), never inside one. From `sm` the surface fits the cards, on one line. Nothing is ever clipped.

### Tag
`Tag`: a short fact or a technology, 10px radius with the comma corner. Two tones: `ink` (Deep Black, white text) for what matters most, `surface` (Very Light Grey, ink text) for the rest. Size by context: 14px in the skills sheet, 12px on a product card.

### Media Card
`MediaCard`: a header, a media slot, the text and an optional footer, with no fill or border of its own. It spans four rows of its parent grid (`grid-rows-subgrid`), so cards side by side align their headers, media, text and footers on the same lines.

### Carousel
`Carousel`: a horizontal scroll-snap track with previous and next arrows (44px Very Light Grey chips with the comma corner, ink on hover) and a counter of the slides in view (« 01–03 / 06 »), above or below the track. Several slides can be in view; those out of view are `inert`, and a live region names the ones that come into view. Optional tabs above the track jump to a slide.

### Projects by product
The projects are sorted by kind of product (« Grand public », « Métier · SaaS », « E-commerce »): Surface Tabs pick the category, each category is a Carousel of Product Cards, one card per product. Designed for the phone first: one card per view, as wide as the content (the screen less its gutters), then two cards from `sm` and three on `lg`, even when the category holds fewer (the column stays empty). The arrows and the counter sit under the cards.
- **Constant stage:** the screens' stage has the same size and position in every category (16:10 on phones, 2:1 on `lg`, on a card whose width never depends on the category). The section is at least one screen high and its content starts at the top, so the tabs and the stages never move when the category changes; only the text below varies. Keep card copy short so the longest category still fits a 1440×900 screen.
- **Product Card** (a Media Card): the client and the length of the mission (« Vancelian • 3 ans »; a product may give its own length when it differs from the mission) in 14px semibold ink, alone above the screens; then the screens; then the product's name (20px semibold ink, an `h3`) with its support in Ash Grey and its technologies in semibold ink (« Mobile · Flutter »), two kinds of fact in two tones, its key facts as small ink Tags, what it is for (Body, Slate Grey), the contribution (Body, ink, led by a semibold « Contribution : ») and the technical note. Tags carry facts about the product or how it was run, never technologies.
- **Technical note:** in the card's footer, so every note of a row starts on the same line. The cross-cutting foundation (architecture, back-end, CI/CD, tests, monitoring), written as a technical note rather than a story, in 14px Slate Grey under a hairline, with no caption: the hairline and the tone are enough.
- **In development:** a product still being built shows « En cours de développement » in place of the length (« Muntalinu • En cours de développement »), and its blurred screens do not open full screen.
- **No screens yet:** the stage stays empty, so adding screens later moves nothing. A text that is not known yet (empty in the dictionary) is not drawn.
- The data lives in `content/shared.ts` (`products` with their client, technologies and mockups; `productCategories` for the categories and their order) and the dictionaries (`projects.categories`, `projects.items` per client, `projects.apps` per product), all keyed by id.

### Device Mockup Stage (signature)
Transparent device PNGs, with their own frame and shadow, on a Very Light Grey stage with a 24px radius and the comma corner. The stage's size comes from its container (in the projects, a fixed ratio: 16:10 on phones, 2:1 on `lg`). **Screens always have the same size:** every mockup is sized on the stage's width, never on how many share it, so a phone (31 % of the width, three fit side by side) or a browser window (62 %) looks the same on every card; only web and mobile differ. Phones stand side by side from 4 % below the top edge and may be cropped by the bottom one. A browser window is centred; a second one cascades over it towards the bottom right. Screenshots without a frame are framed as a dark browser window with its URL, matching `oscaro-power-web.png`; a site not yet live is blurred, with an empty address bar. Helpers in `shared.ts`: `phones(...)` and `browser(...)`. The stage is a group named by its `aria-label`; the images are decorative.
- **Full screen:** each screen is a button (zoom-in cursor, 2 % lift on hover) that opens it in a modal view: a 95 % Deep Black backdrop with a blur, the screen as large as the viewport allows (phones at most 56rem high), a close button top right and, when the stage holds several screens, previous and next buttons around a « 2 / 3 » counter at the bottom (left and right arrow keys too). Controls are 44px white-on-10 % chips with the comma corner; the focus ring turns white. Escape or the close button return focus to the screen. Fades in 200 ms; none with reduced motion.

### Motion
- **Section entrances:** one orchestrated moment per section. The hero copy staggers in on load; later sections use `Reveal`, a single fade and 24px lift over 700 ms (ease-out) when the block first scrolls into view.
- **Offer rules:** when a service is selected, the hairlines of its offers sheet draw in from the left (600 ms, ease-out-expo), one every 60 ms from 120 ms, under words that are already there. Reduced motion shows them drawn.
- **Interaction feedback:** short (300 ms or less), except the service card's spring.
- **Service change:** a crossfade in place. The old detail fades out in 150 ms (ease-out); the new one starts 75 ms later and settles in 450 ms (ease-out-expo, `cubic-bezier(0.16, 1, 0.3, 1)`), sliding 20px in from the side of the chosen card (12px vertically when the cards stack). Nothing around it moves.
- **Reduced motion:** every animation has a fallback. Content appears in place, and cards switch colour without scaling, and the service detail crossfades without sliding.

## Do's and Don'ts

### Do:
- **Do** use Deep Black for every selected or primary state, and Very Light Grey for every resting surface.
- **Do** add the comma corner (`rounded-bl-none`) to buttons, chips, tags, icon chips and active cards.
- **Do** keep paragraphs at Slate Grey or darker, with lines of about 70 characters at most.
- **Do** show real client work as device mockups, with decorative images (`alt=""`) and one label on the composition.
- **Do** give every animation a reduced-motion fallback, and keep hit targets at least 40px high.

### Don't:
- **Don't** introduce an accent colour, a gradient or a drop shadow on UI.
- **Don't** use a second typeface or all-caps labels.
- **Don't** set a `text-*` size on an `h2`: the base style owns it.
- **Don't** number items that are not a real sequence, or add borders that separate nothing.
- **Don't** use abstract illustrations or stock imagery in place of the mockups.
