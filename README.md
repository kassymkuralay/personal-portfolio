# Kassym Kuralay — Information Systems Portfolio (KBTU)

Personal academic portfolio for **Kassym Kuralay**, a third-year **Information Systems** student at **Kazakh-British Technical University (KBTU)**, developed as a Software Engineering project with documented requirements, modular architecture, trilingual localization (**Kazakh `kk`**, **Russian `ru`**, **English `en`**), and **Light / Dark** theme support.

Built as a 100% static React + TypeScript + Vite application using hash-based routing (`#/...`) and relative production asset paths (`./`) so the generated `dist/` folder deploys directly onto **InfinityFree** or any static web server without Node.js, external databases, analytics, or authentication.

---

## 1. Site Architecture & Pages

1. **Home (`#/`)**:
   - Editorial asymmetric hero displaying **Kassym Kuralay**, role subtitle (*Information Systems Student & Aspiring Software Engineer*), concise introduction, unretouched personal photograph (`public/portrait.jpg`), **View Projects** and **Contact** actions, focus pillars, featured project showcase, and an **Education & Future Goals** navigation band pointing to `#/about` (`#future-plans`).
2. **About, Education & Future Goals (`#/about`)**:
   - KBTU third-year Information Systems profile and Specialized School No. 178 background.
   - Interactive 4-stage learning journey timeline.
   - Filterable **Completed Coursework** (9 courses across `All Completed`, `Software & Web`, `Systems & Data`, `Math & Foundations`) and **Current Coursework** (3 courses: `Software Engineering`, `Cybersecurity`, `Ethical Digital Design`) with expandable focus descriptions keyed on stable IDs so language switching preserves open panels.
   - **Future Goals** (`#future-plans`): 3 career horizon cards covering software engineering/full-stack internships, frontend/backend/architecture growth, and building practical products.
3. **Projects (`#/projects`)**:
   - Filterable case studies across `All Projects`, `Web Applications`, `Django Backend`, and `Java OOP`.
   - **Gym Booking System** (*Form & Field* screenshots, live Vercel deployment link `https://bis-project-five.vercel.app/`, 3-image gallery).
   - **Day Buddy** (academic web application with Django backend, social feed, meetup calendar, and user profiles; 3-image gallery).
   - **University Management System** (Java OOP terminal application with `public/projects/java-cover.png` explicitly labeled as a representative project illustration rather than a live screenshot).
   - Accessible **ProjectModal** with keyboard focus trapping, trigger focus restoration, `ESC` dismissal, keyboard-navigable case study tabs, and full-size gallery lightbox.
4. **Skills (`#/skills`)**:
   - Interactive 4-tab discipline selector (`Programming` with Python/C++/Java subgroups, `Frontend`, `UI/UX Design`, and `Databases`) with arrow-key tab navigation and ARIA `aria-controls`/`aria-labelledby` wiring—without invented skill percentages.
5. **Activities & Personal Interests (`#/activities`)**:
   - **Extracurricular Activities**: KBTU Orientation Day Mentor, KBTU Student Organization Member.
   - **Achievements & Additional Courses**: Stepik Cybersecurity Course, English Language Course, School Biology Project.
   - **Personal Interests**: Baking, Reading, Watching TV Series.
6. **Contact & Privacy (`#/contact`)**:
   - External LinkedIn profile action (`https://www.linkedin.com/in/kuralay-kassym-a35417405`) and transparent privacy note (no email, phone number, address, GPA, or tracking cookies published).

---

## 2. Technology Stack & Dependency Licenses

