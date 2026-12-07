import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import { HomeHeroIllustration, ModuleIcon } from '../components/Icons';

const FEATURE_MODULES = [
  { icon: 'study', title: 'Study Hub & Pomodoro', desc: 'Semester notes, PYQs, YouTube playlists, study planner, timer, and online book search.' },
  { icon: 'attendance', title: 'Attendance Calculator', desc: 'Instant 75% eligibility check, safe-to-miss count, and subject-wise lecture tracker.' },
  { icon: 'cgpa', title: 'CGPA & SGPA Calculator', desc: 'Credit-weighted GPA calculations with clear formula breakdown and saved semesters.' },
  { icon: 'budget', title: 'Budget Calculator', desc: 'Track monthly income, hostel rent, food, travel, and savings with category bars.' },
  { icon: 'food', title: 'Campus Food Guide', desc: 'Browse canteen dishes, affordable picks under ₹80, nearby cafes, and student ratings.' },
  { icon: 'transport', title: 'Transport & Cab Fare', desc: 'College bus schedules, campus shuttles, nearest station info, and cab fare estimator.' },
  { icon: 'events', title: 'Events & Clubs', desc: 'Explore hackathons, technical clubs, and workshops with instant registration forms.' },
  { icon: 'map', title: 'Campus Navigation', desc: 'Interactive CSS Grid campus map with directions, timings, and block facilities.' },
  { icon: 'todo', title: 'To-Do, Notes & Assignments', desc: 'Manage assignments, lecture notes, deadlines, and hostel packing essentials in localStorage.' },
  { icon: 'assistant', title: 'Study Assistant & Weather', desc: 'Quick campus Q&A bot plus Fetch API weather updates with demo fallback support.' },
  { icon: 'github', title: 'GitHub Viewer & Lost/Found', desc: 'Inspect GitHub developer profiles, report lost items, and write campus reviews.' },
  { icon: 'emergency', title: 'Emergency & Fun Corner', desc: 'Quick-copy emergency helplines alongside student quotes, memes, and Web Dev quiz.' },
];

export default function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <main>
        <section className="hero-section">
          <div className="container hero-grid">
            <div>
              <span className="badge badge-primary" style={{ marginBottom: '1rem' }}>
                Everything a Student Needs in One Place.
              </span>
              <h1 className="hero-title">
                Your All-in-One <span className="gradient-text">Student Survival Kit</span>
              </h1>
              <p className="hero-desc">
                Simplify college life from a single dark workspace. Access semester notes, track 75% attendance, compute CGPA, plan your monthly budget, navigate campus, and stay on top of deadlines.
              </p>

              <div className="row-wrap">
                <Link to={isAuthenticated ? '/app/dashboard' : '/register'}>
                  <Button size="lg">
                    {isAuthenticated ? 'Go to Dashboard' : 'Create Student Account'}
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="secondary" size="lg">
                    {isAuthenticated ? 'Switch Account' : 'Demo Student Login'}
                  </Button>
                </Link>
                <a href="#modules">
                  <Button variant="ghost" size="lg">Explore 20+ Modules →</Button>
                </a>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '0.75rem' }}>
              <HomeHeroIllustration />
            </div>
          </div>
        </section>

        <section id="preview" className="home-section">
          <div className="container">
            <div className="section-heading">
              <h2>Interactive Student Dashboard Preview</h2>
              <p>
                Everything important at a glance—synced live across your calculators, planner, and campus tools.
              </p>
            </div>

            <div className="preview-mockup">
              <div className="stats-grid" style={{ marginBottom: '1.25rem' }}>
                <div className="card">
                  <div className="kpi-title">Attendance Status</div>
                  <div className="kpi-value" style={{ color: 'var(--color-success)' }}>80.0%</div>
                  <div className="kpi-subtitle">Can miss 5 classes safely</div>
                </div>
                <div className="card">
                  <div className="kpi-title">Current CGPA</div>
                  <div className="kpi-value">8.56</div>
                  <div className="kpi-subtitle">Across 2 saved semesters</div>
                </div>
                <div className="card">
                  <div className="kpi-title">Monthly Savings</div>
                  <div className="kpi-value">₹3,000</div>
                  <div className="kpi-subtitle">20% of ₹15,000 allowance</div>
                </div>
                <div className="card">
                  <div className="kpi-title">Today’s Weather</div>
                  <div className="kpi-value">24°C</div>
                  <div className="kpi-subtitle">Clear Sky • Campus Ready</div>
                </div>
              </div>

              <div className="row-between" style={{ flexWrap: 'wrap' }}>
                <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem' }}>
                  Ready to try all calculators, Pomodoro timer, and campus guides?
                </span>
                <Link to={isAuthenticated ? '/app/dashboard' : '/login'}>
                  <Button size="sm">Launch Live Dashboard</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="modules" className="home-section" style={{ backgroundColor: 'var(--color-bg-secondary)', borderTop: '1px solid var(--color-divider)' }}>
          <div className="container">
            <div className="section-heading">
              <h2>Everything You Need in College</h2>
              <p>
                Built strictly with semantic HTML5, CSS3, ES6+ JavaScript, React 18, Context API, and React Router.
              </p>
            </div>

            <div className="grid-3">
              {FEATURE_MODULES.map((mod) => (
                <article key={mod.title} className="card card-hover">
                  <div className="module-icon-badge" style={{ marginBottom: '0.75rem' }}>
                    <ModuleIcon name={mod.icon} size={18} />
                  </div>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>{mod.title}</h3>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                    {mod.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
