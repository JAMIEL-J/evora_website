# evora_website

Next.js project configured for static export and deployment on Cloudflare Pages.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Cloudflare Pages Deployment

- **Framework preset:** Next.js (Static HTML Export)
- **Build command:** `npm run build`
- **Build output directory:** `out`

Note: In Next.js App Router, the home page entry file is `app/page.js` (alongside `app/layout.js`).
