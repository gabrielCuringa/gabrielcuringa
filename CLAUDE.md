@AGENTS.md

# gabrielcuringa

One-page showcase site for Gabriel Curinga, independent mobile & web software engineer (Corsica and remote).
Sections, in order: hero, services, method, realisations (projects), contact.

Visual rules live in [DESIGN.md](DESIGN.md) (tokens in its YAML front matter, rules below; `.impeccable/design.json` is its Impeccable sidecar): read it before touching any UI.

## Commands

```bash
npm run dev          # dev server on http://localhost:3000
npm run build        # static export to out/ (prebuild: WebP mockups; postbuild: French moved to the root)
npm run preview      # serve out/ the way GitHub Pages does
npm run lint         # ESLint (next core-web-vitals + typescript)
npm run typecheck    # tsc --noEmit: also validates the translation JSON files
```

Before calling a change done, run the type check and lint. For visual changes, look at the page (desktop ~1440 px and narrow ~500 px).

## Stack

- Next.js 16.5, App Router, **static export** (`output: "export"`) for GitHub Pages: no server at runtime, so no proxy, rewrites, redirects, headers, Cache Components or image optimisation server. Every route must be fully static (`generateStaticParams`, `dynamicParams = false`, `dynamic = "force-static"` on route handlers). Read `node_modules/next/dist/docs/` before using an API you are not sure of (see AGENTS.md).
- React 19.3, TypeScript.
- Tailwind CSS 4, CSS-first: every token is in `src/app/globals.css` (`@theme`). There is no `tailwind.config`.
- shadcn (`base-nova` style, Base UI primitives) for `src/common/components/ui`, lucide-react for icons.
- `cn` comes from the `cn` package (`import { cn } from "cn"`): class merging for Tailwind, in place of clsx + tailwind-merge.

## Structure

```
src/
  app/[lang]/          layout, page, not-found: the only route, under the [lang] root param; 404/ exports the not-found page as a file
  app/[lang]/og-image.png/  link preview (Open Graph, X) drawn with next/og at build time; fonts in src/assets/fonts
  app/robots.ts, app/sitemap.ts   on `siteUrl` (src/site-url.ts, from the SITE_URL env var: see .env.example); JSON-LD is _showcase/components/StructuredData
  image-loader.ts      next/image loader: points mockups to the WebP files pre-rendered by scripts/optimize-images.mjs
scripts/               optimize-images (prebuild), finalize-export (postbuild: out/fr → out/), image-widths
.github/workflows/     ci-cd.yml: lint, types and build on every push and PR; a push to main deploys to GitHub Pages
public/CNAME           the custom domain, gabriel.curinga.corsica
  i18n/                config (locales), get-dictionary, types (Dictionary), dictionaries/*.json, LocaleProvider, LocaleLink
  content/shared.ts    data that is NOT translated: contact, clients, mockup layouts, display order
  app/[lang]/_showcase/<section>/  one folder per page section: <Section>Section.tsx + components/ (private folder, not a route)
  app/[lang]/_showcase/components/ pieces shared by the showcase's sections: Header, MobileMenu, ActiveSectionProvider, SectionHeader
  common/components/   pieces any app of the site could use: Brand (Logo, Semicolon), PrimaryButton, Carousel, MockupStage, Reveal, Highlighted, Tag, SurfaceTabs, ui/
public/realisations/   device mockups (transparent PNGs with frame and shadow); public/_optimized/ is generated, gitignored
```

## Routing and deployment

