# gone-coding.com

Portfolio website for [Gone Coding Ltd.](https://gone-coding.com), a software engineering company.

Built with [Astro](https://astro.build), React, TailwindCSS v4, and shadcn/ui. Deployed to Cloudflare Workers.

## Products

| Product | Description |
|---|---|
| [SSLBoard](https://sslboard.com) | Agentless TLS auditing |
| [QCReady](https://qcready.com) | Post-quantum TLS readiness checks |
| [SSLCalendar](https://sslcalendar.com) | SSL certificate expiration calendar |
| [quickS3](https://quicks3.com) | S3 access for teams |
| [HappySouls](https://happysouls.app) | AI-guided life story interviews |

## Development

```sh
npm install       # install dependencies
npm run dev       # start dev server
npm run build     # production build to ./dist/
npm run preview   # preview production build locally
npm run check     # run astro type checking
```

## Deployment

Static site deployed via Cloudflare Workers. Build with `npm run build`, then deploy with `npx wrangler deploy`. See `wrangler.jsonc` for configuration.

## Project structure

```
src/
├── components/     # React components (ThemeToggle, UI)
├── content/blog/   # Blog posts (Markdown)
├── data/           # products.ts: single source of truth for the product list
├── layouts/        # Astro layouts
├── pages/          # Routes (index, blog/, 404, rss.xml, robots.txt)
├── styles/         # Global CSS (TailwindCSS)
└── content.config.ts
public/             # Static assets (favicon, OG image, blog thumbnails)
```