| Package | Version Range | Role | License |
| --- | --- | --- | --- |
| `react` / `react-dom` | `^19.0.1` | Component UI rendering & DOM mounting | MIT |
| `typescript` | `^7.0.2` | Static type checking & 100% i18n parity | Apache-2.0 |
| `vite` | `^8.3.0` | Local dev server & static bundle builder | MIT |
| `@vitejs/plugin-react` | `^6.1.1` | React JSX transform & Vite integration | MIT |
| `tailwindcss` & `@tailwindcss/vite` | `^4.3.3` | Utility styling & CSS custom properties | MIT |
| `lucide-react` | `^0.546.0` | Accessible vector UI icons | ISC |
| `motion` | `^12.23.24` | Reduced-motion-aware UI transitions | MIT |
| `esbuild` *(dev)* | `^0.25.0` | Fast JS/TS bundling inside Vite toolchain | MIT |
| `@types/node`, `@types/react`, `@types/react-dom` *(dev)* | `^22.14.0` / `^19.3.0` | TypeScript declarations | MIT |

---

## 3. Repository Structure

```text
├── index.html                           # UTF-8 shell, sage SVG favicon link, no-flash theme/lang init
├── metadata.json                        # App name and description metadata
├── package.json                         # Scripts and verified frontend dependencies
├── vite.config.ts                       # Static Vite config (base: './' on production builds)
├── AGENTS.md                            # Engineering conventions and data integrity standards
├── README.md                            # Project overview, requirements, and deployment guide
├── docs/
│   └── diagrams/
│       ├── component-diagram.mmd        # Editable Mermaid component diagram (documentation only)
│       └── sequence-diagram.mmd         # Editable Mermaid sequence diagram (documentation only)
├── public/
│   ├── favicon.svg                      # Custom sage-green monogram SVG favicon
│   ├── portrait.jpg                     # Unretouched personal photograph
│   └── projects/
│       ├── gym-dashboard.png            # Gym Booking System (Form & Field) cover
│       ├── gym-schedule.png             # Gym Booking System schedule filter view
│       ├── gym-bookings.png             # Gym Booking System personal bookings view
│       ├── daybuddy-feed.png            # Day Buddy social feed cover
│       ├── daybuddy-calendar.png        # Day Buddy meetup calendar view
│       ├── daybuddy-profile.png         # Day Buddy user profile setup view
│       └── java-cover.png               # University Management System labeled illustration
└── src/
    ├── main.tsx                         # React root mount
    ├── App.tsx                          # Providers, dynamic <title>/<meta>, and route transitions
    ├── index.css                        # Tailwind CSS v4 import, theme tokens, :focus-visible styles
    ├── data/
    │   └── profile.config.ts            # Configurable owner name, photo, project screenshots, & links
    ├── i18n/
    │   ├── types.ts                     # Strict TypeScript dictionary schema
    │   ├── index.ts                     # Language registry (kk, ru, en)
    │   ├── kk.ts                        # Kazakh translations
    │   ├── ru.ts                        # Russian translations
    │   └── en.ts                        # English translations
    ├── context/
    │   ├── ThemeContext.tsx             # Light/dark theme state + localStorage persistence
    │   ├── LanguageContext.tsx          # kk/ru/en state + <html lang> + localStorage persistence
    │   └── RouterContext.tsx            # Hash router (#/, #/about, ...) + smooth section scrolling
    ├── components/
    │   ├── Header.tsx                   # Top navigation bar, KK/RU/EN & theme controls, focus-managed mobile drawer
    │   ├── Footer.tsx                   # Owner attribution and navigation links
    │   ├── PortraitFrame.tsx            # Unfiltered personal photograph container
    │   ├── ProjectDiagram.tsx           # Screenshot / illustration renderer with typographic fallback
    │   ├── ProjectModal.tsx             # Focus-trapped case study dialog and gallery lightbox
    │   ├── Reveal.tsx                   # Reduced-motion-aware reveal wrapper
    │   └── ScrollProgress.tsx           # Top scroll progress indicator
    └── pages/
        ├── HomePage.tsx
        ├── AboutPage.tsx
        ├── ProjectsPage.tsx
        ├── SkillsPage.tsx
        ├── ActivitiesPage.tsx
        └── ContactPage.tsx
```

---

## 4. Requirements & Test-Case Traceability

