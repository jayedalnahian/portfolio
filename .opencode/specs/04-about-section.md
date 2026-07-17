# Spec: About Section

## Overview

Build the About section — the second visible section on the portfolio landing page (after Hero). It displays a rich self-introduction covering the admin's programming journey, the kind of work they enjoy, hobbies outside programming, and their personality. The backend API (`GET /api/v1/about`, `PUT /api/v1/about`) is already implemented and registered. This spec covers the frontend component, the Zod content schema, and wiring the section into the homepage.

## Depends on

- **01-backend-apis** — About API endpoint is implemented
- **02-api-edge-cases-exceptions** — About edge cases are handled
- **03-hero-section** — Establishes the frontend component/service/schema pattern used here

## Routes

No new routes — backend is fully implemented:
- `GET /api/v1/about` — Get about section data — public (already exists)

## Templates

- **Create:** `frontend/src/components/sections/about.tsx` — the About section component
- **Create:** `frontend/src/lib/content/about-schema.ts` — Zod schema + inferred type for about content
- **Create:** `frontend/src/service/about.service.ts` — Service to fetch about data from the API
- **Modify:** `frontend/src/app/page.tsx` — add AboutSection import and rendering after HeroSection
- **Modify:** `frontend/src/service/index.ts` — export about-related service types

## Files to change

- `frontend/src/app/page.tsx` — Import AboutSection, fetch about data, render after HeroSection (respecting SectionConfig visibility)
- `frontend/src/service/index.ts` — Export `getAbout` and `AboutData` type

## Files to create

- `frontend/src/lib/content/about-schema.ts` — Zod schema for about section content
- `frontend/src/components/sections/about.tsx` — The About section React component
- `frontend/src/service/about.service.ts` — Service to fetch about data from the API

## New dependencies

No new dependencies — all needed packages (framer-motion, lucide-react, zod) are already installed.

## Rules for implementation

- Follow the SKILL.md design direction: blue/lavender palette, Source Code Pro for the section eyebrow, Inter for body/reading text, soft rounded corners
- The About component must accept a typed `content` prop (presentational pattern from SKILL.md) so it can be reused in an admin preview later
- Follow the SKILL.md per-section layout note: editorial two-column on desktop (photo or pull-quote in one column, rich-text narrative in the other), single column stacked on mobile. Let paragraph rhythm and a monospace section eyebrow carry it — avoid boxing the whole thing in a card
- Use Framer Motion for the signature reveal — a fade-in with stagger on the headline and content (respects reduced-motion)
- The `content` field from the API is a plain string — render it as prose text. Since the PRD allows rich text / multiple paragraphs and the backend stores a single string, support basic paragraph splitting on `\n\n` to render multiple `<p>` elements. No HTML rendering or markdown parsing needed unless explicitly requested
- Mobile-first responsive design
- Section visibility is already handled by `SectionConfig` — the AboutSection component itself does not need to check visibility (the parent page/layout decides)
- No new backend work — the About module is fully implemented

## Definition of done

- [ ] `about-schema.ts` defines `aboutContentSchema` with `content` (string) — with Zod validation
- [ ] `about.service.ts` fetches about data from `GET /api/v1/about`
- [ ] `about.tsx` renders the full About section: monospace section eyebrow (e.g. `01 / about`), content as prose paragraphs, Framer Motion reveal
- [ ] Desktop: two-column editorial layout with content text in one column and a decorative pull-quote or empty space in the other
- [ ] Mobile: single-column stacked layout
- [ ] `page.tsx` renders `AboutSection` component with data fetched from backend, after HeroSection, respecting `SectionConfig.ABOUT` visibility
- [ ] Framer Motion signature reveal on the headline and content (respects reduced-motion)
- [ ] Responsive: looks correct on mobile (single column, stacked) and desktop (two-column editorial)
- [ ] Colors use only CSS variables from globals.css (no hardcoded hex values)
- [ ] Source Code Pro on headings/labels; Inter on body text
- [ ] Soft rounded corners throughout
- [ ] `pnpm lint` passes on the frontend
- [ ] `pnpm dev` starts without crashes
