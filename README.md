# Creator Design Studio

A premium single-page salon website for Creator Design Studio in Warsaw.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Build for deployment

```bash
npm run build
npm run preview
```

The production files are created in `dist/`. This project works with static hosting providers such as Netlify, Vercel, GitHub Pages, and Cloudflare Pages. Use `npm run build` as the build command and `dist` as the output directory.

## Before going live

- Replace the empty recipient in the appointment email link inside `src/App.jsx` with the salon's preferred email address.
- Replace the placeholder social links only if real profiles are available.
- Update the Open Graph image URL if the site is hosted under a subpath.

## Project structure

```text
src/
  App.jsx       # Page content and interactions
  index.css     # Visual theme and responsive styles
  main.jsx      # React entry point
public/
  images/       # Supplied salon and hairstyle photography
  favicon.svg
  robots.txt
```
