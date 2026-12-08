# A Little World Made Just for You

A personalized, interactive, multi-section birthday surprise website dedicated to your sister.

## Personalizing Content

All personal details—her name, birthday date, introductory message, birthday wishes, gallery captions, timeline milestones, heartfelt letter, appreciation cards, hidden note, and gift reveal—live in a single file:

- `src/config/birthday.ts`

Edit `src/config/birthday.ts` without touching any component code.

## Adding Your Real Photographs

1. Place your gallery photographs inside `public/images/gallery/` (e.g., `memory-01.jpg` through `memory-06.jpg`).
2. Place your featured and timeline photographs inside `public/images/memories/` (e.g., `featured-sister.jpg`, `timeline-01.jpg` through `timeline-04.jpg`).
3. Optional gift keepsake photo: place it at `public/images/decorations/gift-keepsake.jpg` (or update `keepsakeImageSrc` in `src/config/birthday.ts`).
4. Update the captions, dates, and locations in `src/config/birthday.ts`.

If any photograph is not yet placed in `public/images/`, the site renders a clean archival keepsake placeholder frame without broken image icons.

## Adding Custom Music

1. Place an appropriately licensed `.mp3` file at `public/audio/birthday-music.mp3`.
2. Update `music.trackTitle` and `music.artistOrNote` in `src/config/birthday.ts`.
3. Music starts only after the visitor clicks **Enter Your Surprise** or uses the top-right **Play Music** control. If no MP3 file is present yet, a gentle built-in Web Audio celesta melody plays automatically.

## Local Development & Build

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com/).
3. Vercel automatically detects Vite:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. `index.html` includes `<meta name="robots" content="noindex, nofollow, noarchive" />` to discourage search-engine indexing. If you require strict access protection, add password protection via Vercel Authentication or a server-side gate before sharing.
