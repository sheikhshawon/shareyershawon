# Production Website Architecture

This document defines the planned architecture for the production-level personal website. It is a planning document only; it does not imply that the routes, UI, database, or integrations have already been implemented.

The project currently uses Next.js `16.2.9` with the App Router, React `19.2.4`, TypeScript, Tailwind CSS v4, shadcn/ui, and npm. Future implementation should follow the local Next.js documentation in `node_modules/next/dist/docs/` before writing framework code because this version includes breaking changes.

## Product Scope

The website will serve two audiences:

- Public visitors who want to learn about the owner, services, projects, writing, resources, and contact options.
- The site owner or authorized admins who need a private dashboard for managing content, subscribers, messages, analytics, and settings.

The platform should start as a polished personal website and grow into a lightweight content and lead-management system.

## Website Pages

| Page           | Route              | Purpose                                                                                                                           |
| -------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| Home           | `/`                | Primary landing page with positioning, featured services, featured projects, recent writing, resources, and contact entry points. |
| About          | `/about`           | Background, credibility, skills, values, and working style.                                                                       |
| Services       | `/services`        | Service listing with short descriptions and links to detail pages.                                                                |
| Service Detail | `/services/[slug]` | Dynamic detail page for each service, including outcomes, process, deliverables, FAQs, and call to action.                        |
| Projects       | `/projects`        | Project or case study index with filtering-ready data structure.                                                                  |
| Project Detail | `/projects/[slug]` | Dynamic case study page with problem, approach, stack, results, and visuals.                                                      |
| Blog           | `/blog`            | Blog index with categories, featured posts, and pagination-ready structure.                                                       |
| Blog Detail    | `/blog/[slug]`     | Dynamic article page with metadata, category, reading time, author data, and related posts.                                       |
| Resources      | `/resources`       | Curated resources, tools, downloads, links, or learning material.                                                                 |
| Contact        | `/contact`         | Contact form, email/social options, and optional WhatsApp entry point.                                                            |
| Privacy Policy | `/privacy-policy`  | Privacy, tracking, subscriber, analytics, and contact data policy.                                                                |
| Terms          | `/terms`           | Website use, content ownership, disclaimers, and service terms.                                                                   |

## Dashboard Pages

| Page           | Route                    | Purpose                                                                                      |
| -------------- | ------------------------ | -------------------------------------------------------------------------------------------- |
| Dashboard Home | `/dashboard`             | Overview of recent messages, page views, posts, projects, subscribers, and quick actions.    |
| Blogs          | `/dashboard/blogs`       | Create, edit, publish, archive, and manage blog posts and categories.                        |
| Projects       | `/dashboard/projects`    | Manage project case studies, images, tags, status, and featured order.                       |
| Subscribers    | `/dashboard/subscribers` | View subscribers, sync status, source, consent metadata, and Mailchimp state.                |
| Messages       | `/dashboard/messages`    | View contact submissions, status, notes, and notification history.                           |
| Analytics      | `/dashboard/analytics`   | Internal traffic, page views, events, referrers, and conversion-oriented metrics.            |
| Settings       | `/dashboard/settings`    | Site metadata, owner profile, navigation, social links, integration keys, and feature flags. |

Dashboard routes must require authentication and authorization before any implementation is exposed publicly.

## Route Structure

Use the Next.js App Router under `src/app`. Folders define route segments, and a route becomes public only when a `page.tsx` or `route.ts` file exists. Dynamic routes use square-bracket segments such as `[slug]`.

```text
src/
  app/
    layout.tsx
    page.tsx
    about/
      page.tsx
    services/
      page.tsx
      [slug]/
        page.tsx
    projects/
      page.tsx
      [slug]/
        page.tsx
    blog/
      page.tsx
      [slug]/
        page.tsx
    resources/
      page.tsx
    contact/
      page.tsx
    privacy-policy/
      page.tsx
    terms/
      page.tsx
    dashboard/
      layout.tsx
      page.tsx
      blogs/
        page.tsx
      projects/
        page.tsx
      subscribers/
        page.tsx
      messages/
        page.tsx
      analytics/
        page.tsx
      settings/
        page.tsx
    api/
      contact/
        route.ts
      subscribers/
        route.ts
      events/
        route.ts
```

Implementation notes for Next.js `16.2.9`:

