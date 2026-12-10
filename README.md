# Student Survival Kit
### *"Everything a Student Needs in One Place."*

A complete, responsive, syllabus-aligned React web application built for **B.Tech 3rd Semester Final Project-Based Evaluation-III (Front End Engineering-II)**. Student Survival Kit brings academic calculators, study materials, assignment & exam tracking, personal notes, campus navigation, weather updates, a GitHub profile viewer, and productivity tools into one clean dashboard.

<<<<<<< HEAD
> **MySQL & Demo Authentication Notice:** When running with the Node.js + Express + MySQL 8.0 backend (`backend/`), login, registration, profile, Tasks, Notes, and Study Planner sessions persist in MySQL (`student_survival_kit`). If the backend is offline, the frontend automatically falls back to browser `localStorage` for demonstration. See [SETUP_AND_RUN_GUIDE.md](SETUP_AND_RUN_GUIDE.md), [DBMS_PROJECT_DOCUMENTATION.md](DBMS_PROJECT_DOCUMENTATION.md), and [API_DOCUMENTATION.md](API_DOCUMENTATION.md).
=======
> **Demo Authentication Notice:** Login, registration, and student profile use browser `localStorage` (`JSON.stringify` / `JSON.parse`) for academic frontend demonstration only. Do not store real passwords.
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f

---

## Key Features (22 Integrated Pages & Modules)

1. **Home Page & Interactive Preview:** Hero illustration, tagline *"Everything a Student Needs in One Place."*, KPI preview, module showcase, responsive Navbar & Footer.
2. **Authentication & Student Profile:** Login, Registration, Show/Hide password toggle, controlled form validation, Remember session (`localStorage` / `sessionStorage`), Logout, `ProtectedRoute`, and editable **Student Profile** (`/app/profile`).
3. **Tabbed Student Dashboard (`/app/dashboard`):** Overview KPI cards (memoized via `React.memo`), Daily Motivational Quote, Recently Accessed Modules, Tasks & Assignments overview, Quick Notes creator, Study Progress bar, and All Modules grid.
4. **Study Hub (`/app/study-hub`):** Semester-wise & Subject-wise notes, PYQs, YouTube playlists, free certifications, weekly study planner synced with Dashboard progress, Pomodoro timer (`useRef`), and Open Library REST API book search with debouncing & pagination.
5. **Assignment & Exam Tracker (`/app/assignments`):** Full CRUD via Modal, subject & deadline tracking, automatic **Overdue / Due Today / Upcoming** badges, search, and filters.
6. **Personal Study Notes (`/app/notes`):** Create, edit, delete, pin, and search lecture notes with debouncing and `localStorage` persistence.
7. **To-Do List & Deadlines (`/app/todo`):** Full CRUD for tasks, priority tags, status filtering, and deadline sorting.
8. **Calculators:**
   - **CGPA & SGPA Calculator (`/app/cgpa`):** Credit-weighted SGPA, saved semesters, and cumulative CGPA.
   - **75% Attendance Calculator (`/app/attendance`):** Safe-to-miss count, consecutive classes needed, edge-case validation, and subject-wise quick tracker.
   - **Budget Calculator (`/app/budget`):** Monthly income, hostel rent, food, travel, miscellaneous, savings rate, visual breakdown bars, and quick expense logger.
9. **Campus Life & Support:**
   - **Campus Food Guide (`/app/food-guide`):** Canteen & cafe items, veg filter, student ratings, and CRUD modal.
   - **Transport & Cab Estimator (`/app/transport`):** Sample bus/shuttle schedules, station info, and cab fare estimator.
   - **Events & Clubs (`/app/events` & `/app/events/:eventId`):** Filterable events/clubs, dynamic detail route, and registration modal.
   - **Campus Navigation (`/app/campus-map`):** Interactive CSS Grid campus layout.
   - **Emergency Directory (`/app/emergency`):** Clearly labeled demo helplines with one-click Copy, `tel:`, and CRUD.
   - **Packing Checklist (`/app/packing`), Career Resources (`/app/career`), Lost & Found (`/app/lost-found`), Student Reviews (`/app/reviews`), Fun Corner (`/app/fun`).**
10. **Predefined Study Assistant (`/app/assistant`):** Rule-based JavaScript Q&A chatbot with direct navigation links (no external AI).
11. **Weather Module (`/app/weather`):** OpenWeatherMap Fetch API (`VITE_WEATHER_API_KEY`) with `async/await`, loading/error/retry states, city search, and automatic Demo Fallback Mode.
12. **GitHub Profile Viewer (`/app/github`):** REST Fetch API integration searching GitHub usernames, displaying avatar, bio, followers, repositories, invalid-username 404 error handling, Retry button, Demo Fallback, and progressive "Load More" (`IntersectionObserver`).

---

## Syllabus-Aligned Technology Stack

