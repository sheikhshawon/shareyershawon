# Portfolio Platform Foundation

This document records the current production foundation for the personal portfolio platform. It is intended to keep future development aligned with the initial architecture, dependency decisions, deployment path, and next implementation phases.

## Current Tech Stack

- **Framework:** Next.js `16.2.9`
- **Routing:** Next.js App Router
- **Language:** TypeScript
- **Runtime UI:** React `19.2.4` and React DOM `19.2.4`
- **Styling:** Tailwind CSS v4
- **UI System:** shadcn/ui with Radix-based components
- **Icons:** Lucide React
- **Formatting:** Prettier with `prettier-plugin-tailwindcss`
- **Linting:** ESLint with `eslint-config-next`
- **Package Manager:** npm with `package-lock.json`

## Folder Structure

```text
src/
  app/
    layout.tsx       Root App Router layout and metadata
    page.tsx         Homepage placeholder
    favicon.ico      App favicon
  components/
    ui/              shadcn/ui components
  config/
    site.ts          Site-level configuration and metadata values
  lib/
    utils.ts         Shared utilities, including shadcn class merging helper
  styles/
    globals.css      Tailwind, shadcn theme tokens, and global styles
  types/
    index.ts         Shared TypeScript types
```

The structure is intentionally small and scalable. Feature-specific folders should be introduced only when the portfolio gains real content areas, data models, or reusable workflows.

## Available npm Scripts

```bash
npm run dev
```

Starts the local development server.

```bash
npm run build
```

Creates a production build and validates the Next.js App Router application.

```bash
npm run start
```

Starts the production server after a successful build.

```bash
npm run lint
```

Runs ESLint across the project.

```bash
npm run format
```

Formats project files with Prettier.

```bash
npm run format:check
```

Checks formatting without modifying files.

## Dependency and Security Decisions

### Next.js Version

Next.js is pinned to `16.2.9` to keep the project on the current intended framework version. Dependency fixes should not downgrade Next.js unless there is an explicit product or security reason to do so.

### PostCSS Audit Finding

`npm audit` previously reported a moderate vulnerability for `postcss < 8.5.10`.

The dependency investigation showed:

- Tailwind CSS v4 and shadcn/ui resolved to patched `postcss@8.5.15`.
- The audit warning came from Next.js installing its own nested `postcss@8.4.31`.
- The issue was therefore an indirect dependency warning through Next.js, not a direct application dependency.

The safe fix was to add a targeted npm override:

```json
"overrides": {
  "next": {
    "postcss": "8.5.15"
  }
}
```

This keeps Next.js at `16.2.9` while forcing its nested PostCSS dependency to the patched `8.5.15` release.

### Why `npm audit fix --force` Was Not Used

`npm audit fix --force` was intentionally avoided because npm suggested a breaking remediation path that could downgrade or otherwise replace Next.js. That would be unsafe for a production foundation because it could change framework behavior, App Router compatibility, React compatibility, and lockfile stability.

The chosen override is narrower, auditable, and preserves compatibility with the existing Next.js version.

## Deployment Plan

### GitHub

1. Initialize or connect the project to a Git repository.
2. Commit the foundation files, including `package.json`, `package-lock.json`, `components.json`, and this document.
3. Push the repository to GitHub.
4. Use protected branches once the project has production traffic or collaborative changes.

Recommended baseline branches:

- `main`: production-ready source
- feature branches: isolated work for new sections, CMS work, design changes, or integrations

### Vercel

1. Import the GitHub repository into Vercel.
2. Use the default Next.js framework preset.
3. Keep the install command as `npm install`.
4. Keep the build command as `npm run build`.
5. Set the output configuration to Vercel defaults for Next.js.
6. Add production environment variables in Vercel before enabling features that require secrets.
7. Configure the custom domain after the first successful deployment.

Vercel should build directly from `main` for production. Preview deployments should be used for pull requests or feature branches.

## Environment Variable Plan

No required environment variables are currently needed for the foundation.

When environment variables are introduced:

- Use `.env.local` for local-only values.
- Do not commit real secrets.
- Add a committed `.env.example` with safe placeholder values.
- Store production secrets in Vercel Project Settings.
- Prefix browser-exposed values with `NEXT_PUBLIC_`.
- Keep private API keys server-only and avoid exposing them through client components.

Potential future variables:

```text
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_GA_ID=
RESEND_API_KEY=
CONTACT_EMAIL_TO=
CMS_API_TOKEN=
```

## Next Development Phases

### Phase 1: Portfolio Structure

- Define site navigation and content sections.
- Add real homepage sections.
- Create layout primitives for page width, sections, and typography.
- Establish responsive design rules for desktop and mobile.

### Phase 2: Content and Case Studies

- Add project data types and content configuration.
- Build project listing and project detail pages.
- Add case study templates.
- Define image and asset handling conventions.

### Phase 3: Interaction and Contact

- Add contact form UI and validation.
- Choose a mail provider or server-side contact workflow.
- Add spam protection if public forms are enabled.
- Add accessible loading, success, and error states.

### Phase 4: SEO, Analytics, and Performance

- Finalize metadata for all routes.
- Add Open Graph images.
- Add sitemap and robots configuration.
- Add analytics only after privacy and consent requirements are clear.
- Run Lighthouse and Web Vitals checks before launch.

### Phase 5: Production Hardening

- Add automated checks for lint, build, and formatting in CI.
- Review dependency updates on a regular cadence.
- Add error monitoring if the platform gains dynamic server behavior.
- Confirm Vercel preview and production deployment flows.
