# Grüp

**Intelligent team formation and group allocation for university lecturers, teaching assistants, and class representatives.**

Grüp eliminates the bias, uneven team sizes, repeated student pairings, and spreadsheet headaches of manual group organization. Built with a privacy-first, client-side architecture, it requires zero sign-up and runs directly in the browser.

---

## Why Grüp?

Manually dividing 43—or 500—students into project or lab groups often leads to favoritism, cliques, awkward leftover students, and hours of repetitive admin work. Grüp automates the entire workflow:

- **Flexible Input:** Upload Excel (`.xlsx`/`.xls`) or CSV rosters with interactive column mapping, paste raw class lists (with automatic numbering & duplicate cleanup), or add students manually.
- **Random & Balanced Allocation:** Split students randomly or balance teams across departments, skill levels, or any custom spreadsheet column (mixed or homogeneous).
- **Automatic Remainder Distribution:** Specify target group size or exact group count and let Grüp handle odd numbers cleanly (e.g., `43 ÷ 10 → 11, 11, 11, 10`, smaller extra group, or spread across more groups).
- **Group Role Assignment:** Automatically assign toggleable presets (*Leader*, *Secretary*, *Presenter*, *Coordinator*) or custom roles—with multi-role coverage for small teams and one-click editing.
- **Post-Split Control:** Drag-and-drop or click-swap students between teams, pin/lock individuals or whole groups before regenerating, rename groups, and undo/redo freely.
- **Course History & Repeat Prevention:** Organize reusable rosters and past sessions by course (e.g., `IFT301`) to minimize repeated pairings across weeks.
- **Instant Exports:** Export clean Excel (`.xlsx`), CSV, or printable PDF rosters, or copy formatted group lists directly for class chats.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [React 19](https://react.dev/) (JavaScript `.jsx`) |
| Build Tool | [Vite 6](https://vite.dev/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`) |
| Routing | [React Router v7](https://reactrouter.com/) (`/` & `/app`) |
| Motion & Scroll | [GSAP 3 + ScrollTrigger](https://gsap.com/) |
| Icons | [Reicon](https://reicon.dev/) (`reicon-react`) |
| Persistence | 100% client-side (`localStorage` / `IndexedDB`) |

---

## Project Structure

```text
grup/
├── index.html                        # Vite entry HTML & Google Fonts
├── package.json
├── vite.config.js                    # Vite + React + Tailwind v4 plugin
├── vercel.json                       # SPA fallback rewrites for Vercel
├── public/
│   ├── _redirects                    # SPA fallback redirects for Netlify
│   └── images/                       # 3D clay hero portraits & testimonial avatars
└── src/
    ├── main.jsx                      # App mount + BrowserRouter
    ├── App.jsx                       # Route definitions ('/' and '/app')
    ├── index.css                     # Tailwind v4 @theme tokens & scoped 3D/parallax primitives
    ├── data/
    │   └── landingData.js            # Structured copy & configuration for all landing sections
    ├── pages/
    │   ├── LandingPage.jsx           # Marketing landing page & GSAP scroll choreography
    │   └── WorkspacePage.jsx         # Workspace route (/app) — Phase 2 entry
    └── components/
        ├── common/
        │   ├── BrandWordmark.jsx     # Formal geometric Grüp SVG wordmark
        │   └── HalftoneDefs.jsx      # Shared SVG risograph halftone patterns
        └── landing/
            ├── Navbar.jsx            # Sticky frosted header & responsive mobile drawer
            ├── HeroSection.jsx       # Studio header, curved catenary wire & 4 hanging cards
            ├── LanyardCard.jsx       # Spring-damped 3D hover flip badge & holographic back
            ├── HowItWorksSection.jsx # Sticky relay slide-up stacked poster deck
            ├── DeckIllustrations.jsx # Custom halftone pop SVG step illustrations
            ├── CompareSection.jsx    # Mint Problem vs. Solution checklist with parallax
            ├── TestimonialsSection.jsx # 12-column asymmetric Bento grid
            ├── FaqSection.jsx        # 6 accessible animated <details> accordions
            └── FooterSection.jsx     # Soft-lilac footer & monumental GRÜP SVG wordmark
```

---

## Getting Started

### Prerequisites
- Node.js `v18+` (tested on Node `v25`) and `npm`

### Run Locally
```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Build for Production
```bash
# Create optimized production bundle in dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Deployment

Grüp is configured for zero-config static SPA hosting:
- **Vercel:** Handled automatically via `vercel.json` rewrites.
- **Netlify:** Handled automatically via `public/_redirects`.

---

## Development Roadmap

### Phase 1 — Landing Page & Foundation *(Completed)*
- [x] React + Vite + Tailwind CSS v4 architecture & design tokens
- [x] Interactive hero with sub-pixel catenary wire & 3D holographic flip student badges
- [x] Sticky relay slide-up "How It Works" stacked poster deck (GSAP ScrollTrigger)
- [x] Parallax Problem vs. Solution comparison checklist
- [x] Responsive Bento testimonials grid, animated FAQ accordions & monumental `GRÜP` footer
- [x] Client-side routing (`/` and `/app`)

### Phase 2 — Interactive Grüp Workspace (`/app`) *(Up Next)*
- [ ] Course dashboard (reusable rosters + session history) & Quick Group shortcut
- [ ] Selectable inputs: Excel/CSV upload with interactive column mapping, smart paste cleanup, and manual entry (500+ students)
- [ ] Grouping engine: random/balanced (diverse & homogeneous), flexible sizing, and automatic remainder strategies
- [ ] Role assignment (presets + custom roles, multi-role coverage, inline editing)
- [ ] Drag-and-drop & click-swap rearrangement, pin/lock, custom naming, and Undo/Redo
- [ ] Course history repeat-prevention optimization
- [ ] Excel (`.xlsx`), CSV, printable PDF, and formatted chat-copy exports

---

## Privacy

All course rosters, generated teams, and session histories are stored locally in the user's browser. No student names or matric numbers are sent to external servers.