- **HTML5 & CSS3:** Semantic tags, accessibility (`aria-*`, `role`, `label`), Box Model, Flexbox, CSS Grid, media queries, mobile-first layout, CSS animations/transitions, Light & Dark mode (`[data-theme="dark"]`). *No Tailwind or Bootstrap.*
- **JavaScript (ES6+):** `let`/`const`, arrow functions, destructuring, spread/rest, ES6 modules, Promises, `async`/`await`, Fetch API, `localStorage`, `JSON.stringify`/`JSON.parse`.
- **React 18 & React Router v6:** Functional components, controlled forms, `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`, `React.memo`, Custom Hooks (`useLocalStorage`, `useDebounce`, `useFetch`), Context API (`ThemeContext`, `ToastContext`, `AuthContext`, `StudentDataContext`), `React.lazy` & `Suspense`, nested/dynamic/protected routes.
- **Testing & Deployment:** Jest, React Testing Library, Vite, `.env` environment variables, `vercel.json`, `public/_redirects`.

---

## Folder Structure

```text
student-survival-kit/
<<<<<<< HEAD
├── backend/              # Node.js + Express + MySQL2 REST API (routes, config, middleware)
├── database/             # MySQL 8.0 schema, seed data, views/procedures/triggers & syllabus SQL demos
=======
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
├── public/
│   └── _redirects
├── src/
│   ├── assets/           # Static SVG assets (campus-badge.svg)
│   ├── components/       # Reusable UI (Navbar, Sidebar, Footer, Modal, Tabs, Dropdown, etc.)
│   ├── context/          # ThemeContext, ToastContext, AuthContext, StudentDataContext
│   ├── data/             # Sample campus, study, events, food & transport data
│   ├── hooks/            # useLocalStorage, useDebounce, useFetch
│   ├── pages/            # Home, Login, Register, Profile, Dashboard & all 20+ modules
<<<<<<< HEAD
│   ├── services/         # apiService.js, weatherService.js, githubService.js, studyApiService.js
=======
│   ├── services/         # weatherService.js, githubService.js, studyApiService.js
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
│   ├── styles/           # variables.css, global.css, layout.css, pages.css
│   ├── tests/            # Jest + React Testing Library unit, integration & UI test suites
│   ├── utils/            # calculations.js, validation.js, env.js
│   ├── App.jsx
│   └── main.jsx
├── .env.example
<<<<<<< HEAD
├── API_DOCUMENTATION.md
├── babel.config.cjs
├── DBMS_PROJECT_DOCUMENTATION.md
├── jest.config.cjs
├── package.json
├── PROJECT_GUIDE_AND_VIVA.md
├── SETUP_AND_RUN_GUIDE.md
=======
├── babel.config.cjs
├── jest.config.cjs
├── package.json
├── PROJECT_GUIDE_AND_VIVA.md
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
├── vercel.json
└── vite.config.js
```

---

## Installation & Running Locally

1. Open `student-survival-kit` in **VS Code**.
2. Install dependencies:
   ```bash
   npm install
   ```
3. *(Optional)* Create `.env` from `.env.example` for live OpenWeatherMap weather:
   ```bash
   VITE_WEATHER_API_KEY=your_openweathermap_api_key
   ```
   *(Do NOT commit `.env` to GitHub. `.gitignore` already excludes `.env`.)*
4. Run development server:
   ```bash
   npm run dev
   ```
   - **Demo Login:** `demo@college.edu` / `student123`
5. Run automated tests:
   ```bash
   npm test
   ```
6. Build for production:
   ```bash
   npm run build
   ```

---

## Meaningful Git Commit Suggestions (By Phase)

```bash
git init
git add .
git commit -m "chore: initialize React + Vite + Jest project structure"
git commit -m "feat(phase-1): upgrade AuthContext, StudentProfile, and tabbed Dashboard"
git commit -m "feat(phase-2): add AssignmentTracker, PersonalNotes CRUD, and StudyHub filters"
git commit -m "feat(phase-3): implement CGPA, 75% Attendance, and Budget calculators"
git commit -m "feat(phase-4): add Campus Life guides, Navigation map, and Student Support"
git commit -m "feat(phase-5): integrate GitHub Profile Viewer, Weather API, and Study Assistant"
git commit -m "feat(phase-6): add Modals, Tabs, Dropdowns, Toasts, Pagination, and Debouncing"
git commit -m "test(phase-7): add Jest + RTL unit, integration, and UI tests + React.memo"
git commit -m "docs(phase-8): finalize README, Viva Guide, Vercel and Netlify config"
```

---

## Deployment Instructions (Vercel / Netlify)

### Vercel
1. Push repository to GitHub (ensure `.env` is not tracked).
2. Import repository on [vercel.com](https://vercel.com) → Framework: **Vite**.
3. Build Command: `npm run build` | Output Directory: `dist`.
4. Optional Environment Variable: `VITE_WEATHER_API_KEY`.
5. `vercel.json` handles React Router SPA rewrites automatically.

### Netlify
1. Import repository on [app.netlify.com](https://app.netlify.com).
2. Build Command: `npm run build` | Publish Directory: `dist`.
3. `public/_redirects` (`/* /index.html 200`) ensures nested and dynamic routes work on page refresh.

---

## Screenshots Section

- `[Screenshot 1: Home Page — "Everything a Student Needs in One Place."]`
- `[Screenshot 2: Tabbed Student Dashboard & Profile (Light / Dark Mode)]`
- `[Screenshot 3: Study Hub, Assignment & Exam Tracker & Personal Notes]`
- `[Screenshot 4: CGPA, 75% Attendance & Budget Calculators]`
- `[Screenshot 5: Weather API & GitHub Profile Viewer]`
