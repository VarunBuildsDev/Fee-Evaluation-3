# Student Survival Kit — Evaluation-III Guide, Architecture & Viva Q&A

**Tagline:** *"Everything a Student Needs in One Place."*

---

## 1. Evaluation-III Rubric Alignment

| Evaluation Component | Marks | How This Project Satisfies It |
| :--- | :---: | :--- |
| **UI Design, Responsive Styling & Core JS** | **8** | Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), pure CSS3 (Flexbox, Grid, Box Model, media queries, transitions, dark mode), ES6+ modules, Promises, `async`/`await`. |
| **React Architecture, Components, Routing & State** | **10** | Modular `components/`, `pages/`, `context/`, `hooks/`, `services/`, `utils/`, `assets/`, `styles/`, `tests/`. Controlled forms, Context API (`AuthContext`, `StudentDataContext`, `ThemeContext`, `ToastContext`), React Router nested/dynamic/protected routes. |
| **REST API Integration & Async Workflows** | **5** | OpenWeatherMap API (`weatherService.js`), GitHub REST API (`githubService.js`), Open Library API (`studyApiService.js`) with loading, success, empty, error states, `AbortController`, Retry, and demo fallback. |
| **Testing, Code Quality, GitHub & Deployment** | **7** | 8 Jest + React Testing Library test suites (unit, integration, UI), `React.memo`, `useMemo`, `useCallback`, `React.lazy()` + `Suspense`, `.env.example`, `vercel.json`, `public/_redirects`. |
| **Individual Technical Viva & Presentation** | **10** | Clean beginner-friendly code, clear logical workflow from Home → Login/Profile → Tabbed Dashboard → Modules, plus full viva explanations below. |

---

## 2. Syllabus Topic-to-Feature Mapping (Lectures 61–84 Included)

| Concept | File / Module | Why & How Used |
| :--- | :--- | :--- |
| **Modal** | `Modal.jsx`, `AssignmentTrackerPage.jsx`, `NotesPage.jsx`, `TodoListPage.jsx`, `EventsClubsPage.jsx` | Add/edit forms with `Escape` key closing, backdrop click, and `useRef` focus management. |
| **Tabs** | `Tabs.jsx`, `DashboardPage.jsx`, `StudyHubPage.jsx`, `CampusFoodGuidePage.jsx`, `CareerResourcesPage.jsx` | Organizes dense views into clean sections without page reloads. |
| **Dropdowns** | `Dropdown.jsx`, `AppLayout.jsx` | Topbar student account menu with click-outside closing via `useRef` + `useEffect`. |
| **Toast Notifications** | `ToastContext.jsx`, `ToastNotification.jsx` | Non-blocking success/error/info feedback after CRUD, login, copy, and profile updates. |
| **Search, Filter & Sort** | `StudyHubPage.jsx`, `AssignmentTrackerPage.jsx`, `NotesPage.jsx`, `CampusFoodGuidePage.jsx`, `StudentReviewsPage.jsx` | Multi-criteria filtering (semester, subject, status, category) + sorting inside `useMemo`. |
| **Debouncing** | `useDebounce.js`, `StudyHubPage.jsx`, `NotesPage.jsx`, `AssignmentTrackerPage.jsx`, `LostFoundPage.jsx` | Waits 250–450ms after typing stops before filtering or firing API calls. |
| **Pagination & Progressive Loading** | `Pagination.jsx`, `StudyHubPage.jsx`, `StudentReviewsPage.jsx`, `GitHubViewerPage.jsx` | Page-by-page navigation for notes/reviews/books, plus `IntersectionObserver` / "Load More" for GitHub repos. |
| **CRUD Operations** | `StudentDataContext.jsx`, `AssignmentTrackerPage.jsx`, `NotesPage.jsx`, `TodoListPage.jsx`, `LostFoundPage.jsx`, `StudentReviewsPage.jsx` | Complete Create, Read, Update, Delete workflows persisted in `localStorage`. |
| **REST API + Retry + Error Handling** | `GitHubViewerPage.jsx`, `WeatherPage.jsx`, `StudyHubPage.jsx` | `fetch()` + `async`/`await` + `AbortController` + loading spinner + error banner + Retry button. |
| **Memoization & Re-render Optimization** | `DashboardCard.jsx` (`React.memo`), `StudentDataContext.jsx` (`useMemo`, `useCallback`), `StudyHubPage.jsx` | Prevents unnecessary re-renders of KPI cards and caches expensive filtered/calculated arrays. |
| **Lazy Loading & Code Splitting** | `src/App.jsx` (`React.lazy` + `Suspense`) | Splits all 21 authenticated module pages into separate JS bundles loaded on demand. |