- French is served at the root, English under `/en`. The app routes both under `/[lang]`; in the export, `scripts/finalize-export.mjs` moves `out/fr*` to the root, and in development `next.config.ts` rewrites `/` to `/fr`. `/fr` and unpublished locales (`/co`) are 404s in production (no server to redirect).
- Deployment: GitHub Actions builds and publishes to GitHub Pages on every push to `main` (`develop` and PRs are checked only). `SITE_URL` is set in the workflow.
- Base path: the path of `SITE_URL` becomes Next's `basePath` (empty on gabriel.curinga.corsica; it would be `/gabrielcuringa` if the site went back to gabrielcuringa.github.io/gabrielcuringa). next/link and metadata URLs get it on their own; plain anchors and image URLs go through `withBasePath` (`i18n/config`), which `LocaleLink`, `LanguageSwitcher` and `image-loader.ts` already use. Never write a raw site path (`/…`) in an `href` or `src`.
- Custom domain: gabriel.curinga.corsica (DNS CNAME to gabrielcuringa.github.io, set in Settings → Pages and `public/CNAME`); `SITE_URL` in `.github/workflows/ci-cd.yml` must match it.

## Internationalisation

- Locales: `fr` (default, served without prefix), `en`, `co`. Defined in `src/i18n/config.ts`: `configuredLocales` has copy and types for all three; `locales` holds only the published ones (routing, metadata, switcher). `co` is switched off in `disabledLocales` until it is reviewed: keep its dictionary up to date anyway.
- Every user-visible string, including `aria-label`s and alt texts, goes in `src/i18n/dictionaries/{fr,en,co}.json`. Never hard-code copy in a component.
- Change the three files together. Their shape is `Dictionary` in `src/i18n/types.ts`; `get-dictionary.ts` checks each file with `satisfies`, so a missing or misspelled key fails `tsc`.
- Server components call `getDictionary()` / `getLocale()` (they read the `lang` root param); pass the needed slice down as props. Client components never import the dictionaries.
- The current locale is in React context: `LocaleProvider` (set once in `app/[lang]/layout.tsx`), read with `useLocale()` in client components. Do not pass `locale` down as a prop.
- Internal links take a site-relative href (`"/"`, `"#contact"`) and render through `LocaleLink` (or `useLocaleHref`), which points it into the current locale. Components, buttons included, never build locale URLs themselves; only `LanguageSwitcher` and the metadata call `localePath` directly.
- Lists whose items have a fixed id are records keyed by that id in the JSON (`projects.items`), and their order lives in `content/shared.ts`. This keeps the ids type-checked.
- Section descriptions (`services.lead`, `method.intro`, `projects.lead`) and service pitches (`services.items[].lead`) mark their keywords with `**…**`; `Highlighted` renders them. Keep it to a few words per sentence.
- Interpolated strings use `{name}` placeholders (e.g. `projects.slideLabel`: `{current}`, `{total}`).
- Corsican copy is pending review by a native speaker: flag new Corsican text in your summary.
- French typography: typographic apostrophe `’`, non-breaking space before `: ; ! ?` where it matters.

## Conventions

- Components are arrow functions in a `const` (`export const Header = (…) => {…};`); Next.js special files declare the `const` then `export default` it. Hooks, helpers and Next.js functions (`generateMetadata`, route handlers' `GET`) stay `function` declarations.
- Server components by default. Add `"use client"` only for state, effects or event handlers, and keep that component small (e.g. `ServicesShowcase`, `Carousel`, `Reveal`).
- A section component composes; its parts go in the section's `components/` folder. A piece shared by the showcase's sections (tied to the one-page: its sections, its navigation) goes in `app/[lang]/_showcase/components`; a piece any app of the site could use (design-system building blocks: buttons, tags, tabs, carousel…) goes in `src/common/components`.
- Brand-specific data (positions, ids, order) goes in `content/shared.ts`, not in components.
- New mockups: add the PNG to `public/realisations/` (the build makes the WebP sizes), then place it with a `Mockup` (`left`/`top`/`size` in % of the stage) in `shared.ts`; `MockupStage` renders it.
- Accessibility is part of done: keyboard reachable, visible focus, `motion-reduce:` fallbacks on every animation, `inert` on off-screen content, decorative images with `alt=""` and a label on the composition.
- Comments explain why or describe a non-obvious contract, in English. No commented-out code.
