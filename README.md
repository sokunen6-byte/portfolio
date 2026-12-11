# Sokun En — Interactive 3D Developer Portfolio

A modern personal portfolio built with **React 19**, **Vite 8**, **Three.js / React Three Fiber + Rapier 3D Physics**, **GSAP**, and **Supabase**—styled with custom midnight-navy glassmorphism CSS (no Tailwind).

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **UI & Routing** | React `19.3.1`, React Router `7.18.7`, Lucide React `1.89.0` |
| **Build Tool** | Vite `8.4.2`, `@vitejs/plugin-react` `6.3.1` |
| **3D & Physics** | Three.js `0.187.0`, `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier`, `meshline` |
| **Motion** | GSAP `3.15.1` (`ScrollTrigger`), CSS View Transitions, custom Web Audio UI ticks |
| **Backend** | Supabase (`@supabase/supabase-js` `2.120.0`) — Postgres + Row-Level Security + Storage |
| **Styling** | Custom CSS (`src/styles/global.css`) with native `<dialog>` top-layer animations |

---

## Project Structure

```text
portfolio/
├── index.html                        # Vite HTML shell & Google Fonts
├── package.json                      # Dependencies and npm scripts
├── vite.config.js                    # Vite + React plugin configuration
├── vercel.json                       # SPA rewrite rule for /project/:slug
├── .env.example                      # Template for Supabase environment variables
├── .env                              # Local Supabase credentials (gitignored)
├── supabase/
│   └── schema.sql                    # Postgres tables, constraints, RLS policies & Storage bucket
├── public/
│   └── images/
│       ├── ID2.png                   # High-res photo rendered on the 3D lanyard badge
│       ├── about-portrait.png        # Transparent portrait cutout for About Me
│       ├── spiderman-mask.png        # Aligned transparent Spider-Man overlay cutout
│       ├── Web.png / Net.png / Soon.jpg  # Project preview cards
│       └── telegram-qr.svg           # Telegram QR code shown in the modal
└── src/
    ├── main.jsx                      # Mounts React + BrowserRouter + global.css
    ├── App.jsx                       # Global shell: Preloader, Starfield, Navbar, Routes, Footer, QR Dialog
    ├── data/
    │   └── portfolioData.js          # Single source of truth for profile, projects, certs, stack & links
    ├── lib/
    │   ├── supabase.js               # Supabase client + automatic localStorage / mailto fallback
    │   └── sound.js                  # Lightweight Web Audio API UI click synthesizer (muted by default)
    ├── pages/
    │   ├── HomePage.jsx              # Main landing page assembling Hero, About, Portfolio & Contact
    │   └── ProjectDetailPage.jsx     # Dynamic /project/:slug view with highlights & tech badges
    ├── components/
    │   ├── Preloader.jsx             # Animated 0–100% splash loader before hero entrance
    │   ├── StarfieldCanvas.jsx       # Full-screen HTML5 Canvas twinkling stars & shooting streaks
    │   ├── Navbar.jsx                # Floating glass pill navigation + active section scroll-spy + sound toggle
    │   ├── HeroSection.jsx           # Intro copy, typing role loop, CTAs, social icons & 3D Lanyard
    │   ├── Lanyard.jsx               # Interactive Rapier physics 3D hanging ID card + CSS fallback
    │   ├── AboutSection.jsx          # 3-column bio, Spider-Man hover/click portrait reveal & Spotify embed
    │   ├── ScrambleHeading.jsx       # Scroll-triggered character-scramble heading reveal
    │   ├── PortfolioSection.jsx      # 4-tab showcase (Projects, Certificates, Achievements, Tech Stack)
    │   ├── ContactSection.jsx        # Direct contact form, Find Me links & live Guestbook with avatar upload
    │   ├── Footer.jsx                # Terminal-style footer (> Sokun.dev) & Back-to-Top button
    │   └── TelegramQrDialog.jsx      # Accessible native <dialog closedby="any"> QR modal
    └── styles/
        └── global.css                # Complete design tokens, animations, masks & responsive breakpoints
```

---

## How the Project Works

### 1. Application Entry & Routing (`src/main.jsx`, `src/App.jsx`)
- `main.jsx` mounts `<App />` inside `BrowserRouter`.
- `App.jsx` renders persistent global layers (`Preloader`, `StarfieldCanvas`, ambient glow, floating `Navbar`, `Footer`, and `TelegramQrDialog`) around two client-side routes:
  - `/` → `HomePage` (Hero, About, Portfolio, Contact).
  - `/project/:slug` → `ProjectDetailPage` (reads matching project from `PROJECTS` in `src/data/portfolioData.js`).
- **UI Sound (`src/lib/sound.js`)**: Muted by default and persisted in `localStorage`. Toggling the speaker button in the navbar plays soft procedural Web Audio synth ticks on interactions without external audio files.

