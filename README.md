# Kamil. / Portfolio
A dark bento portfolio for a full stack developer. Next.js App Router, TypeScript, Tailwind CSS, Motion for React, a local shadcn-style/Radix button, Lucide React, MDX, Zod, and Resend. The three concept studies are explicitly illustrative and do not represent shipped work.

## Run locally
Use Node 22 or newer and npm. Unzip the source, then run:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. No credentials are required to run or build. Use `npm run test`, `npm run lint`, `npm run typecheck`, and `npm run build`. Use `npm start` after building to run the production output locally.

## Change the content
- `content/portfolio.ts`: name, role, intro, bio, GitHub, optional LinkedIn/contact email, other links, draft skill groups, experience, availability, résumé and metadata. No résumé or public email is displayed by default. Add an approved résumé PDF in `public/` and set `resume` to its root-relative path.
- `content/projects.ts`: edit or add a project, its slug, alt text, image path, sample flag and optional role/demo/repository fields. Add an MDX file to `content/projects/` and import it in the metadata file. Add screenshots to `public/` and replace the illustration path and alt text. Label concept images and set `sample: false` only for real work.
- `app/globals.css`: layout, tokens, and breakpoints. Local artwork is in `public/`. Replace `public/share.png` if you rebrand.
- The site currently shows Kamil’s GitHub and confirmed React, Vue and Laravel skills. The data and development tools groups are explicitly draft; the about text is initial copy. Confirm these and replace the three samples with approved case studies before publishing.

## Enable the contact form
1. Copy `.env.example` to `.env.local`.
2. In Resend, add a sending domain, add the DNS records Resend gives you, and confirm the domain is verified. Create an API key with sending permissions for the intended domain where possible.
3. Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (an address on the verified domain), and `CONTACT_TO_EMAIL` (the fixed destination). The visitor address is Reply-To only. Never commit or prefix these secrets with `NEXT_PUBLIC_`.
4. Restart or redeploy. The tests mock provider responses. After configuring your own domain and inbox, send one synthetic test and verify both provider acceptance and arrival in that inbox.

The endpoint limits request size and field lengths and uses a honeypot. This does not replace edge rate limits for a heavily targeted public deployment. Monitor provider usage and add an edge rate limit if needed.

## Vercel
Import an approved repository as a Next.js project. Use npm, Node 22+, and the default build settings. Add the named variables in **Project Settings → Environment Variables**, using test credentials for Preview if needed. Set `NEXT_PUBLIC_SITE_URL` to a valid canonical origin before enabling indexing. Leave `SITE_INDEXABLE=false` for previews; only set `true` for an intended public production release. For a genuinely private hosted preview, enable Vercel Deployment Protection before sharing. Robots directives are not access control. A Vercel Preview environment remains noindex regardless of that flag.

This source is prepared for a local or protected preview. Nothing is published or pushed by these instructions.
