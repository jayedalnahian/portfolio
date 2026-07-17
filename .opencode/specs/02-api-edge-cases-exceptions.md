# Spec: API Edge Cases and Exception Handling

## Overview

Document every non-happy-path scenario for the 14 backend API modules. This spec defines input validation boundaries, Prisma constraint errors, slug collision handling, ordering conflicts, date logic validation, pagination abuse, auth token edge cases, and consistent error response shapes. Each module's edge cases are enumerated so implementers know exactly what to guard against beyond the basic CRUD flow in spec 01.

## Depends on

- **01-backend-apis** — all routes, controllers, services, and schemas must exist first

## Routes

No new routes. This spec modifies service and schema logic within existing modules.

## Templates

No templates.

## Files to change

Every service file (`<module>.service.ts`) and schema file (`<module>.schema.ts`) created in spec 01, plus:

- `src/shared/lib/query-builder.ts` — harden pagination input parsing
- `src/shared/middleware/globalErrorHandler.ts` — ensure all error shapes are consistent

## Files to create

No new files.

## New dependencies

No new dependencies.

## Rules for implementation

### A. Global error response shape

Every error response MUST follow this exact shape:

```json
{
  "success": false,
  "message": "Human-readable summary",
  "errorSources": [
    { "path": "fieldName", "message": "Specific error" }
  ]
}
```

Status code mapping:
| Code | When |
|------|------|
| 400 | Zod validation failure, malformed ID, invalid enum, negative page |
| 401 | Missing/expired/invalid JWT, missing refresh cookie |
| 404 | Resource by ID or slug not found |
| 409 | Unique constraint (duplicate slug, email) |
| 422 | Business logic violation (endDate before startDate, rating out of range) |
| 429 | Contact form rate limit exceeded |
| 500 | Unhandled Prisma/programming errors |

### B. ID validation — all `:id` params

- Accept only valid 25-character CUID strings (`^[a-z0-9]{25}$`).
- If an ID does not match this pattern, return **400** with `{ path: "id", message: "Invalid resource ID format" }`.
- If a valid-format ID does not exist in the database, return **404** with `{ path: "id", message: "<Model> not found" }`.

### C. Slug validation — Project and Blog

**Project slug** (generated server-side):
- Derive from `title` on create: lowercase, replace non-alphanumeric with `-`, collapse multiple `-`, trim leading/trailing `-`.
- If the generated slug collides with an existing project, append `-1`, `-2`, etc.
- On PUT, if `title` changes, regenerate the slug using the same rules. If the new slug collides with a *different* project's slug, append a suffix. Never change slug if title is unchanged.
- Max length: 80 characters. Truncate before suffixing.

**Blog slug** (provided by frontend):
- Must match `^[a-z0-9]+(?:-[a-z0-9]+)*$` — lowercase kebab-case only.
- On POST, if duplicate → **409** with `{ path: "slug", message: "A post with this slug already exists" }`.
- On PUT, if changing slug to one that belongs to a *different* post → **409**.
- Slug should be immutable once set in production; only allow modification if the post is still unpublished (or always allow — document the choice).

### D. Pagination / QueryBuilder hardening

Current `buildPrismaQuery` accepts `page` and `limit` as strings and parses them. Hardening:

- **Page**: clamp to minimum 1. If `page` is NaN, negative, or `0`, treat as 1.
- **Limit**: clamp to `[1, 100]`. If NaN, negative, or `0`, default to 10. If > 100, clamp to 100.
- **sortBy**: whitelist allowed field names for each model. If an invalid `sortBy` is provided, silently fall back to `createdAt` (do NOT return an error — the frontend may send arbitrary column names).
- **sortOrder**: only `"asc"` or `"desc"`. Anything else defaults to `"desc"`.
- **search**: optional string. Truncate to 100 characters max.
- **filter**: optional record. Validate that filter keys correspond to actual model fields.

### E. Order field — all ordered models

All models with an `order` field (Skill, TechArsenalItem, Education, Experience, Project, Service, Testimonial, SocialLink):
- On POST, if `order` is not provided, auto-assign `(max order in table) + 1`. If `order` is provided and collides with an existing row, increment all existing rows with `order >= provided order` by 1 (shift down).
- On DELETE, decrement all rows with `order > deleted row's order` by 1 (close the gap).
- On PUT, if `order` changes, handle reordering as a shift (same logic as create).
- `order` must be `>= 0`. Clamp negative values to 0.

