# Spec: Backend APIs

## Overview

Build all CRUD RESTful API endpoints for every dynamic section of the portfolio. Auth (login/refresh/logout/me) is already implemented. This spec covers the remaining 14 modules: Hero, About, Skills, Tech Arsenal, Education, Experience, Projects (with ProjectDetail), Services, Testimonials, Blog, Contact (section + submissions), Footer, Social Links, and Section Config. Public endpoints serve read-only data for the frontend; admin endpoints are JWT-guarded for the dashboard.

## Depends on

- Auth module (already implemented)

## Routes

### Hero
- `GET /api/v1/hero` — Get hero section — public
- `PUT /api/v1/hero` — Update hero section — admin

### About
- `GET /api/v1/about` — Get about section — public
- `PUT /api/v1/about` — Update about section — admin

### Skills
- `GET /api/v1/skills` — List all skills — public
- `POST /api/v1/skills` — Create a skill — admin
- `PUT /api/v1/skills/:id` — Update a skill — admin
- `DELETE /api/v1/skills/:id` — Delete a skill — admin

### Tech Arsenal
- `GET /api/v1/tech-arsenal` — List all tech arsenal items — public
- `POST /api/v1/tech-arsenal` — Create — admin
- `PUT /api/v1/tech-arsenal/:id` — Update — admin
- `DELETE /api/v1/tech-arsenal/:id` — Delete — admin

### Education
- `GET /api/v1/education` — List all education entries — public
- `POST /api/v1/education` — Create — admin
- `PUT /api/v1/education/:id` — Update — admin
- `DELETE /api/v1/education/:id` — Delete — admin

### Experience
- `GET /api/v1/experience` — List (paginated, filterable via QueryBuilder) — public
- `POST /api/v1/experience` — Create — admin
- `PUT /api/v1/experience/:id` — Update — admin
- `DELETE /api/v1/experience/:id` — Delete — admin

### Projects
- `GET /api/v1/projects` — List (paginated, filterable via QueryBuilder) — public
- `GET /api/v1/projects/:slug` — Get project detail (includes ProjectDetail relation) — public
- `POST /api/v1/projects` — Create (with nested ProjectDetail) — admin
- `PUT /api/v1/projects/:id` — Update (with nested ProjectDetail) — admin
- `DELETE /api/v1/projects/:id` — Delete (cascades ProjectDetail) — admin

### Services
- `GET /api/v1/services` — List all services — public
- `POST /api/v1/services` — Create — admin
- `PUT /api/v1/services/:id` — Update — admin
- `DELETE /api/v1/services/:id` — Delete — admin

### Testimonials
- `GET /api/v1/testimonials` — List (paginated, filterable via QueryBuilder) — public
- `POST /api/v1/testimonials` — Create — admin
- `PUT /api/v1/testimonials/:id` — Update — admin
- `DELETE /api/v1/testimonials/:id` — Delete — admin

### Blog
- `GET /api/v1/blog` — List published posts (paginated, filterable via QueryBuilder; only `isPublished: true`) — public
- `GET /api/v1/blog/:slug` — Get single published blog post by slug — public
- `POST /api/v1/blog` — Create (admin sees all posts regardless of publish status) — admin
- `PUT /api/v1/blog/:id` — Update — admin
- `DELETE /api/v1/blog/:id` — Delete — admin

### Contact
- `GET /api/v1/contact` — Get contact section config — public
- `PUT /api/v1/contact` — Update contact section config — admin
- `POST /api/v1/contact/submit` — Submit contact form message — public
- `GET /api/v1/contact/submissions` — List all submissions (admin inbox) — admin

### Footer
- `GET /api/v1/footer` — Get footer config — public
- `PUT /api/v1/footer` — Update footer config — admin

### Social Links
- `GET /api/v1/social-links` — List all social links (ordered) — public
- `POST /api/v1/social-links` — Create — admin
- `PUT /api/v1/social-links/:id` — Update — admin
- `DELETE /api/v1/social-links/:id` — Delete — admin

### Section Config
- `GET /api/v1/section-config` — List all section visibility/order configs — public
- `PUT /api/v1/section-config` — Batch update visibility and ordering — admin

## Templates

No templates — this is a pure backend API feature.

## Files to change

- `src/routes/index.ts` — Register all new module routes

## Files to create

For each module under `src/modules/<module>/`:
- `<module>.routes.ts`
- `<module>.controller.ts`
- `<module>.service.ts`
- `<module>.schema.ts` (Zod schemas)

Modules to create (14 total):
1. `hero/`
2. `about/`
3. `skills/`
4. `tech-arsenal/`
5. `education/`
6. `experience/`
7. `projects/`
8. `services/`
9. `testimonials/`
10. `blog/`
11. `contact/`
12. `footer/`
13. `social-links/`
14. `section-config/`

## New dependencies

No new dependencies — all needed packages are already installed.

## Rules for implementation

- All modules follow the existing pattern: route → controller → service → schema
- Use `authenticate` middleware from `shared/middleware/auth` for all admin (non-GET) endpoints
- Use `validateRequest` middleware from `shared/middleware/validate` for all POST/PUT bodies
- Use `QueryBuilder` (`paginate` from `shared/lib/query-builder`) for list endpoints: Experience, Projects, Testimonials, Blog
- Project slugs use a `title`-based slug generated on the backend (lowercase, hyphenated, unique). Add a `slug` field generation in the project service — derive from `title` on create, ensure uniqueness.
- Blog already has a `slug` field (unique) — must be provided on create (frontend should generate from title).
- Singleton sections (Hero, About, Contact, Footer) use `upsert` on PUT — if none exists, create; if exists, update.
- ProjectDetail is created/updated inline with Project operations (nested write in Prisma).
- All Zod schemas should mirror Prisma types exactly, omitting auto-generated fields (id, createdAt, updatedAt).
- Public list endpoints for Experience, Projects, Testimonials, and Blog use `paginate` with search support.
- Blog public GET endpoints filter `isPublished: true`; admin GET uses no filter (or a query param `published=all` to see all).
- Contact submission POST is public (no auth) — rate limiting can be added later.
- Section Config batch PUT accepts an array of `{ sectionKey, isVisible, order }`.
- Follow existing error handling pattern: return `{ error: string }` for failures, `{ data }` or direct object for successes.

## Definition of done

- [ ] All 14 modules have `.routes.ts`, `.controller.ts`, `.service.ts`, `.schema.ts` files
- [ ] `routes/index.ts` registers every module's router under `/api/v1`
- [ ] `pnpm lint` passes with zero errors
- [ ] `pnpm dev` starts without crashes
- [ ] All public GET endpoints return correct data from the database
- [ ] All admin POST/PUT/DELETE endpoints return 401 without a valid JWT
- [ ] Pagination works on Experience, Projects, Testimonials, and Blog list endpoints
- [ ] Projects detail route returns nested ProjectDetail data
- [ ] Blog public routes only return `isPublished: true` posts
- [ ] Contact form submission endpoint stores messages in the database
- [ ] Section Config batch update updates visibility and order correctly
