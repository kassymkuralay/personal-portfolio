# AGENTS.md — Engineering & Architecture Guidelines

This file documents the architectural standards, coding conventions, and verification rules for contributors and automated coding agents working on this repository.

## 1. Project Purpose & Scope

- **Domain**: Personal academic portfolio for **Kassym Kuralay**, a third-year **Information Systems** student at **Kazakh-British Technical University (KBTU)**.
- **Lifecycle**: Built as a documented Software Engineering project emphasizing clean requirements traceability, modular architecture, accessibility, and static deployment compatibility.
- **Non-Goals**: Do not add Node.js backend endpoints, databases, authentication, paid APIs, analytics trackers, or fabricated personal details.

## 2. Architecture & Technology Stack

- **Runtime**: Static React 19 + TypeScript + Vite SPA.
- **Styling**: Tailwind CSS v4 (`@import "tailwindcss";`) in `src/index.css` paired with semantic CSS custom properties (`--bg-canvas`, `--bg-surface`, `--text-primary`, `--accent-primary`, etc.) and `@custom-variant dark (&:where(.dark, .dark *));`.
- **Routing**: Hash-based routing (`src/context/RouterContext.tsx`) mapping `#/`, `#/about`, `#/projects`, `#/skills`, `#/activities`, `#/contact`, with anchor scrolling (`navigate('about', 'future-plans')`). Do **not** replace with `BrowserRouter` history paths unless the hosting environment guarantees server-side fallback rewrites—InfinityFree static hosting works reliably with hash routes out of the box.
- **Asset Paths**: `vite.config.ts` sets `base: command === 'build' ? './' : '/'` so production builds resolve assets relative to `index.html`. Custom favicon lives at `public/favicon.svg`.

## 3. Coding Conventions

1. **Separation of Content and Presentation**:
   - All localized copy, navigation labels, metadata, project entries, and accessibility strings live in `src/i18n/{kk,ru,en}.ts` conforming to `PortfolioTranslations` in `src/i18n/types.ts`.
   - Components must consume strings via `useLanguage()` (`t.*`) and never hardcode visible UI prose.
   - Configurable personal values (`fullName`, `photoUrl`, `projectScreenshots`, `projectGalleries`, `projectLiveUrls`, `linkedinUrl`) live exclusively in `src/data/profile.config.ts`.
2. **Multilingual Integrity & Stable State**:
   - Any new key added to `src/i18n/types.ts` must be implemented in all three dictionaries (`kk.ts`, `ru.ts`, `en.ts`) so TypeScript compilation enforces 100% translation parity.
   - Key expandable accordions and interactive state on language-independent `.id` identifiers (e.g., `SubjectEntry.id`, `ActivityEntry.id`), never on localized strings.
   - `LanguageContext` must keep `document.documentElement.lang` synchronized (`kk`, `ru`, or `en`), and `App.tsx` must update `document.title` and `<meta name="description">` per route and language.
   - Switching language must never reset the current route.
3. **Visual & Editorial Standards**:
   - Maintain the sage green, warm ivory, and charcoal palette with WCAG AA contrast in both light and dark modes.
   - Use `Playfair Display` for display headings (`h1`–`h3`) and `Manrope` for body copy (both include Cyrillic-extended glyphs for Kazakh and Russian).
   - Avoid pill/capsule clutter on static metadata; separate inline metadata with `·` or `/`.
4. **Accessibility & Motion**:
   - Use semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), visible `:focus-visible` outlines, ARIA tab/accordion wiring (`aria-controls`, `aria-labelledby`, `aria-expanded`), and full keyboard focus trapping + focus restoration in modals, lightboxes, and the mobile navigation drawer.
   - Respect `prefers-reduced-motion` in both CSS (`src/index.css`) and JS (`App.tsx`, `Reveal.tsx`, `RouterContext.tsx`, components).

## 4. Privacy & Data Integrity Rules

- Never fabricate personal names, photographs, GPAs, certificates, awards, organization names, dates, or LinkedIn URLs.
- Keep `Day Buddy` accurately documented as an academic Django backend web application with social feed, meetup calendar, and user profiles.
- Keep `University Management System` documented as a Java OOP terminal application, and explicitly label `public/projects/java-cover.png` as a representative project illustration rather than a live screenshot (never restore placeholder OOP UML diagrams).
- Keep `Future Goals` located on `About` (`#/about#future-plans`) and keep `Activities` focused on extracurricular activities, additional courses/achievements, and personal interests.
- Never publish private identifiers, emails, home addresses, phone numbers, transcripts, or private documents.

## 5. Verification Commands

Before finalizing any change:

1. `npm run lint` (`tsc --noEmit`) — must pass with zero TypeScript errors across all translation dictionaries and components.
2. `npm run build` (`vite build`) — must produce a standalone static `dist/` bundle with relative `./assets/...` and `./favicon.svg` references.
3. Verify light/dark theme contrast, `kk`/`ru`/`en` switching on every route, project category filtering, modal keyboard navigation, and live browser visual inspection.
