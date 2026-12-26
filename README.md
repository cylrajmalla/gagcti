# Good As Gold Cyber Technologies Inc. — Marketing Website

This repository is the public marketing website for [Good As Gold Cyber Technologies Inc.](https://goodasgoldtech.com). It is a Next.js App Router site (TypeScript, React, Tailwind CSS) covering services, industries, leadership, careers, and contact. Production is served by the existing Cloudflare Worker `gagcti`.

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

`NEXT_PUBLIC_GALLI_MAP_KEY` is inlined at build time, so rebuild after changing it. Runtime values such as `RESEND_API_KEY` belong on the Cloudflare Worker, not in git.

## Scripts

```bash
npm run dev      # local Next.js development server
npm run lint     # ESLint
npx tsc --noEmit # TypeScript check
npm run build    # Next.js production build
npm run preview  # OpenNext build + local Workers preview
npm run deploy   # OpenNext build + deploy to the gagcti Worker
npm run start    # serve a Next.js production build locally
```

## Cloudflare deploy

The Worker is already provisioned as `gagcti`, with custom domains `goodasgoldtech.com` and `www.goodasgoldtech.com`. `wrangler.jsonc` keeps those dashboard domains in place by omitting `routes`, and it preserves dashboard environment variables with `keep_vars`.

### Local deploy

1. Authenticate Wrangler with `npx wrangler login`, or export `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
2. Set `NEXT_PUBLIC_GALLI_MAP_KEY` in the environment if the production maps should be baked into the build.
3. Run `npm run deploy`.

Set Worker runtime secrets and vars on Cloudflare (dashboard or Wrangler). Do not commit them:

```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put CONTACT_FROM_EMAIL
npx wrangler secret put CONTACT_TO_EMAIL   # optional
```

### GitHub Actions

`.github/workflows/ci.yml` still lints, type-checks, and builds on pull requests and pushes to `main`. `.github/workflows/deploy.yml` builds with OpenNext and deploys to the `gagcti` Worker on pushes to `main` and on manual `workflow_dispatch`. Pull requests do not deploy.

Add these GitHub repository secrets (**Settings → Secrets and variables → Actions**):

| Secret | Required | Purpose |
| --- | --- | --- |
| `CLOUDFLARE_API_TOKEN` | Yes | API token that can deploy the `gagcti` Worker. Use the **Edit Cloudflare Workers** template, scoped to this account. |
| `CLOUDFLARE_ACCOUNT_ID` | Yes | Cloudflare account ID that owns the `gagcti` Worker. |
| `NEXT_PUBLIC_GALLI_MAP_KEY` | For live maps | Public Galli Maps token inlined during the OpenNext build. A repository variable with the same name also works. |

Create the API token in the Cloudflare dashboard under **My Profile → API Tokens**. Do not put account IDs, tokens, or app secrets in tracked files.

Security headers, including Content-Security-Policy, are defined in `next.config.ts`. Hashed `/_next/static/*` files are cached through `public/_headers`.
