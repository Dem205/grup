# Grüp

**Intelligent team formation and group allocation for university lecturers, teaching assistants, and class representatives.**

Grüp eliminates the bias, uneven team sizes, repeated student pairings, and spreadsheet headaches of manual group organization. Built with a privacy-first, client-side architecture, it requires zero sign-up and runs directly in the browser.

![Grüp landing page preview](docs/preview-hero.png)

---

## Why Grüp?

Manually dividing 43 or 500 students into project or lab groups often leads to favoritism, cliques, awkward leftover students, and hours of repetitive admin work. Grüp automates the entire workflow:

- **Flexible Input:** Upload Excel (`.xlsx`/`.xls`) or CSV rosters with interactive column mapping, upload `.txt` files or paste raw class lists (with automatic numbering & duplicate cleanup), or add students manually. Extensible importers for `.docx`, `.pdf`, and image OCR are planned for Slice 6.
- **Random & Balanced Allocation:** Split students randomly or balance teams across departments, skill levels, or any custom spreadsheet column (diverse/mixed or homogeneous).
- **Automatic Remainder Distribution:** Specify target group size or exact group count and let Grüp handle odd numbers cleanly (`43 ÷ 10 → 11, 11, 11, 10`, extra smaller group, or spread across more groups).
- **Group Role Assignment:** Automatically assign toggleable presets (*Leader*, *Secretary*, *Presenter*, *Coordinator*) or custom roles, with multi-role coverage for small teams and one-click editing.
- **Post-Split Control:** Drag-and-drop or click-swap students between teams, pin/lock individuals or whole groups before regenerating, rename groups, and undo/redo freely.
- **Course History & Repeat Prevention:** Organize reusable rosters and past sessions by course (such as `IFT301`) to minimize repeated pairings across weeks.
- **Instant Exports:** Export clean Excel (`.xlsx`), CSV, or printable PDF rosters, or copy formatted group lists directly for class chats.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [React 19](https://react.dev/) (JavaScript `.jsx`) |
| Build Tool | [Vite 6](https://vite.dev/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`) |
| Routing | [React Router v7](https://reactrouter.com/) (`/` & `/app`) |
| Motion & Scroll | [GSAP 3](https://gsap.com/) (`ScrollTrigger`, `Flip`, `MorphSVGPlugin`, `Draggable`, `InertiaPlugin`) |
| Icons | [Reicon](https://reicon.dev/) (`reicon-react` subpath imports) |
| Persistence | 100% client-side (`localStorage`) |

---

## Project Structure

```text
grup/
├── index.html                           # Vite entry HTML, Google Fonts & OpenGraph tags
├── package.json
├── vite.config.js                       # Vite + React + Tailwind v4 plugin
├── vercel.json                          # SPA fallback rewrites for Vercel
├── docs/
│   ├── preview-hero.png                 # README landing page screenshot
│   └── preview-workspace.png            # README workspace screenshot
├── public/
│   ├── _redirects                       # SPA fallback redirects for Netlify
│   ├── favicon.svg                      # Brand favicon
│   ├── og-image.png                     # 1200x630 OpenGraph footer preview
│   └── images/                          # 3D clay hero portraits & testimonial avatars
└── src/
    ├── main.jsx                         # App mount + BrowserRouter
    ├── App.jsx                          # Route definitions ('/' and '/app')
    ├── index.css                        # Tailwind v4 @theme tokens & scoped visual primitives
    ├── data/
    │   └── landingData.js               # Structured copy & configuration for landing sections
    ├── lib/
    │   └── storage.js                   # Versioned localStorage persistence & backup helpers
    ├── pages/
    │   ├── LandingPage.jsx              # Marketing landing page & GSAP choreography
    │   └── WorkspacePage.jsx            # Interactive Grüp workspace (/app & /app#quick)
    └── components/
        ├── common/
        │   ├── BrandWordmark.jsx        # Geometric Grüp SVG wordmark (nav, compare, footer)
        │   ├── HalftoneDefs.jsx         # Shared SVG risograph halftone patterns
        │   └── MagneticButton.jsx       # Shared GSAP cursor-origin flair pill button
        ├── landing/
        │   ├── Navbar.jsx               # Directionally aware GSAP header & mobile drawer
        │   ├── HeroSection.jsx          # Studio header, catenary wire & 4 hanging cards
        │   ├── LanyardCard.jsx          # Spring-damped 3D flip badge & holographic back
        │   ├── HowItWorksSection.jsx    # Sticky relay slide-up stacked poster deck
        │   ├── DeckIllustrations.jsx    # Halftone pop SVG step illustrations
        │   ├── CompareSection.jsx       # Pinned horizontal-text scroll manifesto & mascot
        │   ├── TestimonialsSection.jsx  # Compact 6-card Bento grid with GSAP Flip shuffle
        │   ├── FaqSection.jsx           # 6 accessible animated <details> accordions
        │   └── FooterSection.jsx        # Deep-plum MorphSVG bounce footer, living Ü mascots & stickers
        └── workspace/
            ├── WorkspaceHeader.jsx      # Sticky bar with course breadcrumb & backup controls
            ├── DashboardView.jsx        # Illustrated empty state & saved courses grid
            ├── WorkspaceIllustrations.jsx # Reusable VelvetMascot & halftone EmptyCoursesScene
            ├── CourseWorkspaceStub.jsx  # Tabbed course & Quick Group shell (Slices 2 to 4)
            ├── CourseModal.jsx          # Create/edit course dialog
            ├── ConfirmModal.jsx         # In-app delete confirmation dialog
            ├── AnimatedModal.jsx        # Reusable GSAP enter/exit modal wrapper
            └── SpringToast.jsx          # Elastic spring-physics toast notification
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

Open `http://localhost:5173/` for the landing page and `http://localhost:5173/app` for the workspace.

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

> **Social sharing note:** `index.html` points `og:image` and `twitter:image` to `/og-image.png` (`1200×630`). Once deployed to a production domain, replace `/og-image.png` with the full `https://<your-domain>/og-image.png` URL for maximum compatibility with WhatsApp, X, LinkedIn, and Discord link crawlers.

---

## Development Roadmap

### Phase 1: Landing Page & Foundation *(Completed)*
- [x] React + Vite + Tailwind CSS v4 architecture & design tokens
- [x] Directionally aware GSAP navbar & mobile drawer
- [x] Interactive hero with sub-pixel catenary wire & 3D holographic flip student badges
- [x] Sticky relay slide-up "How It Works" stacked poster deck
- [x] Pinned horizontal-text scroll manifesto with inline counter & velvety winking mascot
- [x] Compact 6-card Bento testimonials grid with rotating headline & GSAP `Flip` shuffle
- [x] Shortened animated FAQ accordions & zero em dashes across visible copy
- [x] Deep-plum `MorphSVG` bounce footer with auto-spinning cursor-tracking `Ü` mascots, draggable campus stickers & concentric `Back to top` pill

### Phase 2: Interactive Grüp Workspace (`/app`) *(In Progress)*
- [x] **Slice 1:** Versioned `localStorage` layer, JSON backup/restore, illustrated empty state, saved Courses grid, `Quick Group` (`/app#quick`), unified `MagneticButton`, animated modals & `SpringToast`
- [ ] **Slice 2:** Roster Manager (`xlsx` column mapping, `.txt` upload & smart paste cleanup, 500+ student paginated editable table)
- [ ] **Slice 3:** Grouping engine (random/balanced diverse & homogeneous, 3 remainder strategies, preset + custom roles, repeat-prevention optimizer) & live config bar
- [ ] **Slice 4:** Interactive Groups Board (drag-and-drop, click-to-swap, pin/lock, inline role editing, Undo/Redo) & Course History tab
- [ ] **Slice 5:** Exports suite (`.xlsx`, `.csv`, printable PDF, formatted chat copy) & end-to-end QA
- [ ] **Slice 6 (Optional):** Document & image roster importers (`.docx`, `.pdf`, image OCR)

---

## Privacy

All course rosters, generated teams, and session histories are stored locally in the user's browser. No student names or matric numbers are sent to external servers.
