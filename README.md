# Snuzed Landing Page (React + Vite)

## Before deploying — replace the 3 links
Open `src/App.jsx` and update the `LINKS` object at the top:
- `tally` → your Tally survey URL
- `gumroad5` → the $5 Founding Member Gumroad link
- `gumroad29` → the $29 Lifetime Deal Gumroad link

## Run locally
```bash
npm install
npm run dev
```
Opens at http://localhost:5173

## Build for production
```bash
npm run build
```
Output goes to `dist/`.

## Deploy to Netlify
Option A (drag & drop): run `npm run build`, then drag the `dist` folder onto
the Netlify Sites page.

Option B (recommended, auto-deploys on every change): push this folder to a
GitHub repo, then in Netlify choose "Import from Git" with:
- Build command: `npm run build`
- Publish directory: `dist`

Then add the custom domain: Site settings → Domain management → getsnuzed.com,
and set the DNS records Netlify shows you at your registrar.

## Brand assets
All in `src/assets/`: logo.png (full lockup), emoji1/2/3.png (face marks used
as floating background decorations). The logo also serves as the favicon
(`public/favicon.png`).
