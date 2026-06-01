# Pope — Portfolio

Personal portfolio website for **Pope — Community Manager & Moderator**, built to position for remote Web3, AI, crypto, and startup community roles.

## Tech Stack

- **Next.js 15** (App Router)
- **React 19**
- **TailwindCSS v4**
- **Framer Motion** (scroll / entrance / flip animations)
- **Lucide React** (icons — Navbar)

## Theme

- Light theme: off-white background (`#FFFEF2`), near-black text (`#191918`)
- Accent: golden yellow (`#FCAA2D`), accent-soft: `#FDE6B4`
- Surfaces: `#F5F5F0` (surface), `#FFFEF2` (surface-light)
- **Big Shoulders Text Black** — used for "POPE" hero heading
- **Sora** — body text via `font-body` CSS variable

## Project Structure

```
├── app/
│   ├── globals.css                     # Tailwind imports, @font-face, theme vars
│   ├── layout.js                       # Root layout, SEO meta, Navbar + Footer
│   ├── page.js                         # Home — HeroSection
│   ├── about/
│   │   └── page.js                     # About page
│   ├── experience/
│   │   └── page.js                     # Experience (timeline) + Services (side column)
│   └── gallery/
│       └── page.js                     # Gallery grid
├── components/
│   ├── animate-ui/
│   │   └── components/
│   │       └── buttons/
│   │           └── flip.jsx            # FlipButton — 3D flip CTA buttons
│   ├── Navbar.jsx                      # Sticky nav, active-route accent, mobile hamburger
│   ├── HeroSection.jsx                 # POPE heading, bio, FlipButtons, SocialIsland
│   ├── AboutSection.jsx                # Bio + skill tags (fade-up on scroll)
│   ├── ExperienceSection.jsx           # Timeline (AnimaLabs, Super B) + ServicesSection
│   ├── ServicesSection.jsx             # Moderator, Ambassador, Content Creator cards
│   ├── SocialIsland.jsx                # Dynamic Island social links (brand SVGs)
│   └── Footer.jsx                      # Copyright footer
├── public/
│   ├── fonts/                          # Big Shoulders Text Black font files
│   └── photo.jpg                       # Profile / gallery photo
├── package.json
├── next.config.js
├── postcss.config.js
├── jsconfig.json
└── README.md
```

## Routes

| Route | Content |
|-------|---------|
| `/` | Hero: "POPE" heading (staggered entrance), bio, FlipButton CTAs (Experience / About), SocialIsland (expandable Dynamic Island with brand icons) |
| `/experience` | Two-column: experience timeline (AnimaLabs, Super B) + services (Moderator, Ambassador, Content Creator), fade-up on scroll |
| `/about` | Bio + skills tags (hover accent border), fade-up on scroll |
| `/gallery` | Image grid (placeholder photos), fade-up on scroll |

## Components

### FlipButton (`components/animate-ui/components/buttons/flip.jsx`)
- 3D perspective flip on hover using CSS `transform-style: preserve-3d` + `rotateY(180deg)`
- Both faces stack via CSS Grid (`grid-area: 1/1/2/2`) so container height is preserved
- Supported variants: `default` (accent fill), `outline` (bordered), `ghost`
- Supported sizes: `default`, `sm`, `lg`, `icon`
- Usage:
  ```jsx
  <FlipButton>
    <FlipButtonFront variant="default">Front</FlipButtonFront>
    <FlipButtonBack variant="outline">Back</FlipButtonBack>
  </FlipButton>
  ```

### SocialIsland (`components/SocialIsland.jsx`)
- Dynamic Island-style pill for social links
- Idle: compact pill with Gmail icon + "Connect" label
- Hover/click: expands horizontally to reveal 4 brand icons (Gmail, Discord, Telegram, X)
- Brand SVG icons inline (Simple Icons style), all `currentColor` for theming
- Uses Framer Motion `layout` + spring animation for smooth expansion/contraction
- `useReducedMotion` support for accessibility

### Framer Motion animations
- **HeroSection**: staggered entrance on mount — label, "POPE" (scale-up), bio, buttons, SocialIsland
- **ExperienceSection**, **AboutSection**, **ServicesSection**, **Gallery**: fade-up (`y: 20 → 0`) on scroll via `whileInView`
- All animations use `viewport: { once: true }` so they only play on first scroll

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm start
```

## Deployment (Vercel)

1. Push the repo to GitHub
2. Import at [vercel.com](https://vercel.com/new)
3. Deploy — zero config required

Or use the CLI:

```bash
npx vercel
```

## Fonts

- **Big Shoulders Text Black** — served from `/fonts/BigShouldersText-Black.{woff2,woff,ttf}` via `@font-face` in `globals.css`
- **Sora** — loaded via `next/font/google` as `--font-body` CSS variable

## Design Notes

- Inspired by [relace.ai](https://relace.ai): clean light theme, golden accent
- Background: `#FFFEF2` (off-white), text: `#191918` (near-black)
- CTA buttons: FlipButton with 3D hover — accent primary / outline secondary
- Navbar active route highlighted in accent (`#FCAA2D`)
- Custom scrollbar and `::selection` styled in accent
- Social links in expandable Dynamic Island pill with brand-specific SVG icons
- Unused components deleted: `TestimonialsSection`, `ToolsSection`, `ContactSection`
