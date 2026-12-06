# Kishan Gupta — Developer Portfolio

A responsive, dark, creative developer portfolio built with React, Vite, Framer Motion, Lucide React and custom CSS.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Personalize before publishing

Edit `src/data.js`:
- `leetcode`: replace the generic LeetCode destination with your actual public profile URL.
- `codolio`: verify the Codolio URL for the `Kishan01` profile.
- `linkedin`: add your LinkedIn URL.
- `email`: replace with the email address you want displayed publicly.
- Add exact GitHub repository and live-demo URLs for projects where currently blank.
- Review project descriptions and stack lists for accuracy.

### Resume

Place your latest PDF resume at `public/resume.pdf`. The navigation and contact section already link to `/resume.pdf`. If you use another filename, update `profile.resume` in `src/data.js`.

### Optional additions

Add project screenshots in `public/` and replace the abstract project artwork in `src/App.jsx` with image elements if you want screenshot-based cards.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

No environment variables are required for the current static portfolio.

## Notes

- LeetCode currently points to the generic LeetCode homepage because the exact username URL was not available.
- The resume PDF is not included; add your own file as described above.
- The contact button opens the visitor's email client. It is not a server-backed contact form.


## Added features

- Light/dark theme switch in the header (preference persists in local storage).
- GitHub public profile metrics, latest repositories and contribution graph.
- Codolio live solved-problem count through a Vercel serverless proxy.
- Codolio activity heatmap with submission totals and streaks.
- Individual project case-study routes at `/projects/<slug>`.
- Project screenshot slots under `public/projects/`.
- Custom pointer cursor on desktop and animated section/page entrances.
- Coding activity dashboard.

### Enable live profile statistics

GitHub statistics use GitHub's public REST API and may be rate-limited for unauthenticated requests. The contribution chart is loaded from a public third-party image service. Codolio solved totals and daily activity are fetched through the Vercel serverless function in `api/codolio.js`.

While signed in to Codolio, open your browser's developer tools, select **Network**, reload your profile, and inspect the `/user` request for its `Authorization` request header. Add that header value in Vercel under **Project Settings → Environment Variables** as `CODOLIO_TOKEN`. Keep it in Vercel's server-side environment settings; do not add it to `src/` or expose it as a `VITE_` variable. Redeploy after saving the variable. If Codolio expires the session token, update the environment variable with a fresh value and redeploy. For local development, place `CODOLIO_TOKEN=...` in `.env.local` (git-ignored); Vite now routes `/api/codolio` to the same proxy. The proxy caches the result for 15 minutes, and Codolio controls when its own source data refreshes.

### Add project screenshots

Create `public/projects/` and add files matching the screenshot paths listed on each project in `src/data.js`, for example `saral-ai-1.png`. The case study pages automatically show those images. If an image is missing, a placeholder appears.

### Theme and motion

The theme button in the header switches between dark and light mode and remembers the selection in the browser. Motion respects the operating system's reduced-motion preference.
