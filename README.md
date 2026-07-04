# oluwadamilolashabi.com

Personal portfolio for **Oluwadamilola Shabi** — Frontend Engineer (React · TypeScript · Next.js).

Live: **https://www.oluwadamilolashabi.com**

## Overview

A statically-exported Next.js site with a hand-built design system, light/dark theming,
and an accessible, animated contact flow. No CMS — content lives in typed data files so
sections stay easy to update and type-safe.

## Stack

- **Next.js 15** (App Router, `output: export` static build)
- **React 19** + **TypeScript**
- **Tailwind CSS v4** with CSS-variable theming
- **next-themes** for light/dark mode
- **Framer Motion** for the toast/interaction animations
- **lucide-react** icons

## Structure

```
src/
  app/            # layout, page composition, global styles
  components/
    hero/         # landing hero
    about/        # about section
    projects/     # Selected Work grid + modal (data-driven)
    skills/       # technical expertise cards
    experience/   # roles timeline
    contact/      # accessible contact form + toast
    shell/        # navbar, footer, logo
    theme/        # theme provider + toggle
  data/           # typed content (experience, etc.)
```

## Local development

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

## Build

```bash
pnpm build        # static export to ./out
```

## Environment

The contact form posts to a webhook. Create `.env` (gitignored):

```
NEXT_PUBLIC_CONTACT_WEBHOOK=<your-webhook-url>
```

## Deployment

Static export deployed to GitHub Pages via GitHub Actions (see `.github/`), served
on the custom domain in `CNAME`.
