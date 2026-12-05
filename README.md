# Munira Resin Art — Website

A fast, animated, mobile-first online studio for handmade resin art.
Built with **Next.js (React) + TypeScript + Tailwind CSS + PostgreSQL (Drizzle ORM)**.

**Studio:** Munira Resin Art · **Contact:** Configure your public business contact details in `.env` before deployment.

---

## License and legal notices

**Copyright (C) 2026 Munira Resin Art.** This project was modified for this release on **2026-12-03** and is licensed under the **GNU Affero General Public License v3.0 only (AGPL-3.0-only)**. See [`LICENSE`](./LICENSE) for the complete license text and [`COPYRIGHT`](./COPYRIGHT) for the project notice.

The storefront and admin interface display the software copyright, warranty disclaimer, license link and (once configured) a source-code link. Before deploying a public instance, set `NEXT_PUBLIC_SOURCE_CODE_URL` in the production environment to the public GitHub repository or source archive for the **exact version being deployed**. For example:

```env
NEXT_PUBLIC_SOURCE_CODE_URL=https://github.com/YOUR-GITHUB-USERNAME/munira-resin-art
```

Replace the example URL with your real public repository URL. Do not deploy a modified public version until its corresponding source is available to users at no charge, as required by AGPL-3.0 Section 13. Update the URL whenever you deploy a different source version.

The AGPL license applies to this project's covered source code. Third-party packages, fonts and any separately licensed assets remain subject to their own license terms; review those notices before redistribution. The software license does not itself grant rights to use any party's trademarks or brand identity.

---

## What you get

