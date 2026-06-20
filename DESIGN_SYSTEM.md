# Figma Design System Analysis

Source file:

`C:\Users\Shawon Sheikh\Downloads\drive-download-20260619T162210Z-3-001\lean-business-consulting-website-2025-05-16-14-44-09-utc\Main File\FIG\Lean - Business & Consulting Website.fig`

This document translates the Lean business consulting Figma into a scalable production design system for the Shareyer Shawon Next.js project. It is documentation and token implementation only; no pages are built here.

## Extraction Notes

The `.fig` file is a Figma ZIP container, but its `canvas.fig` payload is proprietary binary. The reliable extraction sources are:

- The included full-page PNG preview at `PNG/Lean - Business & Consulting Website.png`.
- Package metadata from `meta.json`.
- The included readme, which confirms the design font is **Poppins**.

The preview dimensions are `1920 x 7000`. Dominant sampled colors:

| Token role        | Approx color          | Usage                                     |
| ----------------- | --------------------- | ----------------------------------------- |
| Page background   | `#C0D0D0`             | Main website canvas                       |
| Elevated surface  | `#D0D8D8`             | Cards, panels, FAQ box, testimonial cards |
| Secondary surface | `#C8D8D8`             | Subtle section/card variation             |
| Primary text      | `#0D1111`             | Headlines, nav, main copy, icons          |
| Muted text        | `#485050`             | Supporting copy, descriptions, metadata   |
| Subtle border     | `rgb(13 17 17 / 10%)` | Dividers, FAQ rows, card separation       |

## Design Direction

The design is editorial and consulting-focused rather than SaaS-dashboard-like. It uses a calm monochrome blue-gray palette, large Poppins headings, soft rounded cards, and restrained icons. The layout should feel premium, quiet, and strategic.

Do not redesign the layout when implementing pages. Preserve:

- Large negative space.
- Pale blue-gray background.
- Oversized display headings.
- Rounded content panels.
- Minimal black CTAs and icon buttons.
- Low-contrast dividers.
- Sparse navigation.

## Design Tokens

### Colors

Implemented in [globals.css](d:/shareyershawon/src/styles/globals.css:1).

```css
:root {
  --background: #c0d0d0;
  --foreground: #0d1111;
  --surface: #c8d8d8;
  --surface-elevated: #d0d8d8;
  --card: #d0d8d8;
  --card-foreground: #0d1111;
  --primary: #0d1111;
  --primary-foreground: #d0d8d8;
  --secondary: #d0d8d8;
  --secondary-foreground: #0d1111;
  --muted: #c8d8d8;
  --muted-foreground: #485050;
  --accent: #d8e2e2;
  --accent-foreground: #0d1111;
  --border: rgb(13 17 17 / 10%);
  --input: rgb(13 17 17 / 12%);
  --ring: #485050;
}
```

### Typography

The Figma package specifies **Poppins**.

Use `next/font/google` with these practical production weights:

- `300`: display headlines when a lighter editorial style is needed.
- `400`: body copy.
- `500`: nav, labels, compact metadata.
- `600`: section headings, cards, buttons.
- `700`: rare emphasis only.

Recommended scale:

| Use             | Desktop      | Mobile      | Weight  | Line height |
| --------------- | ------------ | ----------- | ------- | ----------- |
| Hero heading    | `96px-112px` | `54px-64px` | 400     | 0.98-1.05   |
| Section heading | `72px-84px`  | `42px-52px` | 400     | 1.05        |
| Card heading    | `28px-36px`  | `22px-28px` | 500     | 1.2         |
| Body            | `16px-18px`  | `15px-16px` | 400     | 1.6         |
| Meta / label    | `12px-14px`  | `12px`      | 500-600 | 1.3         |

Global font has been switched to Poppins in [layout.tsx](d:/shareyershawon/src/app/layout.tsx:1).

### Spacing

The design uses generous vertical rhythm and a centered content width.

Recommended scale:

- Page gutter: `80px` desktop, `24px` tablet, `16px` mobile.
- Section vertical spacing: `160px-220px` desktop, `80px-120px` mobile.
- Card internal padding: `40px-56px` large cards, `24px-32px` compact cards.
- Grid gap: `80px-120px` for major content groups, `24px-48px` for card groups.
- FAQ row spacing: `28px-36px`.

### Radius

The Figma relies on soft cards and panels.

- Global radius token: `24px`.
- Compact pills/buttons: `999px` where appropriate.
- Cards/stat panels/testimonials: `24px`.
- Small chips: `16px-20px`.

### Shadows

The design is mostly flat. Elevation should be subtle.

```css
--elevation-sm: 0 1px 2px rgb(13 17 17 / 4%);
--elevation-md: 0 18px 40px rgb(13 17 17 / 8%);
--elevation-lg: 0 32px 72px rgb(13 17 17 / 12%);
```

Use shadows sparingly; separate most content with color blocks, spacing, and dividers.

## Reusable Components

### Navbar

Observed structure:

- Left logo mark and `Lean` wordmark.
- Center nav links: Home, About, Features, Services, Pricing.
- Right utility icons: search, notification, profile/account.

Next.js architecture:

```text
src/components/layout/navbar.tsx
src/components/layout/nav-link.tsx
src/config/site.ts
```

