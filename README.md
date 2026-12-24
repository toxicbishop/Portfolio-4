# Pranav Arun - Developer Portfolio (Portfolio-4)

Welcome to the documentation for Pranav Arun's Developer Portfolio. Built with vanilla HTML, CSS, ES modules, Vite, GSAP, and Lenis — featuring smooth scroll-driven storytelling, page transitions, a full filterable project archive, light/dark themes, and SEO metadata.

## Table of Contents
- [Live Demo](#live-demo)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Installation and Setup](#installation-and-setup)
- [Design System](#design-system)
- [Deployment](#deployment)
- [Contact](#contact)

## Live Demo
[View Live Portfolio](https://toxicbishop.github.io/Portfolio-4/)

![Portfolio Preview](public/gifs/dashboard-gif.gif)

## Features
- **Smooth Page Transitions & Scroll Animations:** GSAP + ScrollTrigger + Lenis powered horizontal project showcase, pinned service cards, and footer particle bursts.
- **Complete Sections:** Hero with Resume download, About, Education, Spoken Languages, Featured Projects (11 dynamic slides), Categorized Tech Stack, Services, Work Experience, Hackathons & Competitions, and Certifications.
- **Full Project Archive (`work.html`):** All 20 projects with interactive category filters (`All`, `Full-Stack`, `AI / ML`, `Systems`, `Mobile`, `Games & Tools`).
- **Working Contact Page (`contact.html`):** Full navigation overlay, all social links, one-click Copy Email button, and a contact form supporting optional Formspree/API submission (`data-endpoint`) with a zero-backend `mailto:` draft composer fallback.
- **Light & Dark Theme Toggle:** Persisted via `localStorage` with system preference detection and high-contrast asset swapping.
- **Custom 404 Page (`404.html`):** Styled error page displaying the missing path with quick navigation links and resume download.
- **SEO & Social Previews:** Meta tags, canonical URLs, Open Graph + 1200×630 `og-portfolio.png`, Twitter Cards, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, and `.nojekyll`.
- **DevTools Console Easter Egg:** Hidden console greeting in `js/easter-egg.js`.

## Technologies Used
- **Core:** HTML5, CSS3 (Custom Properties, Grid, Flexbox), Vanilla JavaScript (ES Modules)
- **Build Tool:** Vite 8
- **Animations:** GSAP, ScrollTrigger, Lenis

## Project Structure
```text
Portfolio-4/
├── .github/workflows/pages.yml  # GitHub Pages deployment workflow
├── css/                         # Page and component stylesheets
├── js/                          # Modular ES scripts (animations, filters, theme, contact, easter egg)
├── public/
│   ├── assets/Pranav-Arun-Resume.pdf
│   ├── fonts/                   # Rader, Formula, Supply Mono
│   ├── gifs/
│   ├── images/                  # Project previews, profile, symbols, og-portfolio.png
│   ├── .nojekyll
│   ├── robots.txt
│   └── sitemap.xml
├── 404.html                     # Custom 404 page
├── contact.html                 # Contact page
├── index.html                   # Main landing page
├── work.html                    # Filterable 20-project archive
├── package.json
├── vercel.json
└── vite.config.js
```

## Installation and Setup
### Prerequisites
- Node.js
- pnpm
- Git

### Local Development
```bash
git clone https://github.com/toxicbishop/Portfolio-4.git
cd Portfolio-4
pnpm install
pnpm dev
```

### Production Build
```bash
pnpm build
pnpm preview
```

## Design System
### Color Palette (`css/globals.css`)
| Role | Light | Dark |
| :--- | :--- | :--- |
| Background | `#edf1e8` | `#141414` |
| Surface (`--bg2`) | `#d7dbd2` | `#222222` |
| Foreground | `#141414` | `#edf1e8` |
| Accent 1 | `#ed6a5a` | `#ed6a5a` |
| Accent 2 | `#f4f1bb` | `#f4f1bb` |
| Accent 3 | `#9bc1bc` | `#9bc1bc` |
| Accent 4 | `#5d576b` | `#8d869e` |

### Typography
- **Rader:** Display headings
- **Formula Narrow:** Body copy and descriptions
- **Supply Mono:** Technical UI labels, tags, and buttons

## Deployment
Automatically deploys to **GitHub Pages** via [`.github/workflows/pages.yml`](.github/workflows/pages.yml) on pushes to `master` (using `pnpm build --base="/Portfolio-4/"`). Also compatible with Vercel via `vercel.json`.

## Contact
**Pranav Arun**
- GitHub: [toxicbishop](https://github.com/toxicbishop)
- GitLab: [toxicbishop](https://gitlab.com/toxicbishop)
- LinkedIn: [Pranav Arun](https://www.linkedin.com/in/pranav-arun)
- X (Twitter): [@Pranav63076884](https://x.com/Pranav63076884)
- Instagram: [@toxicbishop_](https://www.instagram.com/toxicbishop_)
- Discord: [pranav](https://discordapp.com/users/701732138269016064)
- PayPal: [toxicbishop](https://www.paypal.com/paypalme/toxicbishop)
- Email: pranavarun19@gmail.com
