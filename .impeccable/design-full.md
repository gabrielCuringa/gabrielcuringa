# Design

The visual system of the site. Tokens are defined in `src/app/globals.css`; this file explains how to use them.
When this file and the CSS disagree, the CSS is the truth: update this file.

## Direction

Sober, modern, precise: a monochrome palette, one typeface, generous space, and real client work as the imagery.
The personality comes from the logo's semicolon and its square "comma" corner, not from colour or decoration.

- Spend boldness in one place per section (a large title, a dark panel, a device composition); keep the rest quiet.
- Show real work (device mockups) rather than abstract illustrations or stock imagery.
- Every structural device must carry information: numbering only for real sequences (method steps, slide position), borders only to separate content.

## Colors

| Token | Value | Use |
| --- | --- | --- |
| `ink` | `#151515` | Text, primary buttons, selected states |
| `ink-soft` | `#4a5354` | Body copy, secondary text |
| `muted-foreground` | `#808d8e` | Kickers, captions, the logo's dot and comma |
| `background` | `#ffffff` | Page |
| `surface` | `#f3f4f4` | Cards, project visuals, quiet chips |
| `border` | `#dde1e1` | Hairlines and separators |
| `surface-dark` | `#151515` | Dark panels and the services section |
| `surface-dark-raised` | `#222324` | Cards and chips on dark |
| `on-dark-muted` | `#b7c0c1` | Secondary text on dark |
| `device`, `device-edge` | `#0b0b0c`, `#5b5d60` | Drawn device frames |

- No accent colour. Colour on the page comes from the client screenshots.
- On dark, use white for primary text, `on-dark-muted` for secondary, and white at 6 to 14 % opacity for lines.
- Body text stays at `ink-soft` or darker on white; `muted-foreground` is for short labels only (it is too light for paragraphs).

## Typography

One family: **League Spartan** (400, 500, 600, 700). `font-sans` and `font-heading` both point to it.

| Token | Size / line height | Tracking | Use |
| --- | --- | --- | --- |
| `text-display` | 104 / 0.98 | `tracking-display` (−0.04em) | Hero title only |
| `text-title-1` | 76 / 1 | `tracking-display` | Large display titles |
| `h2` (base CSS) | 30 → 48 from `sm` | per section | Section titles: size set once in `globals.css`, no `text-*` size class on an `h2` |
| `text-title-2` | 48 / 1 | `tracking-figure` (−0.03em) | Sub-section titles, project names |
| `text-title-3` | 26 / 1.15 | `tracking-heading` (−0.02em) | Card and step titles |
| `text-figure` | 30 / 1 | `tracking-figure` | Key figures |
| `text-lead` | 19 / 1.55 | — | Intro paragraphs |
| `text-body` | 16 / 1.5 | — | Default text |
| `text-small` | 14 / 1.45 | — | Captions, tags, meta |

- Sizes are desktop values. Step titles down on mobile with Tailwind's scale (e.g. `text-5xl sm:text-6xl xl:text-title-1`).
- Titles: weight 700, `text-balance`. Kickers: 600, `muted-foreground`, sentence case.
- Keep paragraphs under ~70 characters per line (`max-w-130` for a lead).
- Sentence case everywhere. No all-caps labels, no single word highlighted in a title.

## Shape

Radii, from `@theme`:

| Token | Value | Use |
| --- | --- | --- |
| `rounded-xs` | 4px | URL fields, small badges |
| `rounded-sm` | 10px | Tags, check marks |
| `rounded-md` | 14px | Buttons, chips |
| `rounded-lg` | 18px | Selected rows, swatches |
| `rounded-xl` | 24px | Cards, project visuals |
| `rounded-2xl` | 40px | Hero panel, contact block |

**The comma corner**: brand shapes (buttons, chips, tags, panels) add `rounded-bl-none`, echoing the comma of the logo's semicolon.
Use it on elements that represent the brand or an action; leave plain containers fully rounded.
Bigger elements take bigger radii; never put the same radius on everything.

No drop shadows on UI. Depth comes from the dark/light contrast and from the mockups' own shadows.

## Layout

- Content width: `mx-auto max-w-7xl px-5 md:px-8`.
- Each section fills the viewport below the sticky header: the `screen-section` utility (`min-height: 100svh − header`, scroll margin for anchors). Header height is `--header-h` (5rem).
- Two-column layouts on `lg` (copy left, visual right), single column below. Left-aligned text; nothing centred except inside compositions.
- Spacing: Tailwind's 4px scale. Typical rhythm: 8 to 12 between related blocks, 16 between columns, `py-20` per section.
- Sections alternate light and dark (services is dark) to pace the page.

## Imagery

- Device mockups are transparent PNGs with frame and shadow in `public/realisations/` (phones 1696×2800, desktops ~2220 wide).
- Compose them with `MockupStage` on a `surface` or `surface-dark` stage. Positions are percentages in `src/content/shared.ts`; devices may be cropped by the stage edge, which reads as intentional.
- The stage carries one `aria-label`; the images are decorative (`alt=""`).
- The hero panel uses container units (`cqw`) so the whole composition scales as one piece.

## Components

| Component | Where | Notes |
| --- | --- | --- |
| `PrimaryButton` | `common/components` | The main action of a block (one per block): `ink` fill, comma corner, arrow nudges right on hover |
| `SecondaryButton` | `common/components` | Text button for the alternative action: `ink` text, `border`-coloured underline that turns `ink` on hover; same height as the primary |
| `Logo`, `Semicolon` | `common/components/Brand` | The semicolon can be reused as a brand mark inside compositions |
| `LogoAnimation` | `common/components` | Typing intro, then an idle hop every 10 s |
| `SectionHeader` | `common/components` | Kicker, `h2` and a required description: under the title on small screens, facing it on `lg` |
| `Highlighted` | `common/components` | Renders dictionary copy whose keywords are marked `**…**` in semibold `ink` against `ink-soft` |
| `ServiceCard` | `app/[lang]/_showcase/services` | Compact selectable card (Base UI tab): icon chip + name in a wrapping row; `surface` at rest, `ink` with comma corner when selected; its detail shows below the row |
| `Carousel` | `common/components` | Tabs, counter, arrows, swipe; off-screen slides are `inert` |
| `MockupStage` | `common/components` | Percentage-placed device mockups |
| `Reveal` | `common/components` | One fade-and-lift when a block first scrolls into view |
| `ui/button` | shadcn | Base for buttons; restyle through `buttonVariants` + classes |

## Motion

- One orchestrated moment per section: the hero load sequence (copy, then the visual's parts in a stagger), `Reveal` for later sections. Do not animate every card.
- Use `tw-animate-css` classes (`animate-in fade-in slide-in-from-bottom-*`, `fill-mode-both`, `delay-*`), 500 to 1000 ms, `ease-out`.
- Interaction feedback is welcome and short (≤ 300 ms): hover colour, an arrow nudging, a selected row.
- Physical buttons (service cards): pressed, the card sinks to 95 % in 100 ms; released, it is selected, its colours switch in 75 ms and it springs back with `ease-spring` (350 ms, slight overshoot). Selection happens on release, never on press or focus.
- Every animation has a reduced-motion fallback (`motion-reduce:animate-none`, or the `prefers-reduced-motion` block in `globals.css`).

## Accessibility floor

- Visible focus on every interactive element (`focus-visible:outline-*` with `ring`).
- Contrast: body text `ink-soft` or darker on white; `on-dark-muted` or lighter on dark.
- Hit targets at least 40px high for buttons and arrows.
- Labels and alt texts come from the dictionaries, in the three languages.