Implementation notes:

- Use semantic `<header>` and `<nav aria-label="Primary">`.
- Keep height compact, around `72px-88px`.
- Use icon buttons for utilities, not text labels.
- Mobile should collapse into a menu button and drawer/sheet.

### Footer

Observed structure:

- Brand summary column.
- Company links.
- Services links.
- Resources links.
- Contact details with icons.

Next.js architecture:

```text
src/components/layout/footer.tsx
src/config/site.ts
```

Implementation notes:

- Use multiple labelled nav regions.
- Keep background the same pale blue-gray family.
- Use small text and clear column grouping.

### Button

Observed variants:

- Primary dark text/button action.
- Minimal text link: `Learn More`.
- Circular icon buttons for carousel/social controls.

Next.js architecture:

```text
src/components/ui/button.tsx
src/components/ui/icon-button.tsx
```

Implementation notes:

- Primary: black background, pale text.
- Ghost/link: no background, strong text, subtle hover.
- Icon buttons: circular or soft pill, `aria-label` required.
- Maintain visible focus rings.

### Card

Observed uses:

- Service cards with image and text.
- Rounded metric panels.
- FAQ container.
- Testimonial cards.

Next.js architecture:

```text
src/components/ui/card.tsx
src/components/features/services/service-card.tsx
```

Implementation notes:

- Surface `#D0D8D8`.
- Radius `24px`.
- Avoid heavy borders; use soft contrast and spacing.
- Images may partially bleed or anchor to a card edge.

### Statistic Card

Observed examples:

- `30+ Learn More`
- `60+ Client Retention Rate`
- `4.2 Months Average Engagement`
- `37% Growth`, `25+ Served`, `82% Client`

Next.js architecture:

```text
src/components/ui/statistic-card.tsx
```

Suggested props:

```ts
type StatisticCardProps = {
  value: string;
  label: string;
  description?: string;
  orientation?: "vertical" | "horizontal";
};
```

Implementation notes:

- Large numeric value.
- Small muted label.
- Optional divider for grouped stats.

### Testimonial Card

Observed structure:

- Large quote mark.
- Short testimonial text.
- Avatar.
- Name and role.

Next.js architecture:

```text
src/components/features/testimonials/testimonial-card.tsx
src/components/features/testimonials/testimonial-grid.tsx
```

Implementation notes:

- Use semantic `<figure>`, `<blockquote>`, and `<figcaption>`.
- Avatar must include accessible alt text unless decorative.
- Carousel arrows require accessible labels.

### Section Header

Observed structure:

- Tiny uppercase eyebrow.
- Large two-line heading.
- Optional supporting paragraph aligned away from heading.

Next.js architecture:

```text
src/components/layout/section-header.tsx
```

Suggested props:

```ts
type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center" | "split";
};
```

Implementation notes:

- Support split layouts because the Figma often places copy to the right of the heading.
- Keep letter spacing normal for headings.

### Newsletter Form

Not visible in the preview, but required for production lead capture and content growth.

Next.js architecture:

```text
src/components/forms/newsletter-form.tsx
src/actions/subscriber.actions.ts
src/lib/validations/subscriber.validation.ts
```

Implementation notes:

- Use existing subscriber server action.
- Include accessible label, email input, submit button, success/error messaging.
- Keep it visually calm: single-line desktop form, stacked mobile form.

## Component Architecture

Recommended production structure:

```text
src/
  components/
    ui/
      button.tsx
      badge.tsx
      card.tsx
      container.tsx
      input.tsx
      textarea.tsx
      statistic-card.tsx
    layout/
      navbar.tsx
      footer.tsx
      section-header.tsx
    forms/
      newsletter-form.tsx
      contact-form.tsx
    features/
      services/
        service-card.tsx
      testimonials/
        testimonial-card.tsx
        testimonial-grid.tsx
      faqs/
        faq-accordion.tsx
      stats/
        stats-row.tsx
  config/
    site.ts
    navigation.ts
```

Guidelines:

- `ui/` contains low-level reusable primitives.
- `layout/` contains sitewide structural components.
- `forms/` contains client/server-action form integrations.
- `features/` contains domain-specific components that map to website sections.
- Pages should compose components; pages should not own reusable visual rules.

## Tailwind Theme Variables

The project uses Tailwind v4 CSS variables through `@theme inline`.

Current generated theme mappings:

```css
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-surface: var(--surface);
  --color-surface-elevated: var(--surface-elevated);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --font-sans: var(--font-poppins);
  --radius-md: var(--radius);
  --radius-lg: var(--radius);
  --shadow-sm: var(--elevation-sm);
  --shadow-md: var(--elevation-md);
  --shadow-lg: var(--elevation-lg);
}
```

## Accessibility Requirements

- All icon-only controls need `aria-label`.
- Inputs need visible labels, not placeholder-only labels.
- FAQ accordion buttons must expose expanded/collapsed state.
- Testimonial carousel controls must be keyboard operable.
- Text contrast should use `#0D1111` on `#C0D0D0` or `#D0D8D8`.
- Do not place small muted copy below `14px` for important content.

## Implementation Rule

When building pages from this design, preserve the Figma hierarchy and spacing. Convert sections into components, but do not reinterpret the page into a different visual style.
