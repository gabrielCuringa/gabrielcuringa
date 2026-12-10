# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Small and mid-sized businesses, mostly local (Corsica).** Often without an in-house technical team. They need an application or a business tool and want someone they can trust to build it and keep it running.
- **Startups and product teams.** Founders or product teams launching or growing a mobile app, a web platform or a SaaS.

Both evaluate a freelancer before a first call. They need to see what he does, how he works and what he has shipped. Large accounts, consulting firms and agencies are not the priority audience.

## Product Purpose

A one-page showcase site for Gabriel Curinga, an independent mobile and web software engineer working in Corsica and remotely. It presents his services, his method and his client work.

**Success:** the visitor gets in touch by email (or LinkedIn) for a first conversation with no commitment. There is no booking tool or form yet.

## Positioning

**Large-account experience, applied to smaller projects.** Gabriel has built and maintained production applications at scale: a consumer banking app with more than 100,000 users (Vancelian), and white-label health-insurance apps for PRO BTP, Audiens, Eiffage and Vinci. He brings that level of reliability and maintainability to SMEs and startups, which usually only reach agencies or junior freelancers.

## Operating Context

- Visitors arrive from a referral, a search or a link, on desktop or mobile, and skim before deciding to call.
- The first conversation is a no-commitment call. Work then follows the method on the site:
  1. scoping (scope and quote);
  2. design (validated mockups);
  3. development in two-week cycles with a demo each time;
  4. launch;
  5. ongoing support.

## Capabilities and Constraints

- **Services, in four categories:**
  - custom development (iOS, Android, web, business software and SaaS, e-commerce);
  - maintenance and evolution, including taking over apps built by others;
  - integration (management software, ERP or CRM, payment, AI assistants);
  - audit.
- **Languages:** French (default, served at `/`), English (`/en`) and Corsican (`/co`).
  - Corsican copy is pending review by a native speaker.
  - English and Corsican lag behind French until a translation pass.
- **Implementation:** a single route under `[lang]` (Next.js App Router). All copy lives in the dictionaries; nothing is hard-coded in components.
- **Contact:** email and LinkedIn, plus the workplace address; no phone number on the site (in `src/content/shared.ts`).
- **Open decisions:**
  - the technology tags for each project (`stack` is still a TODO);
  - whether to add a booking tool later.

## Brand Commitments

- **Name and role:** "Gabriel Curinga · Ingénieur logiciel mobile & web".
- **Logo:** the semicolon logo is the brand mark (`Brand.tsx`, `LogoAnimation`).
- **Voice:**
  - direct and concrete;
  - speaks to the client (« vous »), in the first person (« je »);
  - no jargon aimed at non-technical buyers;
  - French typography with the curly apostrophe.
- **Corsican:** a Corsican-language version is a deliberate local commitment.

## Evidence on Hand

- **Clients:** Vancelian, PRO BTP (with Audiens, Eiffage and Vinci), Oscaro Power, CGSI and Pote&Match. Each project has its need and contribution described in `src/i18n/dictionaries/`.
- **Visuals:** real device mockups of the delivered apps in `public/realisations/`.
- **Key figure:** more than 100,000 users for Vancelian, plus "one codebase, several apps" for PRO BTP.
- **Absent, never to fabricate:**
  - testimonials or quotes;
  - pricing or day rates;
  - metrics other than those above;
  - certifications;
  - client logos used as endorsements beyond the names listed.

## Product Principles

1. **Proof over promise.** Show real shipped work and real figures; never invent results.
2. **One contact, end to end.** The same person scopes, builds and maintains, and the site should make that feel safe.
3. **Plain language for non-technical buyers.** Explain outcomes (what the client gets), not technologies.
4. **Contact is one step away.** Every section leads naturally to a first conversation.

## Accessibility & Inclusion

The project's own floor applies: keyboard reachable, visible focus, reduced-motion fallbacks on every animation, `inert` off-screen content, and labels and alt texts in all three languages.
