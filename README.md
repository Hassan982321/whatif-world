# WhatIf World

A premium, responsive thought-experiment website exploring questions about science, space, humanity, history, and the future.

## Tech stack

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- Lucide icons
- Static export, suitable for Cloudflare Pages

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

The static website is generated in the `out` directory.

## Deploy to Cloudflare Pages

1. Open Cloudflare Dashboard → Workers & Pages → Create application → Pages.
2. Connect the GitHub repository `Hassan982321/whatif-world`.
3. Set the production branch to `main`.
4. Set the build command to `npm run build`.
5. Set the build output directory to `out`.
6. Deploy.

No environment variables are required.

## Add content

Add a new question object to `lib/questions.ts`. Every question is automatically included in the homepage explorer and statically generated as its own article page.
