# Furniro Marketplace

Furniture store built with Next.js 14, Tailwind CSS and Sanity. Anyone can browse and fill a cart. Login is required only at checkout.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in:
   - `SANITY_API_TOKEN`: an Editor token from [sanity.io/manage](https://www.sanity.io/manage) (API > Tokens). Without it, browsing works but registration, login and orders do not.
   - `AUTH_SECRET`: run `openssl rand -hex 32`. Changing it logs everyone out.
   - `RESEND_API_KEY`, `RESEND_FROM`, `APP_URL`: for password reset emails. To email customers, verify a domain in [Resend](https://resend.com/domains) and use it in `RESEND_FROM`. Set `APP_URL` to the live address in production.
3. `npm run dev`

Set the same variables in Vercel before deploying.

## Where things are

- Products and order statuses are managed at `/studio`.
- Users and orders are Sanity documents whose IDs start with `user.` and `order.`. The dot keeps them private in the public dataset, so do not change it.
- `npm test` checks passwords, sessions, redirects and price calculations.
