# ArSak TechLabs

Portfolio website for a web design and development agency, with a live 3D hero, two featured projects, pricing and an enquiry form.

## Run it

```bash
npm install
npm run dev
```

Production: `npm run build`, then `npm start`. It deploys to any Next.js host, such as Vercel.

## Make it yours

| What | Where |
| --- | --- |
| Name, email, WhatsApp, social links | `src/config/site.ts` |
| Featured projects: text, links, colours | `src/data/portfolio.ts` |
| Design concepts in the 3D intro | `src/data/projects.ts` |
| Services, packages and prices, process | `src/data/content.ts` |
| Colours, type, buttons | `src/app/globals.css` (`@theme` block) |
| Logo | `src/components/ui/Mark.tsx` and `src/app/icon.svg` |
| Demo storefronts | `src/demos/` |

The WhatsApp number and social links are placeholders. `public/og.jpg` is the link-preview image.

## Receive enquiries

Copy `.env.example` to `.env.local` and set **one** of these:

- `RESEND_API_KEY`, `CONTACT_FROM` and `CONTACT_TO` to get enquiries by email through [Resend](https://resend.com)
- `CONTACT_WEBHOOK_URL` to post them to Zapier, Make or a CRM

Until one is set, the form keeps the visitor's message and offers WhatsApp, email or copy instead. It never claims a message was sent when it wasn't.

## How it is built

Next.js (App Router), React, TypeScript, Tailwind CSS, React Three Fiber, GSAP ScrollTrigger, Motion, Lenis and Zod.

- `src/components/three/`: `Stage.tsx` owns the scroll story and loading, `Scene.tsx` the 3D world
- `src/lib/nav.tsx`: smooth scrolling, page transitions and links
- `src/app/api/contact/route.ts`: validation, honeypot, rate limit and delivery
- `public/models/stage.glb`: the models, about 870 KB before gzip
- `preview/`: builds the same site as static files with `npm run preview:build`

The 3D loads after the text, stops when off screen, and runs a lighter scene on phones. Visitors who prefer reduced motion, or have no WebGL, get a still image.

Product models and images were made for this project. Brands, products and prices in the 3D intro and its demo stores are fictional. Screenshots of the two featured projects come from those websites.
