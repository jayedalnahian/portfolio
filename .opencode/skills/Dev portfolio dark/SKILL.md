---
name: dev-portfolio-dark
description: Build the 13 public-facing sections (Navbar, Hero, About, Skills, Technical Arsenal, Education, Experience, Projects + Project Detail, Services, Testimonials, Blog, Contact, Footer) of Nahian's dynamic Next.js portfolio site, in a fixed dark "technical-editorial" theme with a locked blue/lavender palette, Source Code Pro for headings/labels/code, and Inter for body text. Use this skill whenever the user asks to build, redesign, restyle, or add a section to the portfolio project, even if they only name the section (e.g. "build the Hero" or "make the Projects grid") and don't repeat the design brief. Also use it when wiring a section to the Express/Prisma backend, defining its Zod content schema, or reviewing/polishing an existing portfolio section so it matches the house theme instead of drifting toward a generic template.
---

# Dev Portfolio (Dark, Technical-Editorial)

Build each section of the portfolio like a distinct exhibit inside the same gallery: one consistent dark theme, one type system, one accent palette — but every section gets its own deliberate layout so the page doesn't feel like the same card repeated thirteen times. Sameness lives in the *theme*. Difference lives in the *layout*.

This skill locks in the visual system so the only real work left per section is: pick the right layout pattern for this content, wire it to typed data, execute with polish.

## Project context (read once, keep in mind)

This is a real project with an AGENTS.md and PRD at the repo root — check for them and follow project-specific conventions (folder layout, existing components, naming) over anything generic below if they conflict.

- **Stack**: Next.js (App Router), TypeScript, Tailwind CSS v4, shadcn/ui, Framer Motion, Lucide React, Zod. Sections are Server Components by default; add `"use client"` only where interactivity/motion genuinely requires it.
- **Single-user, fully dynamic**: there is no hardcoded section content anywhere. Every section's text/icons/images come from the admin dashboard via the backend. Never hardcode real copy into a component — either accept it as typed props or fetch it.
- **`SectionConfig` controls visibility + order**: a section can be hidden, and the navbar is generated only from visible sections. Don't assume a section always renders — components should tolerate being conditionally excluded from the page tree, and list-style sections should tolerate an empty array (empty state, not a crash).
- **Resume button exception**: the Hero's resume button always renders, even with a null URL — render it disabled/greyed rather than hiding it.
- **Images**: always through `next/image`, sourced from Cloudinary URLs.
- **Mobile-first**: design and build from the smallest breakpoint up, not desktop-down.

## Stack contract

**Framer Motion is the only animation library for this project.** Every section's motion — reveals, hovers, stagger, the hero's signature moment — goes through Framer Motion. Don't fall back to plain CSS `@keyframes`/`transition` for anything beyond a trivial `hover:` color/opacity change that Tailwind already handles, and don't reach for a different animation library (GSAP, react-spring, etc.) even if it seems like a shortcut for a specific effect. If Tailwind's built-in `transition-*` utilities cover a simple hover state, that's fine and doesn't need Framer Motion wrapping it — but anything scroll-triggered, staggered, or with custom easing/timing is Framer Motion's job.

## Design direction: fixed dark technical-editorial theme

This is the one locked aesthetic for the whole site. Don't reinterpret it per section — the palette, type system, and corner language below apply everywhere; only layout/composition varies.

### Color

Dark base, with a blue-to-lavender accent range. Define these once as CSS variables (e.g. in `globals.css` or a `theme.css`) and reference them everywhere — never hardcode hex values inside components.

| Token | Value | Use |
|---|---|---|
| `--bg-base` | near-black, e.g. `#0A0B0F`–`#0D0F14` | page background |
| `--bg-surface` | one step up, e.g. `#13151C` | cards, panels |
| `--bg-surface-raised` | another step up, e.g. `#1A1D26` | hovered/elevated surfaces, modals |
| `--border-hairline` | low-opacity white, e.g. `rgba(255,255,255,0.08)` | dividers, card borders |
| `--text-primary` | off-white, e.g. `#F2F3F5` | headings, primary body |
| `--text-muted` | mid gray, e.g. `#8B8F9C` | secondary text, captions |
| `--accent-1` | `#1B4EF5` | primary CTA, links, strongest accent |
| `--accent-2` | `#3874FF` | secondary accent, hover states |
| `--accent-3` | `#5996FF` | tertiary accent, icons, subtle highlights |
| `--accent-highlight` | `#F4CEFF` | rare, high-value emphasis only — a stat, a quote mark, a single glow. Never a base UI color; if it shows up more than once or twice per section, that's a sign to dial it back. |

