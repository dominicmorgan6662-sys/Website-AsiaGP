# Neware Battery — Website

Modern redesign of the Neware Technology Limited website (https://newarebattery.com), rebuilt from scratch with a contemporary dark tech aesthetic.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS v4 + CSS Variables |
| UI Components | shadcn/ui (custom dark theme) |
| Routing | React Router v7 |
| i18n | react-i18next |
| Animations | CSS + Intersection Observer |
| Icons | Lucide React |
| Deployment | Static (Vite build) |

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — Hero, Products, Why Neware, Applications, Testimonials, World Map, CTA |
| `/products` | Product catalog with series filter |
| `/products/:id` | Product series detail (bts4000, bts9000, igbt, bts8000, ce6000) |
| `/solutions` | Application scenarios |
| `/about` | Company story, timeline, certifications |
| `/support` | Software downloads, FAQ |
| `/contact` | Contact form + global offices |

## Features

- Dark space theme (deep navy #060D1F + electric cyan #00D4FF)
- Space Grotesk + Inter + JetBrains Mono typography
- Particle canvas hero animation
- Animated stat counters on scroll
- Client logo marquee
- Interactive SVG world map
- Scroll-triggered reveal animations
- Responsive mobile-first design
- English / Chinese bilingual toggle
- SEO: sitemap.xml, robots.txt, JSON-LD, Open Graph, canonical URLs
- Production build: ~150KB JS gzipped

## Scripts

```bash
npm install
npm run dev      # Development server
npm run build    # Production build → dist/
npm run preview  # Preview production build
```

## Deploy to Hostinger VPS

See `deploy/DEPLOY.md` for full step-by-step instructions.

TL;DR:
```bash
npm run build
rsync -avz dist/ root@YOUR_VPS:/var/www/newarebattery.com/
# Then configure Nginx — see deploy/nginx.conf
```

## Project Structure

```
src/
  components/
    ui/           # Button, Badge, Card, Input, etc. (dark theme)
    Header.jsx
    Footer.jsx
    ProductCard.jsx
  pages/
    Home.jsx
    Products.jsx
    ProductDetail.jsx
    About.jsx
    Solutions.jsx
    Support.jsx
    Contact.jsx
  data/
    neware.js     # All content: products, testimonials, timeline, etc.
  i18n/
    en.json / zh.json
  index.css        # Tailwind + CSS custom properties
public/
  favicon.svg
  robots.txt
  sitemap.xml
deploy/
  nginx.conf       # Hostinger VPS Nginx config
  DEPLOY.md        # Deployment guide
```
