# Kamil Shehzad | Portfolio

A Nova Astro-inspired portfolio for a full-stack developer. Built with Next.js App Router, TypeScript, Tailwind CSS, Motion for React and MDX. Includes work history, a downloadable résumé, and three case studies with original illustrations rather than client screenshots.

## Run locally

Use Node.js 22 or newer and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. No credentials are needed for the portfolio, résumé, Gmail link, copy-email button, or click-to-call link.

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

After a production build, `npm start` starts it locally.

## Deploy on Vercel

Import this repository with the **Next.js** preset, the repository root, and the default build settings. Deploy the `main` branch. For a public production site you want search engines to index, set `NEXT_PUBLIC_SITE_URL` to the final origin and `SITE_INDEXABLE=true`. Leave indexing off for previews; this does not make a deployment private.

The contact form is optional and hidden until configured. To enable it, add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (a verified Resend sender), and `CONTACT_TO_EMAIL` as server-side environment variables. Never commit those values. Redeploy and verify that a test message arrives before relying on the form.

## Edit content

- Profile, skills, experience, and contact details: `content/portfolio.ts`
- Project cards and case studies: `content/projects.ts` and `content/projects/`
- Styles and imagery: `app/globals.css` and `public/`

Design reference: [Nova Astro by WebScale / ThemeWagon](https://preview.themewagon.com/nova-astro/). The implementation and portfolio illustrations are original.