---

## 3. Explanation of Key Technical Building Blocks

- **Components (`src/components/`):** Reusable building blocks (`Button`, `InputField`, `DashboardCard`, `Modal`, `Tabs`, `Dropdown`, `SearchBar`, `Pagination`, `LoadingSpinner`, `ToastNotification`, `ProtectedRoute`, `Navbar`, `Sidebar`, `Footer`, `AppLayout`) keep UI consistent and avoid duplicate code.
- **React Hooks Used:**
  - `useState`: Form inputs, active tabs, modal open/close, quiz state.
  - `useEffect`: Pomodoro interval, click-outside listener, `IntersectionObserver`, API fetches with `AbortController` cleanup, recent module tracking.
  - `useRef`: Pomodoro timer ID (`intervalRef`), search focus (`inputRef`), dropdown outside-click detection (`wrapperRef`), modal close focus, chat auto-scroll (`endRef`).
  - `useMemo`: Filtered/sorted lists, SGPA/CGPA/Attendance/Budget math, Dashboard KPI `computedStats`.
  - `useCallback`: Stable CRUD handlers in `StudentDataContext`, `AuthContext` (`login`, `register`, `updateProfile`, `logout`), `ToastContext` (`showToast`), and `retry` handlers.
  - Custom Hooks: `useLocalStorage`, `useDebounce`, `useFetch`.
- **Context API:** Avoids prop drilling for Authentication (`AuthContext`), Theme (`ThemeContext`), Toasts (`ToastContext`), and Global Student Productivity Data (`StudentDataContext`).
- **React Router v6:** Nested routes via `<Route path="/app" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>` + `<Outlet />`, dynamic route `/app/events/:eventId` read with `useParams()`, and 404 wildcard `*`.
- **LocalStorage:** Uses `JSON.stringify()` on writes and `JSON.parse()` inside `try/catch` on reads for user demo sessions, to-dos, assignments, notes, budgets, packing items, lost & found posts, and reviews.

---

## 4. Important Technical Viva Questions & Answers

1. **Q: How is `StudentDataContext` structured and why did you wrap its functions in `useCallback`?**
   - **A:** `StudentDataContext` stores shared student state (`todos`, `assignments`, `notes`, `studySessions`, `attendanceSummary`, `semesters`, `budget`) in `localStorage` and computes live `computedStats` using `useMemo`. Wrapping CRUD functions in `useCallback` keeps function references stable across renders so child components don't re-render unnecessarily.
2. **Q: How did you optimize component re-renders?**
   - **A:** By memoizing `DashboardCard` with `React.memo`, memoizing derived totals and filtered lists with `useMemo`, stabilizing callbacks with `useCallback`, and lazy-loading pages with `React.lazy()`.
3. **Q: How does the GitHub Profile Viewer handle invalid usernames and API rate limits?**
   - **A:** `fetchGitHubProfile` checks `response.status`. A `404` throws `"GitHub user ... was not found"`, `403` warns about API rate limits, and the UI displays an error banner with both **Retry** and **Load Demo Fallback** buttons.
4. **Q: How does `AssignmentTrackerPage` detect overdue assignments?**
   - **A:** It compares `item.deadline < todayStr` (ISO `YYYY-MM-DD` strings compare lexicographically) for items where `!item.completed`, rendering a red `Overdue!` badge and highlighting the card.
5. **Q: Why do you use `AbortController` in `useFetch` and `GitHubViewerPage`?**
   - **A:** If the user types a new query or leaves the page before a `fetch()` finishes, `controller.abort()` in the `useEffect` cleanup cancels the in-flight request and avoids updating state on an unmounted component.
6. **Q: What is the difference between `ProtectedRoute` and a normal `<Route>`?**
   - **A:** `ProtectedRoute` reads `isAuthenticated` from `AuthContext`. If false, it returns `<Navigate to="/login" state={{ from: location }} replace />` so unauthenticated visitors cannot view `/app/*` pages.
7. **Q: How does `React.lazy()` + `<Suspense>` work in `App.jsx`?**
   - **A:** `React.lazy(() => import('./pages/...'))` tells Vite to split each page into a separate chunk. `<Suspense fallback={<LoadingSpinner fullPage />}>` shows a spinner while the chunk downloads.
8. **Q: How do you test React components that use Context, Router, and `fetch()` in Jest?**
   - **A:** We wrap components in `MemoryRouter` and Context providers inside test helpers, simulate user actions with `@testing-library/user-event`, query accessible roles with `screen.getByRole`/`getByLabelText`, and mock `global.fetch` with `jest.fn()`.