### F. Date validation — Experience only

- `startDate`: must be a valid ISO 8601 date string. Required.
- `endDate`: optional. If provided, must be a valid ISO 8601 date string. If provided, must be strictly after `startDate`. Return **422** on violation.
- Parse via `new Date()` and check `isNaN`. Store as `DateTime` in Prisma.

### G. Rating validation — Testimonial only

- `rating`: integer, minimum 1, maximum 5. Return **422** if out of range.

### H. Level validation — Skill only

- `level`: integer, minimum 0, maximum 100. Return **422** if out of range.

### I. Singleton sections — Hero, About, Contact, Footer

- On PUT, use Prisma `upsert` with a fixed ID or find-first logic (there should only ever be one row). Since these models don't have a `@unique` natural key, the service should:
  1. Try `findFirst` to get the existing record.
  2. If found, `update` by id.
  3. If not found, `create`.
- There is no POST/DELETE for singletons — they exist as long as the app does.

### J. Contact form submission — rate limiting

- `POST /api/v1/contact/submit`: apply a simple in-memory rate limiter (no extra package — use a `Map<string, { count: number; resetAt: number }>` keyed by IP).
- Max 3 submissions per IP per 10 minutes.
- Return **429** with `{ path: "", message: "Too many submissions. Please try again later." }` when exceeded.
- Do NOT apply auth — this endpoint is public.

### K. Auth token edge cases

- **Access token expired**: return 401 `{ path: "token", message: "Invalid or expired token" }`. Frontend will call `/auth/refresh`.
- **Refresh token expired or mismatch**: return 401 `{ path: "token", message: "Invalid refresh token" }`. Frontend redirects to login.
- **No refresh cookie on `/auth/refresh`**: return 401 `{ path: "cookie", message: "Refresh token required" }`.
- **No auth header on protected routes**: return 401 `{ path: "header", message: "Access token required" }`.
- **Malformed auth header** (not starting with "Bearer "): treat same as missing → 401.

### L. Empty request body on POST/PUT

- If `req.body` is empty or `undefined` after JSON parse, `validateRequest` will pass an empty object to Zod, which should fail all required fields. Ensure every schema has at least one required field so the error is meaningful.

### M. Unique constraint — all models

- Prisma error code `P2002` is already handled by `handlePrismaError` returning **409**.
- Unique fields in the schema:
  - `User.email`
  - `BlogPost.slug`
  - `SectionConfig.sectionKey` (handled by batch update — single updates not exposed)
  - `ProjectDetail.projectId` (foreign key unique — error should not surface to user)
- For Blog slug collisions, consider catching P2002 in the service layer and returning a friendlier response rather than a raw Prisma error.

### N. Per-module input edge cases

#### Hero
- `name`, `designation`, `shortIntro`: required, non-empty strings. Trim whitespace before validation.
- `photoUrl`, `resumeUrl`: optional strings. If provided, must be valid URLs (http/https). If empty string, coerce to `null`.

#### About
- `content`: required, non-empty string. Accept rich text (HTML allowed).

#### Skills
- `name`: required, non-empty.
- `icon`: optional. If present, must be a valid Lucide icon name (no strict validation — trust the frontend).
- `category`: required, non-empty.
- `level`: optional, default 50. If provided, must be 0–100. Integer.

#### Tech Arsenal
- `name`: required, non-empty.
- `icon`: optional — same as Skills.
- `category`: required, non-empty.

#### Education
- `institution`, `degree`, `duration`: required, non-empty.
- `result`: optional. If empty string, coerce to `null`.

#### Experience
- `institution`, `role`, `description`: required, non-empty.
- `startDate`: required, valid ISO date.
- `endDate`: optional. If present, must be after `startDate`.
- `description`: max 2000 characters.

#### Projects
- `title`: required, non-empty. Max 200 characters.
- `thumbnailUrl`: optional. If provided, validate URL.
- `techTags`: optional string array. Default to `[]`.
- `isPublished`: optional boolean. Default `true`.
- `order`: optional. Auto-assign if missing.
- `detail` (nested ProjectDetail): optional on create (project can exist without detail). If provided, validate:
  - `mainTechStack`: optional string array.
  - `briefDescription`: required if detail object exists. Max 2000 chars.
  - `liveUrl`, `githubClientUrl`, `challengesFaced`, `futureImprovements`: optional strings. If provided, validate URLs for `liveUrl` and `githubClientUrl`. Max 5000 chars for text fields.