### 2. Hero & 3D Physics ID Lanyard (`HeroSection.jsx`, `Lanyard.jsx`)
- **Typing & Motion**: `HeroSection` cycles through `PROFILE.typingTitles` and runs GSAP staggered entrance animations once `Preloader` finishes.
- **3D Physics Rig (`Lanyard.jsx`)**:
  - Uses `@react-three/rapier` with a fixed top anchor (`fixed`), three dynamic rope segments (`j1`, `j2`, `j3`) linked by `useRopeJoint`, and a hanging rigid-body ID card linked by `useSphericalJoint`.
  - The visible strap is a smooth 32-point `CatmullRomCurve3` rendered with `meshline` and a repeating canvas strap texture (`SOKUN EN ✦ PORTFOLIO ✦`).
  - Front and back badge faces are painted onto high-DPI (`1536×2160`, `anisotropy: 16`) `THREE.CanvasTexture` canvases using `/images/ID2.png` and repainted automatically once Google Fonts finish loading.
  - Dragging the card switches its `RigidBody` to `kinematicPosition` and projects pointer coordinates onto the camera plane so you can swing and flick it naturally.
  - Lighting uses local GPU `<Environment>` `<Lightformer>` panels (no external HDR network fetches), and `LanyardErrorBoundary` falls back to an interactive CSS 3D pendulum card if WebGL is unavailable.

### 3. About Me Spider-Man Spotlight Reveal (`AboutSection.jsx`, `global.css`)
- Stacks two aligned transparent PNG cutouts inside `.about-portrait` (which applies a soft bottom gradient fade into the dark background):
  - Base layer: `/images/about-portrait.png`
  - Overlay layer: `/images/spiderman-mask.png`
- **Desktop Hover**: Pointer coordinates update `--hover-x` and `--hover-y` CSS variables on `.about-portrait-stage`. Complementary radial `mask-image` gradients reveal Spider-Man inside a feathered `120px` spotlight circle while fading out the portrait underneath so zero face or collar pixels ghost through.
- **Idle Blink & Click/Tap Toggle**: An `IntersectionObserver` adds `.is-in-view` to trigger a synchronized 7-second cross-fade flash when idle. Clicking/tapping (or pressing `Enter` / `Space`) pins the full Spider-Man reveal cleanly across desktop and mobile.
- Below the 3-column bio sits a Spotify playlist embed card configured from `PROFILE.spotifyEmbedUrl`.

### 4. Portfolio Tabs & Project Details (`PortfolioSection.jsx`, `ProjectDetailPage.jsx`)
- Implements an accessible ARIA `tablist` (`Projects`, `Certificates`, `Achievements`, `Tech Stack`) with arrow-key navigation.
- Clicking **Details** on a project card navigates to `/project/:slug` (using `document.startViewTransition` when supported), displaying the full project write-up, highlights, tech stack badges, preview image, and action links.

### 5. Live Supabase Backend & Fallback (`ContactSection.jsx`, `src/lib/supabase.js`, `supabase/schema.sql`)
- `src/lib/supabase.js` reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from `.env`:
  - **Guestbook Comments (`public.guestbook_comments`)**: Loads up to 60 comments ordered by pinned status and newest first. Visitors can submit comments (`1–320` chars) with an optional profile photo (`<= 5 MB`), which is square-cropped and downscaled client-side to `128×128` JPEG before uploading to the public `comment-avatars` Storage bucket.
  - **Contact Form (`public.contact_messages`)**: Write-only from the frontend (`INSERT` granted to `anon`/`authenticated`; `SELECT` is not exposed publicly so messages remain private to the owner in Supabase Table Editor).
  - **Security**: Both tables enforce PostgreSQL `CHECK` length constraints, least-privilege `GRANT`s, and Row-Level Security (RLS) policies (`is_pinned = false` enforced on public comment inserts).
  - **Graceful Fallback**: If `.env` keys are omitted or the schema is not yet applied, comments automatically fall back to `localStorage` (`Local Storage` badge) and contact submissions fall back to opening the visitor's `mailto:` client.

---

## Local Development

### Prerequisites
- Node.js `18+` and `npm`

### Setup & Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables:
   - Copy `.env.example` to `.env`.
   - Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (use the **Publishable** or legacy **`anon` public** key—never `service_role` or `sb_secret_`).
3. Initialize the Supabase database (first time only):
   - Open your Supabase Dashboard → **SQL Editor → New Query**, paste the full contents of [`supabase/schema.sql`](supabase/schema.sql), and click **Run**.
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Build and preview the production bundle:
   ```bash
   npm run build
   npm run preview
   ```

---

## How to Customize Content

Most personal details live in a single file: **`src/data/portfolioData.js`**.
- **Profile, social links, typing titles & Spotify playlist**: Edit `PROFILE`.
- **Projects & `/project/:slug` pages**: Edit the `PROJECTS` array.
- **Certificates, Achievements & Tech Stack**: Edit `CERTIFICATES`, `ACHIEVEMENTS`, and `TECH_STACK`.
- **Photos**: Replace images in `public/images/` (`ID2.png`, `about-portrait.png`, `spiderman-mask.png`, `Web.png`, `Net.png`, `Soon.jpg`, `telegram-qr.svg`).

---

## Deployment (Vercel / Cloudflare Pages)

1. Push the repository to GitHub (`.env` is gitignored automatically).
2. Import the repository into **Vercel** or **Cloudflare Pages**:
   - **Build command**: `npm run build`
   - **Output directory**: `dist`
3. Add the environment variables in your host's project settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
4. `vercel.json` is already included so direct visits or refreshes on `/project/:slug` route cleanly to `index.html`.
