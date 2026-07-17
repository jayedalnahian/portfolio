# Spec: Hero Section

## Overview

Build the Hero section — the first visible section on the portfolio landing page. It displays the admin's name, designation, short intro, professional photo, resume download button, and social link icons. The backend API (`GET /api/v1/hero`, `GET /api/v1/social-links`) is already implemented and registered. This spec covers the frontend component, the Zod content schema, and wiring the section into the homepage.

## Depends on

- **01-backend-apis** — Hero and Social Links API endpoints are implemented
- **02-api-edge-cases-exceptions** — Hero and Social Links edge cases are handled
- Existing `NavbarSection` (step 01/02 frontend) — the Hero anchors to `#hero`, which the navbar already links to via `SECTION_MAP.HERO`

## Routes

No new routes — backend is fully implemented:
- `GET /api/v1/hero` — Get hero section data — public (already exists)
- `GET /api/v1/social-links` — List all social links (ordered) — public (already exists)

## Templates

- **Create:** `frontend/src/components/sections/hero.tsx` — the Hero section component
- **Create:** `frontend/src/lib/content/hero-schema.ts` — Zod schema + inferred type for hero content
- **Modify:** `frontend/src/app/page.tsx` — replace default Next.js starter content with the HeroSection component
- **Modify:** `frontend/src/service/index.ts` — export hero-related service types (already partially done)

## Files to change

- `frontend/src/app/page.tsx` — Replace placeholder content with HeroSection
- `frontend/src/service/index.ts` — Export `getSocialLinks` and the new hero content types

## Files to create

- `frontend/src/lib/content/hero-schema.ts` — Zod schema for hero section content + social links
- `frontend/src/components/sections/hero.tsx` — The Hero section React component
- `frontend/src/service/social-links.service.ts` — Service to fetch social links from the API

## New dependencies

No new dependencies — all needed packages (framer-motion, lucide-react, next/image, zod) are already installed.

## Rules for implementation

- If backend API needs changes, you can add them — but backend is already fully implemented for Hero and SocialLinks; only frontend work is needed.
- All templates make ShadCN UI — use the existing `button.tsx` ShadCN primitive for the resume button.
- The Hero component must accept a typed `content` prop (presentational pattern from SKILL.md) so it can be reused in an admin preview later.
- Fetch hero data + social links in a parent Server Component (or async section wrapper) and pass as props.
- Follow the design direction in SKILL.md: blue/lavender palette, Source Code Pro for headings/labels, Inter for body, soft rounded corners, Framer Motion for the signature reveal.
- Resume button always renders — even when `resumeUrl` is null, render it disabled/greyed out.
- Social links come from the `SocialLink` model/API (platform, url, icon) — map Lucide icon names to components dynamically.
- Mobile-first responsive design.
- Section visibility is already handled by `SectionConfig` — the HeroSection component itself does not need to check visibility (the parent page/layout decides whether to render it).

## Definition of done

- [ ] `hero-schema.ts` defines `heroContentSchema` with name, designation, shortIntro, photoUrl (nullable), resumeUrl (nullable), socialLinks array — all with Zod validation
- [ ] `social-links.service.ts` fetches social links from `GET /api/v1/social-links`
- [ ] `hero.tsx` renders the full Hero section: monospace eyebrow (e.g. `> designation`), large name headline, short intro paragraph, photo with accent glow, resume button (disabled when null), social icon row
- [ ] Resume button uses shadcn `Button` component with correct disabled state
- [ ] Framer Motion signature reveal on the headline and photo (respects reduced-motion)
- [ ] `page.tsx` renders `HeroSection` component with data fetched from backend
- [ ] Page scrolls to `#hero` correctly when navbar "Home" is clicked
- [ ] Responsive: looks correct on mobile (single column, stacked) and desktop (photo + text layout)
- [ ] Colors use only CSS variables from globals.css (no hardcoded hex values)
- [ ] Source Code Pro on headings/labels; Inter on body text
- [ ] Soft rounded corners throughout
- [ ] `pnpm lint` passes on the frontend
- [ ] `pnpm dev` starts without crashes