Build gradients only from within this palette (e.g. `--accent-1` → `--accent-2`, or a soft `--accent-3` → `--accent-highlight` glow behind a hero headline). Don't introduce green/orange/red "status" colors casually — if a status color is genuinely needed (e.g. a form error), keep it desaturated and secondary to the palette above.

### Typography

Two fonts, loaded via `next/font/google`, exposed as CSS variables (`--font-mono`, `--font-sans`) and wired into Tailwind's font family config — don't import fonts ad hoc per component.

- **Source Code Pro** (`--font-mono`) — headings, section eyebrows/labels, nav items, buttons, stat numbers, tags, and any deliberate "code snippet" framing (e.g. a project's tech stack rendered like `["Next.js", "Prisma"]`). This is the signature technical texture — lean into monospace quirks like `01 /` numbering, `>` prompts, or bracket-wrapped labels where they carry real information.
- **Inter** (`--font-sans`) — all body copy, paragraphs, descriptions, form inputs, testimonial quotes. Never set long-form reading text in the monospace font; it hurts legibility fast.

Use weight and size contrast for hierarchy, not color — accent colors are for emphasis and interactivity, not for making a heading "pop."

### Shape and surface

- **Soft rounded corners** — `rounded-lg`/`rounded-xl` as the default for cards, buttons, inputs, images. Don't mix in sharp `rounded-none` elements; the softness is part of the house feel here (this project deliberately does *not* use the sharp/hairline aesthetic — don't default to that even though it's a common pattern elsewhere).
- Flat surfaces (`--bg-surface`) with a hairline border (`--border-hairline`) are the default card treatment. Reserve shadows/glows for one deliberate moment per section (e.g. a hovered project card, the hero's accent glow) rather than applying them everywhere.
- shadcn/ui primitives are the base — restyle radius, border, and button fills to match this palette rather than leaving shadcn defaults (default shadcn skews light-mode-indigo; override it).

### Motion (Framer Motion, performance-conscious)

- One `variants` object with `staggerChildren` per section beats many independent `motion.div`s with ad hoc timing.
- Scroll reveals: `whileInView` + `viewport={{ once: true, margin: "-10%" }}`.
- Define easing/duration once and reuse across sections rather than inventing a new curve per component.
- Respect `prefers-reduced-motion` via `useReducedMotion()`.
- It's fine for a section to have no motion beyond a fade-in — motion is for one signature moment per section (a headline reveal, a card lift on hover), not decoration on every element.

## Data pattern: support both, pick deliberately

The backend PRD makes every section's content dynamic. Two valid patterns — choose per the task at hand, and say which one you're using if it's not obvious from context:

1. **Presentational (props-driven)** — the component takes a typed `content` prop and renders it; fetching happens elsewhere (a parent Server Component, or the admin preview). Use this when building/iterating on a section's visual design in isolation, or when the component needs to be reused in more than one context (e.g. also rendered in an admin live-preview pane).
2. **Server Component fetch** — the section itself is an `async` Server Component that fetches its data from the Express API (respecting `SectionConfig` visibility) and renders it directly. Use this when wiring a finished section into the actual page tree.

Either way, define the content shape once with Zod and infer the type — never hand-write a duplicate interface:

```ts
import { z } from "zod";

export const heroContentSchema = z.object({
  name: z.string(),
  designation: z.string(),
  shortIntro: z.string(),
  photoUrl: z.string().url().nullable(),
  resumeUrl: z.string().url().nullable(), // stays visible even when null — render disabled
  socialLinks: z.array(z.object({
    platform: z.string(),
    url: z.string().url(),
  })),
});
export type HeroContent = z.infer<typeof heroContentSchema>;
```

For list-backed sections (Projects, Testimonials, Blog, Experience — the ones with QueryBuilder pagination on the backend), the component should accept already-paginated data plus optional pagination controls; don't reimplement filter/sort/paginate logic client-side when the backend already provides it.

## File and component conventions

```
frontend/
  components/
    sections/
      navbar.tsx
      hero.tsx
      about.tsx
      skills.tsx
      technical-arsenal.tsx
      education.tsx
      experience.tsx
      projects.tsx
      project-detail.tsx
      services.tsx
      testimonials.tsx
      blog.tsx
      contact.tsx
      footer.tsx
    ui/            ← shadcn primitives, restyled to this theme
  lib/
    content/       ← zod schemas + inferred types, one file per section
    theme.ts        ← exported color/font tokens if needed outside CSS
```

One section per file, named for what it is. Keep a section's motion variants and small sub-components in the same file unless genuinely shared, in which case they move to `components/sections/shared/`.

## Per-section layout notes

Same theme throughout — the variation below is layout/composition only, chosen so no two adjacent sections read the same way when scrolling.

- **Navbar**: fixed/sticky, translucent `--bg-base` with backdrop blur over hairline bottom border. Desktop: horizontal, monospace nav labels with a small animated underline/bracket on the active or hovered item (leans into the code-editor feel — e.g. `[ Projects ]`). Mobile: drawer from the side, not a full dropdown, with items staggering in.
- **Hero**: the thesis of the page. Large Inter or mixed headline treatment, monospace eyebrow (e.g. `> full-stack developer`), one soft accent-glow behind the photo, resume button + social icons in a monospace-labeled row. Avoid the generic "centered headline + two buttons + gradient blob" default — give it one specific signature detail (e.g. a subtly animated typing/cursor effect on the designation, respecting reduced-motion).
- **About**: editorial two-column on desktop (photo or pull-quote in one column, rich-text narrative in the other), single column stacked on mobile. Let paragraph rhythm and a monospace section eyebrow carry it — avoid boxing the whole thing in a card.
- **Skills**: icon grid or grouped badge clusters by category, monospace category labels. Prefer a clean grid with subtle hover-lift over heavy progress bars, which read dated.
- **Technical Arsenal**: distinguish this from Skills by layout, not just content — e.g. a terminal/stack-list treatment (monospace, bracket-grouped by category: `frontend: [...]`) rather than another icon grid.
- **Education**: vertical timeline with a hairline connecting line and accent-colored nodes; monospace duration labels.
- **Experience**: similar timeline family to Education but visually distinguished — e.g. alternating left/right on desktop, or cards offset along the line — so the two don't look identical back to back. Handle the empty/hidden case gracefully since this section is optional.
- **Projects**: card grid, thumbnail with soft rounded corners, monospace tech-tag chips, hover-lift with accent-glow border. Card links to `/projects/[slug]`.
- **Project Detail**: single-column editorial layout — hero image, monospace tech-stack tag row, then clearly labeled subsections (brief description, live/GitHub links as buttons, challenges, future improvements) each with a small monospace eyebrow label.
- **Services**: 3–4 items max, icon + monospace title + short Inter description, laid out as a light grid or a horizontal scroller on mobile — avoid making these look like Skills badges.
- **Testimonials**: one large featured quote (Inter, generous size, accent-highlight quote mark) with smaller supporting cards or a carousel beneath, rather than a uniform grid of equal-weight cards.
- **Blog**: card list with cover image, monospace tags/date, title in the heading treatment, excerpt in Inter. Reading page itself uses a calm single-column article layout with the rich text content.
- **Contact**: two-part layout — direct contact info (email/phone/WhatsApp) styled like a monospace "contact card," plus a real form (react-hook-form + zodResolver if available in the project, else a controlled input with `.safeParse()` on submit) submitting to the backend.
- **Footer**: quiet — hairline top border, monospace copyright/quick links, social icons row. Respect the show/hide toggle; this section may not render at all.

## Before finishing a section

- Responsive from mobile up — check the smallest breakpoint, not just desktop.
- Visible keyboard focus states on every interactive element (don't strip shadcn's defaults when restyling).
- Colors only from the token table above — no stray hex values, no colors outside the locked palette.
- Source Code Pro only on headings/labels/code-like elements; Inter for all body/reading text.
- Corners are soft-rounded throughout — no sharp `rounded-none` elements sneaking in.
- Motion respects reduced-motion and is limited to one or two signature moments, not scattered everywhere.
- Content is never hardcoded — it's either a typed prop or a real fetch, matching the PRD's "fully dynamic" requirement.
- The section visually reads as *this specific section*, not an interchangeable card — if you can't name the one layout choice that makes it distinct from its neighbors, reconsider before calling it done.