**Customer site**
- Animated home page (hero, "pick your mood" product finder, featured pieces, process, FAQ)
- Collection page with search, category/mood filters, sorting and favourites ♥ (saved on the visitor's device)
- Product pages with gallery, stock labels, quantity picker, **WhatsApp enquiry** button
- Bag + checkout (an *order request* — no payment is taken online)
- Order thank-you page, **order tracking** (`/track`), custom-order form, contact form
- Terms & Conditions, Privacy Policy, Shipping & Returns, Care Guide
- Floating WhatsApp button and product enquiry links appear after the business WhatsApp number is configured; SEO (sitemap, robots, product structured data)

**Admin panel** (`/admin`, never linked anywhere on the public site, hidden from search engines)
- Overview dashboard, orders, products (add/edit/hide/delete + photo upload), enquiries, setup status
- **Confirm order** button → sends the confirmation **email** to the customer instantly, and the **WhatsApp** message (automatic with the Meta API, or one tap with the free fallback)

---

## 1. Run it on your computer (step by step)

### You need
1. **Node.js 20.9 or newer** — https://nodejs.org (choose LTS)
2. **PostgreSQL 14+** — https://www.postgresql.org/download/ (or use Podman/Docker below; PostgreSQL does not need to be installed directly on your computer)

### Podman on Pop!_OS / Ubuntu

Create the database container once. If you already created `resin-db` while following the setup guide, do not create it again; just run `podman start resin-db`.

```bash
podman run -d --name resin-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=app_db \
  -p 127.0.0.1:5432:5432 \
  -v resin-pgdata:/var/lib/postgresql/data \
  docker.io/library/postgres:16

# Check that PostgreSQL is ready
podman exec resin-db pg_isready -U postgres -d app_db

# Later, stop/start the database without deleting its data
podman stop resin-db
podman start resin-db
```

Do not run `podman rm -v resin-db` unless you intentionally want to delete the database container and its data volume.

The following credentials are for local development only. Do not reuse this default password in production. Use this local connection string in your private `.env` file:
`DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db`

### Steps
```bash
# 1. open a terminal in the project folder, then install packages
npm install

# 2. Create your settings file on the first run only
cp .env.example .env
#    If updating an existing project, copy your existing .env into this folder instead.
#    Do not overwrite an existing .env containing your admin credentials.

# 3. start the website
npm run dev
```
Open **http://localhost:3000** for the shop and **http://localhost:3000/admin** for the admin.

The database tables and 8 sample products are created automatically the first time the site starts. Existing sample-image paths from the original project are upgraded to the bundled illustrative SVG previews automatically; uploaded product photographs are left untouched. Edit or delete the samples from the admin panel. (Optional: `npx drizzle-kit push` also applies the schema.)

When updating from your earlier project folder, copy that folder's `.env` into this updated folder. Your Podman container and `resin-pgdata` volume are separate from the project files; keep them to preserve your database.

> `DATABASE_URL` in `.env` must match your Postgres, e.g.
> `postgresql://postgres:postgres@127.0.0.1:5432/app_db`

### Production build
```bash
npm run build
npm run start
```

---

## 2. Set up the admin login

In your private `.env` file (not in Git):
```
ADMIN_EMAIL=your-admin-email@example.com
ADMIN_PASSWORD=choose-a-long-unique-password
ADMIN_SECRET=paste-a-long-random-string-here
```
- Use a strong password (14+ characters). Avoid the `#` character unless you wrap the value in quotes.
- Make a random secret: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- **Restart the server** after changing `.env`.
- Visit `/admin` and sign in. Sessions last 8 hours; login is rate-limited (6 tries / 15 min).
- There is no link to `/admin` on the public site. Keep the address private; the page is also marked `noindex` and blocked in `robots.txt`.
- **Replace the example admin email and choose a unique, strong password before going live. Never use the example values as live credentials.**

---

## 3. Set up order e-mails (free — Gmail)

The site sends emails through Gmail's SMTP using an **App Password** (free, up to ~500 emails/day).

1. Sign in to the Gmail account you want to use for business notifications → https://myaccount.google.com/security
2. Turn on **2-Step Verification** (required).
3. Open https://myaccount.google.com/apppasswords → name it "Resin website" → **Create**.
4. Copy the 16-character password and put it in your private `.env` file (never commit this file):
   ```
   GMAIL_USER=your-business-email@gmail.com
   GMAIL_APP_PASSWORD=abcd efgh ijkl mnop
   ```
5. Restart. In Admin → **Setup** you should see Email ✓.

What gets emailed:
- **Customer** — a branded "Your order is confirmed" email when you click *Confirm order* in Admin.
- **You** — an alert for each new order and enquiry.

Tip: check Spam the first time. For many customers later, move to a free sender such as Brevo or Resend and a custom domain.

---

## 4. Set up WhatsApp (free)

### Level 1 — Enquiry buttons + one-tap confirmation (free, no approval)
Add the following to your private `.env` file to show WhatsApp buttons on the public website:
```
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
```
Until this number is set, the website shows email/contact alternatives instead of broken WhatsApp links. Customer order forms still collect the customer's WhatsApp number so you can contact them from the Admin panel.
Use digits only, **with country code, no + or spaces** (e.g. India 91…, Pakistan 92…, UK 44…, US 1…). Use the WhatsApp (or WhatsApp Business) number customers should contact for the studio.

This powers every "Enquire on WhatsApp" button and the floating chat button. When you click **Confirm order** in Admin, the email is sent automatically and a green **Open WhatsApp to send** button appears with the customer's message pre-written. One tap sends it from your own WhatsApp.

### Level 2 — Fully automatic WhatsApp messages (Meta WhatsApp Cloud API)
Use this if you want the message sent with no tap at all. Be aware, honestly: Meta's rules apply.
- Messaging a customer who has not messaged you in the last 24 hours requires a **pre-approved message template**.
- Meta charges per template message in many countries (utility templates are free inside a 24-hour customer-service window). Check current pricing: https://developers.facebook.com/docs/whatsapp/pricing
- The free test phone number can only message up to 5 numbers you add manually.

Steps:
1. Create a free Meta developer account: https://developers.facebook.com → **Create App** → type **Business** → add the **WhatsApp** product.
2. In **WhatsApp → API Setup** you get a test number, a **Phone number ID** and a temporary token. For real use, add your own number and create a **System User permanent token** in Meta Business Settings (permissions: `whatsapp_business_messaging`).
3. In **WhatsApp → Message Templates**, create a **Utility** template named `order_confirmation` with this body (3 variables):
   > Hi {{1}}! Your order {{2}} with Munira Resin Art is confirmed. Items total: {{3}}. Munira will share shipping and payment details here shortly. Thank you! 💙
4. Put the values in your private `.env` file:
   ```
   WHATSAPP_TOKEN=EAAG...
   WHATSAPP_PHONE_NUMBER_ID=1234567890
   WHATSAPP_TEMPLATE_NAME=order_confirmation
   WHATSAPP_TEMPLATE_LANG=en
   ```
5. Restart. Admin → **Setup** shows WhatsApp automatic messages ✓. If the API ever fails, the admin panel still shows the one-tap fallback button.

Customers enter their WhatsApp number at checkout (with country code, e.g. `+91 98765 43210`).

---

## 5. Make the site yours

The bundled product illustrations are temporary visual previews, not photographs of Munira's actual finished pieces. Before publishing the shop, replace them with real product photographs in Admin → Products → Edit → Photos. Uploading a real photo makes it the cover image for that product.

**No payment gateway is required for this version.** Customers submit an order request; Munira confirms availability and shares shipping and payment instructions directly by WhatsApp or email. The site does not collect card, UPI or other online payments.

| What | Where |
|---|---|
| Products, prices, photos, stock | Admin → **Products** |
| Currency symbol / code | `.env` → `NEXT_PUBLIC_CURRENCY_SYMBOL`, `NEXT_PUBLIC_CURRENCY_CODE` (`$`/`USD`, `₹`/`INR`, `£`/`GBP`…) |
| Business address & country (shown in footer & legal pages) | `.env` → `NEXT_PUBLIC_BUSINESS_ADDRESS`, `NEXT_PUBLIC_BUSINESS_COUNTRY` |
| Instagram link | `.env` → `NEXT_PUBLIC_INSTAGRAM_URL` |
| Public website address (for SEO) | `.env` → `NEXT_PUBLIC_SITE_URL=https://your-domain.com` |
| Public source-code repository (set before public deployment) | `.env` → `NEXT_PUBLIC_SOURCE_CODE_URL=https://github.com/YOUR-USERNAME/munira-resin-art` |
| Categories & moods | `src/lib/config.ts` |
| Colours & animations | `src/app/globals.css` |
| Logo | `src/components/Logo.tsx` and `src/app/icon.svg` |
| About page wording | `src/app/(site)/about/page.tsx` — add your real story |
| Product photos used on home | `public/products/` (replace the sample images with your own photos of your real work) |

> The sample photos in `public/products/` are illustrations. **Replace them with photos of your real products** — selling a product that looks different from its photo would break consumer law in most countries.

NEXT_PUBLIC_* values are baked in at build time — run `npm run build` again after changing them.

---

## 6. Legal pages — please read

The Terms & Conditions, Privacy Policy and Shipping & Returns pages were written to align with common international requirements (GDPR/UK GDPR, CCPA/CPRA, India DPDP Act, consumer-rights rules for distance selling) and with how *this website actually works* (no online payments, no tracking cookies, data processed via Gmail/WhatsApp/hosting).

They are a **good-faith template, not legal advice**. Before you go live:
1. Add your real business address and country in `.env`.
2. Review the return window (7 days), processing times and payment wording — change anything you won't honour.
3. If you start using analytics, ads, newsletters or online payments, update the Privacy Policy (and add a cookie banner where required).
4. Ask a local lawyer or accountant to confirm the pages meet your country's rules (tax registration, invoices, consumer law).

---

## 7. Put it online for free

A simple free route:
1. **Database:** create a free Postgres at https://neon.tech or https://supabase.com and copy the connection string.
2. **Hosting:** push this folder to GitHub and import it at https://vercel.com (free "Hobby" plan, for non-commercial use — a shop that earns money should use a paid plan or another host such as Render/Railway).
3. In the host's dashboard add **all** the variables from `.env` (use the Neon/Supabase `DATABASE_URL`). Set `NEXT_PUBLIC_SITE_URL` to your live URL.
4. Deploy. Tables and sample products are created on the first visit.
5. Buy a domain (optional) and connect it in the host's settings. HTTPS is automatic.

Uploaded product photos are stored in the database (resized to WebP automatically), so they survive redeploys.

---

## 8. Daily workflow for Munira

1. A customer sends an order request → you get an **email alert** and it appears in Admin → **Orders** as *pending*.
2. Check availability, then click **Confirm order & notify customer**. The customer gets an email and a WhatsApp message.
3. Chat on WhatsApp to agree shipping cost and payment (bank transfer, UPI, PayPal link, etc. — whatever suits you).
4. Update the status as you go (*being made → shipped → delivered*). Customers can track at `/track` with their order number and email.

## Security notes
- Never commit `.env`, `.env.local`, production environment files, database credentials, email app passwords, WhatsApp tokens, or admin secrets. These belong only in your local environment or your hosting provider’s secret settings.
- This repository is safe to publish only after you have checked that no personal contact details, customer data, private keys, or real credentials have been added to source files or example files.
- Never commit `.env` (it is in `.gitignore`).
- Admin routes check a signed, HTTP-only session cookie on the server; public forms use rate limiting, validation and a honeypot against bots.
- Prices are always re-read from the database on the server when an order is placed, so they cannot be tampered with in the browser.

## Useful commands
```bash
npm run dev        # development server
npm run build      # production build
npm run start      # run the production build
npx drizzle-kit push   # (optional) apply schema changes
```

---

## 1. Run with Podman Compose

This project uses a multi-stage container build and a prebuilt
image published on Docker Hub.

### Technology

- Podman
- Podman Compose
- Next.js 16
- Node.js 26
- PostgreSQL 16
- Redis 7
- Alpine Linux

### Pull the application image

```bash
podman pull docker.io/arman9276/munira-resin-art:0.1.0
```

### Configure environment variables

Create your local environment file:

```bash
cp .env.example .env
```

Edit `.env` and configure your database credentials,
admin account, email and WhatsApp settings.

For Podman Compose, the database hostname must be `db`,
not `localhost`.

Example:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@db:5432/app_db
REDIS_URL=redis://cache:6379
```

Keep the actual `.env` file private. Never commit it to Git.

### Validate the Compose configuration

```bash
podman compose config
```

### Start all services

```bash
podman compose pull
podman compose up -d
```

### Check running containers

```bash
podman compose ps
```

### View application logs

```bash
podman compose logs -f web
```

### Open the application

- Website: http://localhost:3000
- Admin dashboard: http://localhost:3000/admin

### Test application health

```bash
curl -i http://localhost:3000/api/health
```

### Stop services

```bash
podman compose down
```

The PostgreSQL data is stored in the named
`postgres_data` volume. Avoid `podman compose down -v`
unless you intentionally want to delete database data.

---

## 2. Container Image Optimization (Day 35)

Three image builds were compared:

| Build | Image Size |
|---|---:|
| Single-stage | 914.55 MiB |
| Multi-stage | 282.84 MiB |
| Optimized Alpine | 213.77 MiB |

The optimized image achieved approximately 76.63%
size reduction compared with the original single-stage image.

Best practices implemented:

- Multi-stage container builds
- Next.js standalone output
- Minimal Alpine runtime
- Non-root application user
- Specific base image tags
- Reduced runtime dependencies

### Docker Hub

Repository:

https://hub.docker.com/r/arman9276/munira-resin-art

Current development image:

```bash
podman pull docker.io/arman9276/munira-resin-art:0.1.0
```

The project is currently under development and is
not a production release.