- `params` and `searchParams` are async request APIs. Dynamic pages should use `PageProps<'/blog/[slug]'>`, `PageProps<'/projects/[slug]'>`, or equivalent async props and `await props.params`.
- Prefer Server Components for public content pages unless interactivity requires a Client Component.
- Use route handlers for server-only operations such as contact submission, subscriber capture, event tracking, and webhook handling.
- Use metadata exports or `generateMetadata` for SEO and social cards.
- Add `sitemap.ts` and `robots.ts` when dynamic content is ready.

## Folder Structure

The current project is intentionally small. The production structure should grow in a feature-oriented way while keeping shared primitives obvious.

```text
src/
  app/                     App Router routes, layouts, metadata, and route handlers
  components/
    ui/                    shadcn/ui primitives
    layout/                Header, footer, nav, dashboard shell
    shared/                Reusable website sections and small presentational components
    forms/                 Contact, subscriber, and dashboard forms
  config/
    site.ts                Site metadata, navigation, owner profile, social links
    integrations.ts        Non-secret integration configuration
  data/                    Temporary typed seed data before database-backed content
  db/
    schema.ts              Database table definitions when an ORM is selected
    queries/               Server-only query modules by domain
    migrations/            Database migrations
  features/
    blog/                  Blog-specific components, validation, actions, and queries
    projects/              Project-specific components, validation, actions, and queries
    services/              Service-specific content and helpers
    analytics/             Event and page-view tracking helpers
    subscribers/           Newsletter capture and Mailchimp sync helpers
    messages/              Contact message workflows and notifications
  lib/
    auth.ts                Authentication and authorization helpers
    email.ts               Resend integration wrapper
    mailchimp.ts           Mailchimp integration wrapper
    analytics.ts           Internal analytics utilities
    utils.ts               Shared utilities
  styles/
    globals.css
  types/
    index.ts
```

Keep database and integration code server-only. Client Components should receive already-filtered data, never raw secrets, tokens, or unrestricted records.

## Database Tables

The database layer has not been selected yet. The expected schema should support PostgreSQL-compatible deployment on services such as Neon, Supabase, Railway, or Vercel-managed storage.

### `users`

Stores dashboard users and authorization metadata.

Recommended fields:

- `id`
- `name`
- `email`
- `image_url`
- `role`
- `auth_provider`
- `auth_provider_id`
- `last_login_at`
- `created_at`
- `updated_at`

### `projects`

Stores public project and case study content.

Recommended fields:

- `id`
- `title`
- `slug`
- `summary`
- `description`
- `cover_image_url`
- `gallery`
- `client_name`
- `industry`
- `services`
- `technologies`
- `outcomes`
- `status`
- `is_featured`
- `published_at`
- `created_at`
- `updated_at`

### `blog_posts`

Stores blog content.

Recommended fields:

- `id`
- `title`
- `slug`
- `excerpt`
- `content`
- `cover_image_url`
- `category_id`
- `author_id`
- `status`
- `reading_time_minutes`
- `seo_title`
- `seo_description`
- `published_at`
- `created_at`
- `updated_at`

### `blog_categories`

Stores blog category taxonomy.

Recommended fields:

- `id`
- `name`
- `slug`
- `description`
- `sort_order`
- `created_at`
- `updated_at`

### `subscribers`

Stores newsletter subscribers and consent information.

Recommended fields:

- `id`
- `email`
- `name`
- `source`
- `status`
- `mailchimp_id`
- `consent_at`
- `unsubscribed_at`
- `created_at`
- `updated_at`

### `contact_messages`

Stores contact form submissions.

Recommended fields:

- `id`
- `name`
- `email`
- `company`
- `subject`
- `message`
- `source_page`
- `status`
- `ip_hash`
- `user_agent`
- `notified_at`
- `created_at`
- `updated_at`

### `page_views`

Stores internal page-view analytics.

Recommended fields:

- `id`
- `path`
- `referrer`
- `utm_source`
- `utm_medium`
- `utm_campaign`
- `country`
- `device_type`
- `session_id_hash`
- `visitor_id_hash`
- `created_at`

### `events`

Stores conversion and interaction events.

Recommended fields:

- `id`
- `name`
- `path`
- `metadata`
- `session_id_hash`
- `visitor_id_hash`
- `created_at`

### `settings`

Stores editable site and integration settings.

Recommended fields:

- `id`
- `key`
- `value`
- `group`
- `is_public`
- `created_at`
- `updated_at`

## Integrations

### Google Search Console

- Add and verify the production domain after deployment.
- Submit the generated sitemap.
- Monitor indexing, query performance, page experience, and crawl issues.
- Keep structured metadata clean for important public pages.

