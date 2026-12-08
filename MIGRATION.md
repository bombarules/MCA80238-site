# Moving content over from Squarespace

## Fastest path: Squarespace export
In Squarespace: **Settings → Advanced → Import & Export → Export** (WordPress format). That XML holds every page's and news post's full text, dates and image links. Put it in `migration/` and the text can be converted into the Markdown files here in one pass.

## Status (Dec 2026)
- **Done (text drafted from the live site):** Home, Our Story, Parks, Reserve a Park, Pools, Programs, What We Do, Contact Us, Resource Directory, The Cube.
- **Page shells with correct title and URL, text still to copy (`draft: true`):** every other menu page, all facility pages, and the 20 most recent news posts.
- **Not yet copied:** about 24 older news posts (from before Oct 2025), and about 275 individual calendar event pages. These redirect for now (see `public/_redirects`), calendar events to `/mca-calendar` and older news to `/neighborhood-news`.
- **Images and PDFs:** still served from Squarespace's CDN. Download them into `public/` before Squarespace is cancelled.

## Small fixes from the review
- Footer year is now automatic (old site said © 2024).
- Every page has a meta description.
- "Subscribe" now has a working form once `PUBLIC_NEWSLETTER_ACTION` is set.
- `/esource-directory/...` paths are kept on purpose so old links work.
