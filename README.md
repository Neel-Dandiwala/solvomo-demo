# Solvomo — Demo

A static marketing/demo build of the Solvomo operator app, reusing the **real**
`app2` components and design system (colors, surfaces, sidebar/topbar, data
tables, analytics + insight widgets, integration cards). No login and no API —
workspace/brand context is seeded locally and all page data is mocked.

## Stack

- [Nuxt 3](https://nuxt.com) (static generation)
- `@nuxtjs/tailwindcss` (Tailwind v3) + `@fontsource/inter` + `lucide-vue-next`
- The exact `app2` design tokens in `assets/css/main.css`

## Develop

```bash
npm install
npm run dev      # http://localhost:3000  → redirects to /app
```

All pages live under `/app/*` (mirroring `app2`):
`/app`, `/app/dashboards`, `/app/insights`, `/app/simulation`,
`/app/simulation/:id/results`, `/app/connections`, `/app/spend`,
`/app/evolve`, `/app/settings`, `/app/assets/*`.

## Build (static)

```bash
npm run generate          # outputs .output/public
npx serve .output/public  # preview locally
```

## Deploy on Render

This repo ships a [`render.yaml`](./render.yaml) Blueprint. On
[Render](https://render.com):

1. New → **Blueprint**, point it at this repository.
2. Render reads `render.yaml` and provisions a **Static Site**:
   - Build command: `npm install && npm run generate`
   - Publish directory: `.output/public`

Or configure a Static Site manually with the same build command and publish
directory.

## Assets

Integration logos (`public/images/integrations/`) and sample creatives
(`public/playground/`) are sourced from the Solvomo API's public assets.
