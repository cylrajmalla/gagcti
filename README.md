# Good As Gold Cyber Technologies Inc. — Marketing Website

This repository is the public marketing website for [Good As Gold Cyber Technologies Inc.](https://goodasgoldtech.com). It is a statically generated Next.js App Router site (TypeScript, React, Tailwind CSS) covering services, industries, leadership, careers, and contact.

## Requirements

- Node.js 20 or later
- npm

## Setup

```bash
npm ci
cp .env.example .env.local
```

Edit `.env.local` with the values for your environment. Do not commit real secrets.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_GALLI_MAP_KEY` | For live maps | Public Galli Maps access token used by the office iframes on `/about`. If unset, the page shows an address fallback instead of an empty map. |
| `RESEND_API_KEY` | For server-side email | Resend API key used by `POST /api/contact`. |
| `CONTACT_FROM_EMAIL` | For server-side email | Verified Resend sender, for example `Good As Gold Website <noreply@goodasgoldtech.com>`. |
| `CONTACT_TO_EMAIL` | Optional | Catch-all destination inbox. If unset, inquiries route by topic to `careers@`, `partnership@`, or `clients@` at `goodasgoldtech.com`. |

The contact form submits to the Next.js route handler when `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` are set. If email delivery is not configured, or the provider request fails, the form falls back to a `mailto:` draft so visitors can still send the inquiry from their mail app.

Set the same variables on the host that runs `next start` (or the equivalent Node server). `NEXT_PUBLIC_GALLI_MAP_KEY` is inlined at build time, so rebuild after changing it.

## Scripts

```bash
npm run dev      # local development server
npm run lint     # ESLint
npx tsc --noEmit # TypeScript check
npm run build    # production build
npm run start    # serve the production build
```

## Deploy

This app expects a Node.js host that can run `next build` and `next start`. Route handlers such as `/api/contact` are not available from a purely static file export.

1. Install dependencies with `npm ci`.
2. Set the environment variables above.
3. Run `npm run build`.
4. Start the server with `npm run start`.

Security headers, including Content-Security-Policy, are defined in `next.config.ts`.
