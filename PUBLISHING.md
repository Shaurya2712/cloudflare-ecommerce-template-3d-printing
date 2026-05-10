# Publishing Guide

This document helps you prepare the repository for marketplace, demo, or buyer-ready publication.

## Release checklist

- Confirm `package.json` metadata is complete:
  - `name`
  - `description`
  - `author`
  - `license`
  - `repository`
  - `homepage`
  - `keywords`
- Ensure `README.md` contains clear setup, deployment, and buyer guidance.
- Include `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, and `SECURITY.md`.
- Verify the `LICENSE` file is present and matches the chosen open-source license.
- Create a demo branch or tag for preview releases.
- Confirm the `setup.sh` script is executable.
- Update `wrangler.toml` placeholders before publishing if you want to ship an example config.

## Publish to GitHub

1. Create a clean `main` branch with the polished docs and code.
2. Add clear release notes or a `CHANGELOG.md` if needed.
3. Push the repository to GitHub.
4. Optionally enable GitHub Pages or a public demo repo description.

## Demo deployment

For a demo deployment, use Cloudflare Pages as the primary target.

- Build the app with `npm run pages:build`
- Deploy with `wrangler pages deploy .vercel/output/static`
- Use a separate demo branch for the published example site

## Buyer guidance

Recommend buyers start by editing these files:

- `src/config/site.ts`
- `.env.local`
- `wrangler.toml`
- `src/components/layout/navbar` and `src/components/layout/footer`
- `src/app/admin/`

## Notes for marketplace listing

- Clearly state that this is a Cloudflare-first ecommerce template.
- Mention that Vercel is supported only as a preview/demo option.
- Include instructions for admin credentials and reset demo data.
- Highlight the multi-category search and admin product management features.

---

By: Shaurya Malhotra

Contact Information: iamshauryamalhotra@gmail.com
