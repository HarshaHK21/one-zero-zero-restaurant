# 100° Restaurant — Fine Sri Lankan Dining

A modern, pixel-perfect restaurant website for **100° Restaurant**, showcasing authentic Sri Lankan cuisine reimagined for the world stage. Built as a single-page React application with smooth animations, responsive design, and a premium aesthetic.

---

## ✨ Features

- **Hero Section** — Bold typographic "100" heading with animated entrance, description, and CTA buttons
- **Island Cravings Banner** — Introductory tagline with animated reveal
- **Menu Section** — Staggered zigzag food card grid with category filtering
- **Cuisine Bento Grid** — Spice-themed cards (Ceylon Cinnamon, Cardamom, Turmeric) in a modern layout
- **Our Philosophy** — Split layout with brand story and cocktail imagery
- **The Guide** — Dual-city location cards for Colombo and Dubai with contact info, hours, and booking CTAs
- **The Collection** — Full menu browser with category buttons, sub-category tabs, 3-column food card grid, and "View Full Menu Book" CTA
- **Footer** — Four-column link layout with logo, legal links, and responsive grid

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **React** | 19.x | UI framework |
| **Vite** | 8.x | Build tool & dev server |
| **Tailwind CSS** | 4.x | Utility-first styling |
| **Framer Motion** | 12.x | Scroll-triggered & entrance animations |
| **PostCSS** | 8.x | CSS processing |

### Fonts

- **Italiana** — Serif heading font for elegant titles
- **Inter** — Sans-serif body font for readability

### Design Tokens

| Token | Value |
|---|---|
| `--color-gold` | `#F19921` |
| `--color-dark` | `#0A0A0A` |
| `--color-muted` | `#71717A` |

---

## 📁 Project Structure

```
one-zero-zero-restaurant/
├── public/
│   └── assets/               # Food & location images (JPG/PNG)
├── src/
│   ├── assets/               # Imported image assets (logos, design PNGs)
│   ├── components/
│   │   ├── Navbar.jsx        # Fixed navbar with scroll blur + mobile menu
│   │   ├── Footer.jsx        # 4-column footer with gold headings
│   │   └── FoodCard.jsx      # Reusable food card with zigzag offset
│   ├── sections/
│   │   ├── Hero.jsx          # Hero with "100" heading + spice image
│   │   ├── Menu.jsx          # Category-filtered staggered menu grid
│   │   ├── Collection.jsx    # Full menu browser with tabs & 3-col grid
│   │   └── Philosophy.jsx    # Brand philosophy split layout
│   ├── App.jsx               # Main app — assembles all sections
│   ├── App.css               # Custom CSS (grids, cards, collection, footer)
│   ├── index.css             # Global styles, fonts, Tailwind theme
│   └── main.jsx              # React entry point
├── index.html                # HTML shell
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS with Tailwind plugin
├── eslint.config.js          # ESLint configuration
└── package.json              # Dependencies & scripts
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation

# Install dependencies
npm install
```

### Development

```bash
# Start the dev server (default: http://localhost:5173)
npm run dev
```

### Production Build

```bash
# Build for production
npm run build

# Preview the production build locally
npm run preview
```

### Linting

```bash
npm run lint
```

---

## 📱 Responsive Design

The site is fully responsive across all breakpoints:

| Breakpoint | Width | Layout |
|---|---|---|
| Mobile | < 640px | Single column, stacked sections |
| Tablet | 640px – 1024px | 2-column grids, adjusted spacing |
| Desktop | > 1024px | Full multi-column layouts |

Key responsive features:
- Hamburger menu with circular clip-path animation on mobile
- Scrollable sub-category tabs in The Collection
- Collapsible footer columns
- Adaptive food card grids (1 → 2 → 3 columns)

---

## 🎨 Design Highlights

- **Smooth scroll-triggered animations** using Framer Motion's `whileInView`
- **Glassmorphic navbar** with backdrop blur on scroll
- **Hover micro-interactions** on food cards (lift + image zoom)
- **Gold accent color** (`#F19921`) used consistently across CTAs, headings, and highlights
- **Minimalist aesthetic** — clean white backgrounds with strategic dark/gold contrast

---

## 📄 License

This project is private and intended for internship/portfolio use.