| ID | Requirement Summary | Verification / Test Case Check |
| --- | --- | --- |
| **FR-01** | Prominent owner identity (`Kassym Kuralay`) on Home, Header, and Footer, with personal introduction and portrait | Confirm Header wordmark, Home hero `<h1>`, and Footer render `Kassym Kuralay`; confirm `portrait.jpg` displays unfiltered in `PortraitFrame` with role caption |
| **FR-02** | Working hash-based navigation across Home, About, Projects, Skills, Activities, and Contact | Visit `#/`, `#/about`, `#/projects`, `#/skills`, `#/activities`, `#/contact`; verify Home's "Education & Future Goals" CTA navigates to `#/about` and scrolls to `#future-plans` |
| **FR-03** | Education profile, timeline, 9 completed + 3 current courses, and relocated Future Goals on About | Filter Completed Coursework categories, toggle completed/current rows, and confirm `#future-plans` renders the 3 Future Goals on AboutPage |
| **FR-04** | Case studies for *Gym Booking System*, *Day Buddy*, and *University Management System* | Open `ProjectModal` for all 3 projects; check Vercel live link on Gym Booking, Django description & gallery on Day Buddy, and labeled illustration on University Management System |
| **FR-05** | Category filtering on Projects (`All Projects`, `Web Applications`, `Django Backend`, `Java OOP`) | Switch each filter button and confirm visible count (`3/3`, `2/3`, `1/3`, `1/3`) |
| **FR-06** | Interactive Skills explorer across Programming, Frontend, UI/UX Design, and Databases | Switch tabs via mouse and `ArrowLeft`/`ArrowRight`/`Home`/`End` keys; inspect Python/C++/Java subgroups |
| **FR-07** | Extracurricular activities, additional courses/achievements, and personal interests on Activities | Verify Orientation Day mentor, student org, Stepik/English/biology entries, and 3 hobbies render without Future Goals duplication |
| **FR-08** | Custom SVG favicon and clean modal fallback without obsolete OOP UML SVG | Verify `./favicon.svg` reference in `index.html` and `dist/favicon.svg`; confirm no OOP Class Diagram appears in `ProjectModal` |
| **FR-09** | Full translations in Kazakh (`kk`), Russian (`ru`), and English (`en`) | Switch `ҚАЗ`/`РУС`/`ENG` on every page; confirm open About/Activities accordions remain expanded across language changes |
| **FR-10** | Light and dark theme switching & WCAG contrast | Toggle theme on desktop header and mobile drawer; verify styling updates across light/dark surfaces |
| **FR-11** | `localStorage` persistence for language (`portfolio_lang`) and theme (`portfolio_theme`) | Change preferences and reload page to verify state restoration |
| **FR-12** | LinkedIn contact link (`https://www.linkedin.com/in/kuralay-kassym-a35417405`) and privacy statement | Verify external link attributes (`target="_blank" rel="noopener noreferrer"`) and zero published phone/email/address/GPA data |

---

## 5. Development, Verification & InfinityFree Deployment

### Local Development & Verification

```bash
# Install dependencies
npm install

# Run local dev server at http://localhost:3000
npm run dev

# Run TypeScript type check across all components and i18n dictionaries
npm run lint

# Build standalone static bundle into dist/
npm run build

# Preview the static dist/ bundle locally
npm run preview
```

### Static Deployment on InfinityFree

1. Run `npm run build` and confirm `dist/` contains `index.html`, `favicon.svg`, `portrait.jpg`, `projects/`, and `assets/`.
2. Verify `dist/index.html` uses relative `./` paths for CSS, JS, and `./favicon.svg`.
3. Upload the **contents** of `dist/` directly into your InfinityFree site's `htdocs/` directory via File Manager or FTP.
4. Open your domain in a browser and confirm all `#/...` routes, images, `ҚАЗ`/`РУС`/`ENG` localization, light/dark themes, and `ProjectModal` keyboard navigation (`Tab`, `Shift+Tab`, `ESC`).
