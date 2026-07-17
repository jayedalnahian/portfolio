# Product Requirements Document (PRD)
## Dynamic Portfolio Website with Admin Dashboard

**Prepared for:** Md. Jayed Al Nahian
**Document Version:** 1.1 (Updated with Client Guideline Requirements)
**Date:** July 16, 2026

---

## 1. Overview

A full-stack portfolio website where all section content (text, icons, images) is fully dynamic and manageable through a private admin dashboard. The only user of the site will be the site owner — so there is no public registration feature, only a secure login system.

## 2. Goals

- All section content can be updated from the dashboard without touching code.
- Design/theme stays fixed in code (not customizable from the dashboard) — only content is dynamic.
- Single-user system with secure JWT-based custom auth (no registration flow).
- Full CRUD support for list-type data such as Projects, Testimonials, and Blog.
- Scalable backend architecture — filtering, sorting, and pagination via a QueryBuilder pattern.

## 3. Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js, TypeScript, Tailwind CSS, Framer Motion, Lucide React, ShadCN UI, Zod |
| Backend | Express.js, Prisma ORM, PostgreSQL, Zod, Custom Auth (JWT) |
| Image Storage | Cloudinary |
| Data Management | Backend: Custom QueryBuilder (filter/sort/paginate) · Frontend: ShadCN DataTable (built on TanStack Table) |
| Language | English only |

## 4. Sections (Public-Facing Website)

Text, icons, and images for every section are editable from the dashboard.

0. **Navbar** — Fully responsive navigation bar with easy access to every section via smooth-scroll/links (horizontal menu on desktop, hamburger/drawer menu on mobile); menu items are generated dynamically based on which sections are visible (a hidden section won't appear in the navbar either)
1. **Hero** — Name, professional designation (e.g., Frontend Developer/Full Stack Developer), short intro, professional photo, **Resume Download/View button**, social link icons (GitHub, LinkedIn, Twitter, Facebook, etc. — configurable list)
2. **About** — Detailed self-introduction covering:
   - Programming journey (how it started)
   - The kind of work you enjoy
   - Hobbies/interests outside programming (e.g., sports, painting)
   - A tone that reflects your personality
   (Content is editable as rich text, supports multiple paragraphs)
3. **Skills** — Skills displayed in a graphical format (progress bar/badge/icon grid), grouped by category (Frontend/Backend/Tools, etc.)
4. **Technical Arsenal** — Tech stack grouped by category (Frontend/Backend/Tools) with icons
5. **Educational Qualification** — Detailed education above HSC level (institution, degree/program, duration, result/description) (Full CRUD)
6. **Experience** (if applicable) — Institution, role, duration, description (Full CRUD, section can be optional/hidden if there are no entries)
7. **Projects** (minimum 3) — Each project card: project name, project image, "View More / Details" button (Full CRUD) — details below in Section 4.1
8. **Services** — Service title, description, icon (Full CRUD)
9. **Testimonials** — Name, designation, photo, message, rating (Full CRUD)
10. **Blog** — Rich-text (WYSIWYG) posts: title, cover image, content, tags, publish status (Full CRUD)
11. **Contact** — Email, phone number, WhatsApp number (optional), contact form (submissions stored on the backend / forwarded by email)
12. **Footer** (Optional) — Simple, elegant footer: copyright text, quick links, social icons — with a show/hide toggle

Common controls for every section:
- **Show/Hide toggle** — whether the section appears on the public site (and in the navbar)
- **Order/Position** — reorder sections (drag-and-drop)

### 4.1 Project Detail Page (per Project)

Clicking the "View More / Details" button on a project card opens a dedicated detail page (`/projects/[slug]`) containing:

- Main technology stack (as tags)
- Brief description
- Live Project Link
- GitHub Repository Link (**client-side repo only** — the backend repo is not made public)
- Challenges faced during development
- Potential improvements / future plans

All of these fields are editable via Full CRUD from the dashboard (one-to-one data per project).

## 5. Admin Dashboard (Private)

- **Access:** Only at the `/dashboard` or `/admin` route, guarded by JWT-protected middleware
- **Login:** Email + password (a single hardcoded admin user, no sign-up)
- **Content Editor:** A separate form per section (Zod validation)
- **List Management (DataTable):** Projects, Testimonials, Blog, Experience — table view with search, filter, sort, and pagination
- **Image Upload:** Cloudinary integration — upload, preview, replace, delete
- **Section Visibility & Ordering:** Toggle switches + drag-and-drop reordering panel
- **Rich Text Editor:** WYSIWYG editor for blog posts (e.g., Tiptap or Lexical)

## 6. Authentication

- **Type:** Custom Auth (no third-party auth library)
- **Flow:** JWT Access Token (short-lived) + Refresh Token (httpOnly secure cookie)
- **No Registration:** A pre-seeded/hardcoded admin account exists in the database (created via a seed script)
- **Protection:** Next.js middleware guards the `/dashboard` route; protected API endpoints on Express

## 7. Data Model (High-Level)

- `User` (single admin) — id, email, hashedPassword, refreshToken
- `HeroSection` — name, designation, shortIntro, photoUrl, resumeUrl (Cloudinary/PDF link, nullable — the button stays visible even if the resume isn't ready, with the link null/disabled)
- `AboutSection`, `ContactSection` (with whatsappNumber), `FooterSection` — singleton config tables
- `SocialLink` — id, platform (GitHub/LinkedIn/Twitter/Facebook...), url, icon, order
- `Skill` — id, name, icon, category, level, order
- `TechArsenalItem` — id, name, icon, category, order
- `Education` — id, institution, degree/program, duration, result/description, order
- `Project` — id, title, thumbnailUrl, techTags[], order, isPublished
- `ProjectDetail` — id, projectId (1:1), mainTechStack[], briefDescription, liveUrl, githubClientUrl, challengesFaced, futureImprovements
- `Experience` — id, institution, role, startDate, endDate, description, order
- `Service` — id, title, description, icon, order
- `Testimonial` — id, name, designation, photoUrl, message, rating, order
- `BlogPost` — id, title, slug, coverImageUrl, content (rich text), tags[], isPublished, publishedAt
- `SectionConfig` — sectionKey, isVisible, order (central table controlling show/hide and order for every section and navbar item)
- `ContactSubmission` — id, name, email, message, createdAt (messages received via the contact form)

## 8. Backend Architecture

- **QueryBuilder:** A generic filter/sort/pagination handler, reusable across Projects, Testimonials, Blog, and Experience lists
- **Validation:** All input/output validated with Zod schemas, type-safe alongside Prisma
- **API Structure:** RESTful endpoints — public GET (published/visible data), protected POST/PUT/DELETE (admin only)

## 9. Non-Functional Requirements

- Fully responsive across desktop, laptop, tablet, and mobile (mobile-first approach)
- Polished, professional color scheme (fixed theme, defined in code)
- SEO-friendly (Next.js metadata, OpenGraph)
- Fast image loading (Cloudinary optimization + Next.js Image)
- Smooth animation (Framer Motion) — used with performance in mind
- Type-safe end-to-end (TypeScript + Zod + Prisma)
- **Resume Fallback:** Even if no resume file has been uploaded, the button remains visible in the Hero section (clickable/disabled state, and goes live as soon as a PDF is uploaded from the dashboard)

## 10. Out of Scope (V1)

- Multi-user/registration system
- Theme/color customization from the dashboard
- Multi-language support
- Analytics dashboard
- Comment system on blog

## 11. Future Considerations

- Theme customization panel
- Multi-language (Bangla/English toggle)
- Newsletter subscription
- Blog comment system