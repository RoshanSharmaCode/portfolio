# Roshan Sharma - Developer Portfolio

A responsive, content-first portfolio built with React, TypeScript, Vite and Tailwind CSS. It presents Roshan Sharma as a Backend-Focused Full Stack Developer and links to four verified repositories and their live demos. The Expense Tracker and MERN Auth images are captures from their public demos. The Job Portal and QuickDine use screenshots Roshan supplied in each project's “Live demo capture” slot.

## Run locally

Use Node.js 20 or newer and pnpm 12.18.0. From this directory:

```sh
corepack pnpm install
corepack pnpm dev
```

Vite serves the site on port 3000. To run the static production build and check types:

```sh
corepack pnpm typecheck
corepack pnpm build
corepack pnpm preview
```

The production build pre-renders the portfolio content into `dist/index.html` so page text and metadata are available in the initial response.

## Deploy to Vercel

Import this repository into Vercel. The included `vercel.json` sets the build command to `pnpm build` and the static output directory to `dist`. No environment variables or backend services are required.

## Resume PDF

Roshan's supplied one-page PDF is included unchanged at `public/Roshan_Sharma_Resume.pdf`. The prominent Download Resume actions use a direct same-origin download with the filename `Roshan_Sharma_Resume.pdf`; the uploaded Webdev-storage copy is a fallback if the static file is unavailable.