### Mailchimp

- Use Mailchimp for newsletter list management and campaigns.
- Store local subscriber records for dashboard visibility and consent auditing.
- Sync new subscribers through a server-only integration wrapper.
- Track `mailchimp_id`, sync status, consent timestamp, and unsubscribe state.

### Resend

- Use Resend for contact form notifications and transactional email.
- Send contact notifications to the owner after validation and spam checks.
- Optionally send an acknowledgement email to the sender.
- Keep `RESEND_API_KEY` server-only.

### WhatsApp Floating Chat

- Add as an optional public feature controlled by settings.
- Render only on public pages where direct contact is useful.
- Store phone number and default message in settings or environment-backed config.
- Ensure it does not obscure core navigation, forms, or cookie/privacy controls.

## Environment Variables

Add `.env.example` when these integrations are implemented.

```text
NEXT_PUBLIC_SITE_URL=
DATABASE_URL=
AUTH_SECRET=
AUTH_ADMIN_EMAILS=
RESEND_API_KEY=
CONTACT_EMAIL_TO=
MAILCHIMP_API_KEY=
MAILCHIMP_SERVER_PREFIX=
MAILCHIMP_AUDIENCE_ID=
GOOGLE_SITE_VERIFICATION=
NEXT_PUBLIC_WHATSAPP_PHONE=
```

Only values prefixed with `NEXT_PUBLIC_` may be used in browser code.

## Version 1 Features

Version 1 should deliver the production website and the minimum dashboard needed to manage content safely.

- Public pages for Home, About, Services, Projects, Blog, Resources, Contact, Privacy Policy, and Terms.
- Dynamic detail routes for services, projects, and blog posts.
- SEO metadata for every public route.
- Sitemap and robots support.
- Contact form with validation, persistence, spam protection, and Resend notifications.
- Newsletter subscription capture with Mailchimp sync.
- Optional WhatsApp floating chat.
- Admin authentication and protected dashboard shell.
- Dashboard CRUD for blog posts and projects.
- Dashboard lists for subscribers and contact messages.
- Basic page-view and event tracking.
- Site settings for public metadata, social links, and feature flags.
- Production deployment on Vercel with environment variables configured.

## Version 2 Features

Version 2 should deepen content operations, analytics, and automation after the core site is stable.

- Rich editor or MDX workflow for blog posts and case studies.
- Draft previews and scheduled publishing.
- Media library with image optimization rules.
- Advanced filtering for projects, resources, and blog categories.
- Lead pipeline states for contact messages.
- Email templates and reply workflows.
- Deeper dashboard analytics with date ranges, referrers, funnels, and top content.
- Search across blog posts, projects, services, and resources.
- Role-based permissions beyond a single admin.
- Webhook-based Mailchimp unsubscribe sync.
- Automated backups and export tools.
- Localization-ready content structure if the audience expands.

## Security Considerations

- Protect all `/dashboard` routes with authentication and role checks.
- Keep API keys and database credentials server-only.
- Validate every form submission with a shared schema before database writes.
- Add rate limiting to contact, subscriber, and event endpoints.
- Add spam protection to public forms.
- Sanitize or safely render rich content to prevent stored XSS.
- Store IP addresses as hashes when analytics or abuse prevention needs them.
- Avoid collecting sensitive personal data that is not required.
- Use prepared queries or ORM-safe query builders.
- Add strict authorization checks to every dashboard mutation.
- Add CSRF protection or same-origin protections for mutating actions where appropriate.
- Review dependencies and keep the targeted PostCSS override documented in `FOUNDATION.md`.
- Configure security headers before launch, including a Content Security Policy when third-party scripts are finalized.
- Respect unsubscribe, deletion, and data access requests for subscribers and contacts.

## Future Scalability Notes

- Keep public content pages cache-friendly and mostly server-rendered.
- Use `generateStaticParams` for stable dynamic routes when content volume is manageable.
- Use on-demand revalidation or cache tags when dashboard edits need to update public pages.
- Keep analytics writes lightweight and asynchronous where possible.
- Split dashboard-heavy components from public pages to protect public bundle size.
- Model settings and feature flags so integrations can be disabled without code changes.
- Keep content schemas portable so the site can move from local seed data to a database, CMS, or hybrid model.
- Design database indexes around `slug`, `status`, `published_at`, `created_at`, and analytics date filters.
- Use object storage or a dedicated media service if project and blog imagery grows.
- Add background jobs or queues if Mailchimp sync, notifications, or analytics processing becomes slow.
