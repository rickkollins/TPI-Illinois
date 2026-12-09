# TPI-Illinois — The Parenting Institute Illinois

The public website for **The Parenting Institute Illinois** (TPI), a practice affiliated with Associates in Human Development Counseling (A.H.D.C.). The site helps parents and families learn about parenting support, co-parenting, family therapy, child and adolescent therapy, supervised visitation and recovery services.

- **Live site:** https://tpi-illinois.com (also https://www.tpi-illinois.com)
- **Lovable URL:** https://parentingillinois.lovable.app
- **Office:** 600 Hart Road, Suite 350, Barrington, IL 60010 · (847) 483-0800

---

## Table of contents
1. [Pages](#pages)
2. [Features](#features)
3. [Tech stack](#tech-stack)
4. [Project structure](#project-structure)
5. [Getting started](#getting-started)
6. [Editing content](#editing-content)
7. [Design system](#design-system)
8. [Contact form & email](#contact-form--email)
9. [SEO & metadata](#seo--metadata)
10. [Testing](#testing)
11. [Deployment](#deployment)
12. [Contributing](#contributing)

---

## Pages

| Route | Page | What it contains |
|---|---|---|
| `/` | Home | Hero with parallax, overview of services, office-move announcement, contact band |
| `/about` | About Us | Team bios: David Finn, Tanya Little, Violeta Suarez Hidalgo, Mark Hagler, Karina Rodriguez-Martin, Landon Finn, Raksmei Dara |
| `/services` | Services | Therapy, Resist-Refuse Family Therapy, Parenting Consultation, Co-Parenting, High-Conflict Parenting, Supervised & Therapeutic Visitation, Child & Adolescent Therapy |
| `/child-adolescent-therapy` | Child & Adolescent Therapy | Detail page (linked from Services, not in the menu): signs to notice, approach steps, team, how to begin, Home/School/Relationships tabs, FAQ accordion, call buttons |
| `/contact` | Contact | Contact form that emails the office, phone, Google Maps embed and directions |
| `/office-move` | Office Move | "We Have Moved" announcement with the new Barrington office details and map |
| `/payments` | Payments | Payment methods, card payment portal link, Zelle and Venmo QR codes, fee notes |

## Features
- Calm blue visual theme with pill-shaped navigation
- Gentle entrance animations and parallax imagery
- Sticky header, site-wide relocation announcement bar and shared footer
- Embedded Google Maps with "Open in Maps" directions links
- Working contact form that delivers inquiries to **office@tpi-illinois.com**
- Interactive tabs and FAQ accordion on the Child & Adolescent Therapy page
- Fully responsive (desktop, tablet, phone)
- Per-page titles, descriptions and social sharing tags

## Tech stack
- **Framework:** [TanStack Start](https://tanstack.com/start) v1 (React 19, file-based routing, SSR, server functions)
- **Build tool:** Vite 7
- **Styling:** Tailwind CSS v4 (configured in `src/styles.css`) + shadcn/ui components
- **Language:** TypeScript
- **Validation:** Zod
- **Email:** React Email templates sent through Lovable's managed email service (domain `notify.tpi-illinois.com`)
- **Runtime:** Edge (Cloudflare Workers compatible)
- **Tests:** Vitest + Testing Library

## Project structure
```text
src/
├── assets/                 # Images (hero, family photos, logos, QR codes as asset pointers)
├── components/
│   ├── site-shell.tsx      # Header, pill nav, announcement bar, footer, map helpers
│   └── ui/                 # shadcn/ui components
├── lib/
│   ├── site-content.json   # All original site content (team, services, payments, announcement)
│   ├── page-meta.ts        # Shared <head> metadata helper
│   ├── contact-schema.ts   # Zod schema for the contact form
│   ├── contact-handler.server.ts  # Server-side contact form handler (validation, rate-limit, send)
│   └── email-templates/    # Office inquiry email template + registry
├── routes/                 # One file per page (see table above)
│   └── __root.tsx          # Root layout, fonts, global head
├── styles.css              # Design tokens, theme, animations
└── test/                   # Vitest tests
```

## Getting started
Requirements: Node.js 20+ (or Bun).

```sh
git clone https://github.com/<your-account>/TPI-Illinois.git
cd TPI-Illinois
npm install        # or: bun install
npm run dev        # starts the dev server at http://localhost:8080
```

Other scripts:
```sh
npm run build      # production build
npm run test       # run tests
```

### Environment variables
Email sending uses Lovable's managed email service; credentials are provided automatically when the site runs on Lovable. When self-hosting, the contact form will not send email unless equivalent email credentials are configured. Never commit secrets to the repository.

## Editing content
- **Team bios, services, payment info and the announcement:** edit `src/lib/site-content.json`. Values are HTML snippets, so keep tags like `<p>`, `<em>`, `<a>` balanced.
- **Page layout and extra text:** edit the matching file in `src/routes/`.
- **Navigation, footer, announcement bar:** `src/components/site-shell.tsx`.
- **Office address / phone:** search the project for `600 Hart Road` and `483-0800` to update all occurrences.

## Design system
All colors, shadows and gradients are semantic tokens in `src/styles.css` (light/dark aware). Fonts are DM Sans (body) and Lora (headings), loaded in `src/routes/__root.tsx`. Avoid hard-coded colors in components—use the tokens.

## Contact form & email
1. The form on `/contact` POSTs to the route's server handler.
2. `contact-handler.server.ts` checks the origin, rate-limits by IP, validates with Zod and includes a honeypot field.
3. The `office-inquiry` email template is sent to **office@tpi-illinois.com** from `notify.tpi-illinois.com`.
4. Success is shown only after the email service accepts the message. Inquiries are **not** stored in a database.

The original secure contact form is still linked below the submit button as a backup.

## SEO & metadata
Each route defines its own `head()` with a unique title, description, Open Graph and Twitter tags. `public/robots.txt` and `public/favicon.png` are included.

## Testing
```sh
npm run test
```
Tests cover routing and the office inquiry email template (`src/lib/email-templates/office-inquiry.test.ts`, `src/test/app-routing.test.tsx`).

## Deployment
The site is built and published with [Lovable](https://lovable.dev) and served on the custom domain **tpi-illinois.com**. Changes pushed to this repository sync back into Lovable; publish from the Lovable editor to go live.

Self-hosting is possible (standard Vite/TanStack Start build); see the [Lovable self-hosting guide](https://docs.lovable.dev/tips-tricks/deployment-hosting-ownership).

## Contributing
1. Create a branch, make changes, and run `npm run test`.
2. Open a pull request against the main branch.
3. Keep original wording from the practice's content unless the office approves a change.

---
© The Parenting Institute Illinois · Associates in Human Development Counseling
