# Central Park MCA website (mca80238.com)

A rebuild of mca80238.com with a new, resident-friendly theme. **The menu, page hierarchy and every URL are the same as the current Squarespace site**, so staff and residents find things where they always have.

Built with [Astro](https://astro.build): plain HTML output, fast on phones, no platform fees.

## Run it
```
npm install
npm run dev          # http://localhost:4321
npm run build        # builds to dist/ and the site search index
npm run check-urls   # confirms every old URL still works
```

## Where things live
| To change… | Edit |
|---|---|
| Menu, phone, address, sponsors | `src/config/site.ts` |
| Homepage banner and quick-action buttons | `src/config/home.ts` |
| Colors, fonts, spacing (the theme) | `src/styles/global.css` (variables at the top) |
| A page's text | `src/content/pages/<url>.md` (the file path is the URL) |
| Parks, pools, venues | `src/content/facilities/<slug>.md` |
| Neighborhood News | `src/content/news/<slug>.md` |

Pages marked `draft: true` still need their text copied from the current site. See `MIGRATION.md`.

## Integrations (switch on with environment variables)
Copy `.env.example` to `.env`, or set the same names in Netlify/Vercel. Anything left blank falls back to a phone/contact link, so nothing looks broken.

| Variable | What it turns on | Where it shows |
|---|---|---|
| `PUBLIC_TRIPLESEAT_EMBED_SRC` / `PUBLIC_TRIPLESEAT_FORM_URL` | Tripleseat lead form | The Cube, Reserve a Park, reservation form page |
| `PUBLIC_BOOKINGS_URL` | Microsoft Bookings walkthrough button | The Cube |
| `PUBLIC_CALENDAR_EMBED_URL` | Embedded community calendar | Home, /mca-calendar |
| `PUBLIC_NEWSLETTER_ACTION` | Footer email signup | Every page |
| `PUBLIC_POOL_STATUS_EMBED_URL` | Live pool status | /pool-status |
| `PUBLIC_PLAUSIBLE_DOMAIN` / `PUBLIC_GA4_ID` | Analytics | Every page |

ActiveNet (registrations) and Enumerate (assessments) stay linked exactly as today.

## Deploy
Netlify: connect this repo; `netlify.toml` is ready. Vercel: import the repo; `vercel.json` is ready. Point www.mca80238.com at it only when the content is fully copied over.

## The Cube booking pages
`public/the-cube-booking/` holds The Cube's own booking app: `index.html` (public: open dates, price estimate, request form) and `manager.html` (staff sign-in, noindex). They run in preview mode, saving nothing, until the Supabase Project URL and publishable key are pasted into `public/the-cube-booking/config.js`. Both values are designed to be public; data is protected by the database rules. The Cube page links to it with "Check open dates & book online".
