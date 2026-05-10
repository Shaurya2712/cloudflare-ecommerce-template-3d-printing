# Cloudflare Ecommerce Template

A premium ecommerce starter built for Cloudflare Pages with Next.js 15, React 19, Tailwind CSS, Drizzle ORM, Cloudflare D1/R2, and a lightweight admin interface.

## Purpose

This repository is designed as a reusable ecommerce template for makers, agencies, and founders who want a Cloudflare-first storefront with modern React and server-side rendering.

It includes:
- multi-category search and product filtering
- product catalog and checkout flows
- custom admin product management
- Cloudflare D1 database migrations and R2 image storage
- reusable UI primitives and skeleton loading states

## Features

- Cloudflare Pages-ready Next.js App Router setup
- Cloudflare D1 + Drizzle ORM database management
- Cloudflare R2 image storage support
- Custom session-based admin auth
- Multi-category search filters
- Reusable UI primitives: buttons, dialogs, forms, skeletons
- Admin dashboard with product/category management
- Full TypeScript + ESLint support

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Create your environment file

```bash
cp .env.example .env.local
```

Fill in the required values, especially email and auth secrets.

### 3. Initialize the database

```bash
npm run db:migrate
wrangler d1 execute DB --local --file=seed.sql
```

### 4. Start local development

```bash
npm run dev
```

Open `http://localhost:3000`.

## Minimal Local Setup

If you want a fast local preview, follow these steps:

```bash
npm install
cp .env.example .env.local
npm run db:migrate
wrangler d1 execute DB --local --file=seed.sql
npm run dev
```

### Reset demo data

To reset the local demo database and reload seeded content:

```bash
npm run reset-demo
```

## Cloudflare Deployment

This template is built for Cloudflare Pages using `@cloudflare/next-on-pages`.

### 1. Authenticate Wrangler

```bash
wrangler login
```

### 2. Create Cloudflare resources

```bash
wrangler d1 create store-db
wrangler r2 bucket create store-public
wrangler r2 bucket create store-private
```

### 3. Update `wrangler.toml`

Replace the placeholder `database_id`, bucket names, and secret values with your Cloudflare account settings.

### 4. Build for Pages

```bash
npm run pages:build
```

### 5. Deploy to Pages

```bash
wrangler pages deploy .vercel/output/static
```

## Vercel Preview

Vercel can be used to preview the app, but Cloudflare Pages is the recommended production platform.

This repository is Cloudflare-first. If you want to adapt the stack for a generic SQL backend or local SQLite, the main customization points are:

- `src/lib/db/` for database adapters and connection logic
- `wrangler.toml` for Cloudflare D1/R2 bindings
- `src/config/site.ts` for environment-driven settings

A generic SQL alternative is not included out of the box, but the app is structured so database logic is centralized.

### Preview notes

- Use `npm run pages:preview` for a local Cloudflare Pages-style preview.
- Vercel is useful for demoing the frontend but not required for the Cloudflare-first stack.

## Setup Scripts

- `npm run setup` — installs dependencies, runs migrations, and seeds demo data
- `setup.sh` — shell script for local setup

## Environment Variables

Use `.env.example` as the template for required settings.

Required variables:

- `NEXT_PUBLIC_APP_URL`
- `EMAIL_SERVER_HOST`
- `EMAIL_SERVER_PORT`
- `EMAIL_SERVER_USER`
- `EMAIL_SERVER_PASSWORD`
- `EMAIL_FROM`
- `EMAIL_CONTACT_TO`
- `ADMIN_EMAIL`
- `BETTER_AUTH_SECRET`

Optional Cloudflare deployment values (managed via Wrangler):

- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_API_TOKEN`

## Code Structure

The repository follows a clean, domain-oriented layout:

- `src/app/` — App Router pages, layouts, and route handlers
- `src/components/` — reusable UI components by domain
- `src/components/ui/` — design system primitives
- `src/lib/` — auth, database, fetchers, and integrations
- `src/schemas/` — Zod validation schemas
- `src/types/` — shared TypeScript types
- `src/utils/` — helper utilities
- `src/config/` — configurable site defaults and brand settings

## Central Configuration

The main site configuration file is `src/config/site.ts`.
Use this file to customize brand strings, currency, admin contact, and default categories.

All UI text, navigation labels, and content strings are centralized in `src/constants/strings.ts` for easy rebranding without touching component code.

## Buyer Guidance

### What to edit first

1. `src/config/site.ts` — brand name, description, currency, categories
2. `src/constants/strings.ts` — all UI text, navigation labels, hero content, section titles
3. `.env.local` — email sender and auth secret
4. `wrangler.toml` — Cloudflare DB/R2 bindings and deployment settings
5. `src/components/layout/navbar` and `src/components/layout/footer` — brand presentation
6. `src/app/admin/` — admin dashboard pages and product management flows

### Should I change before production?

- Replace the demo admin credentials in `wrangler.toml`
- Set a secure `BETTER_AUTH_SECRET`
- Configure real email server credentials
- Replace example secrets with live values
- Update `R2` bucket names and Cloudflare IDs

## Demo and Admin

The template ships with demo seed data and a demo-ready admin flow.

- Seed data is loaded from `seed.sql`
- Admin login is configured through `ADMIN_EMAIL` and the password hash in `wrangler.toml`
- Customize the admin experience in `src/app/admin/`

## License

This project is licensed under the MIT License.

See [LICENSE](LICENSE) for details.

## Publishing Guide

See `PUBLISHING.md` for marketplace-ready release steps, GitHub publishing guidance, and demo deployment recommendations.

## Community

For contributions, issues, or security reports, use the included `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, and `SECURITY.md` files.

---

By: Shaurya Malhotra

Contact Information: iamshauryamalhotra@gmail.com
