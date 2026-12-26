# Baker's Magick - Bakery, Custom Cakes & Cafe

A modern, single-page showcase website for **Baker's Magick**, a pure-veg bakery, custom cake shop, gift studio, and cafe in **Raigarh, Chhattisgarh**.

**Live Site:** [bakersmagic.vercel.app](https://bakersmagick.vercel.app/)

---

## Features

- **Interactive Hero & 3D Tilt Cards:** Mouse-reactive dot-matrix background (`InteractiveDots.jsx`), parallax floating chips, and glossy 3D perspective hover cards (`TiltCard.jsx`).
- **Full Cafe Menu Showcase:** Tabbed, animated menu covering **Starters & Small Plates**, **Pasta, Sandwiches & Burgers**, **Mains, Bowls & Combos**, and **Coffee, Shakes & Beverages**—with no cluttered pricing or ordering checkout.
- **Bakery, Gifts & Ambience Gallery:** Highlights custom celebration cakes, eggless pastries, gift hampers, and cafe interiors with automatic image fallbacks.
- **Guest Reviews & Local Map:** Floating guest review bubbles alongside an embedded Google Maps pin pointing directly to Baker's Magick on Station Road, Raigarh.
- **Direct Contact & Socials:** Smooth-scroll **Contact** section featuring one-tap **Call**, **WhatsApp**, **Google Maps directions**, plus **Instagram**, **Facebook**, and **Zomato** links.
- **Local SEO & Indexing Ready:** Static `robots.txt`, `sitemap.xml`, Open Graph / Twitter preview cards, canonical URL, and `Bakery` / `CafeOrCoffeeShop` JSON-LD structured data.

---

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS v4
- **Animations & Icons:** Framer Motion, Lucide React
- **Hosting & CI/CD:** Vercel (connected to GitHub)
- **Branch Strategy:**
  - `main` — working branch (auto-deploys to Vercel Preview URLs)
  - `production` — live branch (serves `https://bakersmagick.vercel.app`)

---

## Project Structure

```text
bakers-magic-raigarh/
├── public/
│   ├── favicon-192x192.png
│   ├── images/              # Local cafe & cake photos
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── CafeGallery.jsx
│   │   ├── CafeMenuSection.jsx
│   │   ├── CakesSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── InteractiveDots.jsx
│   │   ├── Navbar.jsx
│   │   ├── ReviewsSection.jsx
│   │   ├── StorySection.jsx
│   │   └── TiltCard.jsx
│   ├── data/
│   │   └── bakeryData.js    # Menu items, reviews, phone & map config
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
└── index.html               # SEO meta tags & JSON-LD schema
