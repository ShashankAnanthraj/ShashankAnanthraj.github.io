# Portfolio Website

A dark, cinematic single-page portfolio built with React, Vite, Tailwind CSS and Framer Motion.

## Features

- Ambient lighting: three drifting glows and a top LED strip that cross-fade to
  each section's colour, plus a pointer spotlight on desktop
- Self-drawing "PORTFOLIO" intro, played once per browser session
- Curved career timeline, draggable 3D project ring, filterable skills and an
  animated Bronze → Silver → Gold pipeline
- Downloadable business card (PNG with photo, summary and QR code)
- Keyboard accessible, and fully still under `prefers-reduced-motion`
- Lighter layouts and fewer effects on phones

## Installation

Follow these steps to set up the project locally:

### Prerequisites

- Node.js `^20.19.0 || >=22.12.0` (required by Vite 7)
- npm

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## Project Structure

```
portfolio/
├── public/                # Served as-is (favicon)
├── src/
│   ├── assets/            # Logos, certification badges, profile photo
│   ├── components/        # Shared pieces: lighting, menu, cards, timeline details, project ring
│   ├── sections/          # One file per page section
│   ├── lib/               # Glow colours, hooks and tab keyboard handling
│   ├── App.jsx            # Page layout and section order
│   ├── businessCard.js    # Draws the downloadable business card (photo, summary, QR)
│   ├── data.js            # All content: edit this to update the site
│   ├── main.jsx           # Entry point and fonts
│   └── index.css          # Tailwind layers, lighting, effects and reduced-motion rules
├── index.html             # HTML template
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration (colours and fonts)
├── postcss.config.js      # PostCSS configuration
└── package.json           # Project dependencies
```

## Updating content

Experience, skills, projects, certifications and contact details live in
[`src/data.js`](src/data.js). Section headings and button labels are in `src/sections/`.

- **Current job:** set `current: true` on one entry in `EXPERIENCES`. The hero badge,
  About facts and business card all read it from there.
- **Highlighted phrases:** `SUMMARY_HIGHLIGHTS` must match text inside `SUMMARY` exactly.
- **Section light:** set `glow` in `SECTIONS`; colours are in `src/lib/glow.js`. Keep
  `strength` low enough for text to stay readable.
- **Portrait:** add a transparent `src/assets/profile-cutout.png` and the hero uses it
  instead of the framed photo.

Write Tailwind and CSS class names in full. Names assembled from variables are
removed from the build.

To add a company or certification logo, drop the image in `src/assets/`, import
it at the top of `data.js`, and assign it to the relevant `logo`/`img` field.
Entries left as `null` render a generated initials tile instead.

## Deployment

Pushing to `master` triggers [`.github/workflows/static.yml`](.github/workflows/static.yml),
which builds the site and publishes `dist/` to GitHub Pages.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Technologies Used

- React 19
- Vite 7
- Tailwind CSS 3
- Framer Motion
- Lucide React Icons
- Anton, Manrope and JetBrains Mono, self-hosted through Fontsource
- qrcode