- On PUT: if `detail` is omitted, leave existing detail unchanged. If included, upsert the detail (create if none, update if exists).

#### Services
- `title`, `description`, `icon`: required, non-empty.
- `description`: max 1000 characters.

#### Testimonials
- `name`, `message`: required, non-empty.
- `designation`, `photoUrl`: optional. If empty string, coerce to `null`.
- `rating`: optional, default 5. Must be 1–5.

#### Blog
- `title`: required, non-empty. Max 300 characters.
- `slug`: required, valid kebab-case. Max 200 characters.
- `coverImageUrl`: optional. If provided, validate URL.
- `content`: required. Rich text (HTML allowed). Max 100000 characters.
- `tags`: optional string array. Max 10 tags, each max 50 chars.
- `isPublished`: optional boolean. Default `false`.
- On publish (`isPublished` changes from `false` to `true`): set `publishedAt` to `new Date()` automatically. Never allow manual `publishedAt` setting.
- On unpublish: leave `publishedAt` as-is (don't clear it).

#### Contact
- `email`: required, valid email format.
- `phoneNumber`: required, non-empty.
- `whatsappNumber`: optional. If empty string, coerce to `null`.

#### Contact Submission
- `name`: required, non-empty. Max 100 characters.
- `email`: required, valid email format.
- `message`: required, non-empty. Max 2000 characters.

#### Footer
- `copyrightText`: required, non-empty.
- `showFooter`: optional boolean. Default `true`.

#### Social Links
- `platform`: required, non-empty. Max 50 characters.
- `url`: required, must be a valid URL (http/https).
- `icon`: required, non-empty (Lucide icon name).

#### Section Config (batch PUT)
- Body must be a non-empty array.
- Each item: `{ sectionKey: SectionKey, isVisible?: boolean, order?: number }`.
- Validate `sectionKey` is a valid `SectionKey` enum value. Return **400** with invalid key name if not.
- If `sectionKey` doesn't exist in DB, `upsert` it (create with given values).
- `order`: optional, default 0. If negative, clamp to 0.
- Return the updated full list of all SectionConfigs.

### O. Empty list responses

- All `GET` list endpoints return a consistent shape:
  ```json
  {
    "data": [],
    "meta": {
      "page": 1,
      "limit": 10,
      "total": 0,
      "totalPages": 0
    }
  }
  ```
- Non-paginated lists (Skills, Tech Arsenal, Education, Services, Social Links) return a plain array `[]` wrapped in `{ data: [] }`.

### P. HTTP status code per operation type

- `GET` (single): 200 — returns `{ data: resource }` or `{ data, meta }` for paginated.
- `GET` (list): 200.
- `POST`: 201 — returns `{ data: createdResource }`.
- `PUT`: 200 — returns `{ data: updatedResource }`.
- `DELETE`: 200 — returns `{ message: "Resource deleted successfully" }`.

## Definition of done

- [ ] Every service file validates all edge cases listed in section N (per-module)
- [ ] Zod schemas enforce string min/max lengths, URL format, enum values, and integer ranges
- [ ] Pagination params are clamped and sanitized in query-builder.ts
- [ ] ID format validation rejects non-CUID strings with 400
- [ ] Project slug generation handles deduplication with suffix
- [ ] Blog slug collision returns 409 with a clear message
- [ ] Date ordering (startDate < endDate) enforced for Experience with 422
- [ ] Rating 1–5 enforced for Testimonial with 422
- [ ] Level 0–100 enforced for Skill with 422
- [ ] Order field auto-assignment and shift logic works on create/update/delete
- [ ] Singleton sections use upsert pattern (no duplicate rows)
- [ ] Contact form has IP-based rate limiting (max 3 per 10 min)
- [ ] Blog `publishedAt` auto-set on first publish, never on unpublish
- [ ] Section Config batch PUT validates enum keys and upserts missing entries
- [ ] All DELETE operations return 200 with `{ message }` not raw Prisma output
- [ ] All list endpoints return consistent empty-array shape when no data
- [ ] `pnpm lint` passes with zero errors
- [ ] `pnpm dev` starts without crashes
