import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useStudentData } from '../context/StudentDataContext';
import { useToast } from '../context/ToastContext';
import { useFetch } from '../hooks/useFetch';
import { fetchWeatherByCity } from '../services/weatherService';
import { EVENTS_AND_CLUBS, FUN_QUOTES } from '../data/campusData';
import { ModuleIcon } from '../components/Icons';
import DashboardCard from '../components/DashboardCard';
import Button from '../components/Button';
import Tabs from '../components/Tabs';

const DASHBOARD_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'tasks', label: 'Tasks & Assignments' },
  { id: 'notes', label: 'Quick Notes & Progress' },
  { id: 'modules', label: 'All Modules' },
];

const QUICK_MODULES = [
  { to: '/app/study-hub', icon: 'study', label: 'Study Hub', desc: 'Notes, PYQs & Pomodoro' },
  { to: '/app/assignments', icon: 'assignments', label: 'Assignments', desc: 'Deadlines & exam tracker' },
  { to: '/app/notes', icon: 'notes', label: 'My Notes', desc: 'Create & search notes' },
  { to: '/app/attendance', icon: 'attendance', label: 'Attendance', desc: '75% safe calculator' },
  { to: '/app/cgpa', icon: 'cgpa', label: 'CGPA Calc', desc: 'SGPA & cumulative GPA' },
  { to: '/app/budget', icon: 'budget', label: 'Budget', desc: 'Expenses & savings' },
  { to: '/app/food-guide', icon: 'food', label: 'Food Guide', desc: 'Canteen & cafes' },
  { to: '/app/transport', icon: 'transport', label: 'Transport', desc: 'Bus & cab estimator' },
  { to: '/app/campus-map', icon: 'map', label: 'Campus Map', desc: 'Blocks & library' },
  { to: '/app/events', icon: 'events', label: 'Events', desc: 'Hackathons & clubs' },
  { to: '/app/todo', icon: 'todo', label: 'To-Do List', desc: 'Tasks & deadlines' },
  { to: '/app/packing', icon: 'packing', label: 'Packing List', desc: 'Hostel checklist' },
  { to: '/app/career', icon: 'career', label: 'Career Hub', desc: 'Resume & internships' },
  { to: '/app/assistant', icon: 'assistant', label: 'Study Bot', desc: 'Quick campus Q&A' },
  { to: '/app/weather', icon: 'weather', label: 'Weather', desc: 'Campus forecast' },
  { to: '/app/github', icon: 'github', label: 'GitHub Viewer', desc: 'Search developer profiles' },
  { to: '/app/lost-found', icon: 'search', label: 'Lost & Found', desc: 'Report campus items' },
  { to: '/app/reviews', icon: 'star', label: 'Reviews', desc: 'Rate campus spots' },
  { to: '/app/emergency', icon: 'emergency', label: 'Emergency', desc: 'Helplines & medical' },
  { to: '/app/fun', icon: 'fun', label: 'Fun Corner', desc: 'Memes, quotes & quiz' },
  { to: '/app/profile', icon: 'profile', label: 'Profile', desc: 'Student account details' },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const {
    todos,
    toggleTodo,
    assignments,
    toggleAssignmentStatus,
    notes,
    addNote,
    recentModules,
    computedStats,
  } = useStudentData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [quickNoteTitle, setQuickNoteTitle] = useState('');
  const [quickNoteContent, setQuickNoteContent] = useState('');

  const { data: weather, loading: weatherLoading } = useFetch(
    (signal) => fetchWeatherByCity('Delhi', signal),
    []
  );

  const todayStr = new Date().toISOString().slice(0, 10);
  const todaysTasks = useMemo(
    () => todos.filter((t) => !t.completed || t.deadline === todayStr).slice(0, 4),
    [todos, todayStr]
  );
  const upcomingEvents = useMemo(
    () => EVENTS_AND_CLUBS.filter((e) => e.category !== 'Club').slice(0, 3),
    []
  );
  const topNotes = useMemo(
    () => [...notes].sort((a, b) => Number(b.pinned) - Number(a.pinned)).slice(0, 3),
    [notes]
  );
  const currentQuote = FUN_QUOTES[quoteIdx];

  const handleSaveQuickNote = (e) => {
    e.preventDefault();
    if (!quickNoteTitle.trim() || !quickNoteContent.trim()) {
      showToast('Enter both a note title and content.', 'error');
      return;
    }
    addNote({
      title: quickNoteTitle.trim(),
      subject: 'Quick Note',
      content: quickNoteContent.trim(),
      pinned: true,
    });
    setQuickNoteTitle('');
    setQuickNoteContent('');
    showToast('Quick note saved to My Notes!', 'success');
  };

  return (
    <div className="stack-md">
      <section className="dashboard-welcome">
        <div>
          <span className="badge badge-primary" style={{ marginBottom: '0.55rem' }}>
            {user?.branch} • Semester {user?.semester} • {user?.rollNo}
          </span>
          <h1>Welcome back, {user?.name}!</h1>
          <p>Everything a Student Needs in One Place — synced live with your college life.</p>
        </div>
        <div className="row-wrap">
          <Link to="/app/study-hub">
            <Button variant="secondary" size="sm">Start Pomodoro</Button>
          </Link>
          <Link to="/app/assignments">
            <Button variant="secondary" size="sm">Assignments ({computedStats.pendingAssignments})</Button>
          </Link>
          <Link to="/app/emergency">
            <Button variant="danger" size="sm">Emergency Help</Button>
          </Link>
        </div>
      </section>

      <Tabs tabs={DASHBOARD_TABS} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === 'overview' && (
        <div className="stack-md">
          <section className="stats-grid" aria-label="Key student metrics">
            <DashboardCard
              title="Attendance"
              value={`${computedStats.attendancePercentage}%`}
              subtitle={computedStats.attendanceSafe ? 'Above 75% safe threshold' : 'Needs attention (<75%)'}
              badge={computedStats.attendanceSafe ? 'Safe' : 'Low'}
              badgeType={computedStats.attendanceSafe ? 'success' : 'danger'}
              icon={<ModuleIcon name="attendance" size={18} />}
              onClick={() => navigate('/app/attendance')}
            />
            <DashboardCard
              title="Current CGPA"
              value={computedStats.cgpa.toFixed(2)}
              subtitle="Out of 10.00 scale"
              badge="Synced"
              badgeType="primary"
              icon={<ModuleIcon name="cgpa" size={18} />}
              onClick={() => navigate('/app/cgpa')}
            />
            <DashboardCard
              title="Tasks & Assignments"
              value={`${computedStats.completedTasks} Done`}
              subtitle={`${computedStats.pendingAssignments} assignments • ${computedStats.overdueAssignments} overdue`}
              badge={computedStats.overdueAssignments > 0 ? 'Overdue' : 'On Track'}
              badgeType={computedStats.overdueAssignments > 0 ? 'danger' : 'success'}
              icon={<ModuleIcon name="assignments" size={18} />}
              onClick={() => navigate('/app/assignments')}
            />
            <DashboardCard
              title="Campus Weather"
              value={weatherLoading ? '...' : `${weather?.temp ?? 24}°C`}
              subtitle={weatherLoading ? 'Fetching forecast...' : `${weather?.city || 'Delhi'} • ${weather?.condition || 'Clear'}`}
              badge={weather?.isDemo ? 'Demo' : 'Live'}
              badgeType="info"
              icon={<ModuleIcon name="weather" size={18} />}
              onClick={() => navigate('/app/weather')}
            />
          </section>

          <section className="grid-2">
            <article className="card stack-sm" style={{ backgroundColor: 'var(--color-surface-alt)' }}>
              <div className="row-between">
                <span className="badge badge-primary">Daily Motivational Quote</span>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setQuoteIdx((prev) => (prev + 1) % FUN_QUOTES.length)}
                >
                  Next Quote
                </Button>
              </div>
              <blockquote style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-heading)' }}>
                “{currentQuote.text}”
              </blockquote>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                — {currentQuote.author}
              </span>
            </article>

            <article className="card stack-sm">
              <div className="row-between">
                <h3>Recently Accessed Modules</h3>
                <span className="badge badge-neutral">History</span>
              </div>
              {recentModules.length === 0 ? (
                <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>
                  Open any module from the sidebar to see quick shortcuts here.
                </p>
              ) : (
                <div className="row-wrap">
                  {recentModules.map((mod) => (
                    <Link key={mod.path} to={mod.path}>
                      <Button size="sm" variant="secondary">
                        <ModuleIcon name={mod.icon} size={14} /> {mod.label}
                      </Button>
                    </Link>
                  ))}
                </div>
              )}
              <div style={{ marginTop: 'auto', paddingTop: '0.4rem' }}>
                <div className="row-between" style={{ fontSize: '0.84rem', marginBottom: '0.25rem' }}>
                  <span>Weekly Study Progress</span>
                  <strong>{computedStats.studyProgressPercent}% ({computedStats.completedStudySessions}/{computedStats.totalStudySessions})</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${computedStats.studyProgressPercent}%` }} />
                </div>
              </div>
            </article>
          </section>

          <section className="grid-2">
            <article className="card">
              <div className="row-between" style={{ marginBottom: '1rem' }}>
                <div>
                  <h3>Upcoming Campus Events</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    Workshops, hackathons & fests
                  </p>
                </div>
                <Link to="/app/events">
                  <Button size="sm" variant="secondary">View All</Button>
                </Link>
              </div>

              <div className="stack-sm">
                {upcomingEvents.map((evt) => (
                  <Link
                    key={evt.id}
                    to={`/app/events/${evt.id}`}
                    style={{
                      padding: '0.75rem 0.9rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--color-border)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.75rem',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{evt.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                        {evt.date} • {evt.venue}
                      </div>
                    </div>
                    <span className="badge badge-info">{evt.category}</span>
                  </Link>
                ))}
              </div>
            </article>

            <article className="card">
              <div className="row-between" style={{ marginBottom: '1rem' }}>
                <div>
                  <h3>Monthly Budget Snapshot</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    Synced from Budget Calculator
                  </p>
                </div>
                <Link to="/app/budget">
                  <Button size="sm" variant="secondary">Open Budget</Button>
                </Link>
              </div>
              <div className="kpi-value" style={{ color: computedStats.monthlySavings >= 0 ? 'var(--color-success)' : 'var(--color-danger)' }}>
                ₹{computedStats.monthlySavings.toLocaleString('en-IN')}
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', marginTop: '0.35rem' }}>
                {computedStats.monthlySavings >= 0 ? 'Remaining monthly savings after rent, food & travel.' : 'Expenses exceed monthly allowance.'}
              </p>
            </article>
          </section>
        </div>
      )}

      {activeTab === 'tasks' && (
        <section className="grid-2">
          <article className="card">
            <div className="row-between" style={{ marginBottom: '1rem' }}>
              <div>
                <h3>Today’s To-Do Tasks</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                  {computedStats.completedTasks} completed • {computedStats.pendingTasks} pending
                </p>
              </div>
              <Link to="/app/todo">
                <Button size="sm" variant="secondary">Manage All</Button>
              </Link>
            </div>

            {todaysTasks.length === 0 ? (
              <div className="empty-state">All tasks completed! Great job.</div>
            ) : (
              <div className="stack-sm">
                {todaysTasks.map((task) => (
                  <label
                    key={task.id}
                    className="row-between"
                    style={{
                      padding: '0.7rem 0.85rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--color-border)',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTodo(task.id)}
                      />
                      <span
                        style={{
                          textDecoration: task.completed ? 'line-through' : 'none',
                          color: task.completed ? 'var(--color-text-muted)' : 'var(--color-text)',
                          fontSize: '0.9rem',
                          fontWeight: 500,
                        }}
                      >
                        {task.title}
                      </span>
                    </span>
                    <span className={`badge badge-${task.priority === 'High' ? 'danger' : 'primary'}`}>
                      {task.deadline}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </article>

          <article className="card">
            <div className="row-between" style={{ marginBottom: '1rem' }}>
              <div>
                <h3>Assignments & Exams</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                  {computedStats.pendingAssignments} pending • {computedStats.overdueAssignments} overdue
                </p>
              </div>
              <Link to="/app/assignments">
                <Button size="sm" variant="secondary">Open Tracker</Button>
              </Link>
            </div>

            <div className="stack-sm">
              {assignments.slice(0, 4).map((item) => {
                const isOverdue = !item.completed && item.deadline < todayStr;
                return (
                  <label
                    key={item.id}
                    className="row-between"
                    style={{
                      padding: '0.7rem 0.85rem',
                      borderRadius: 'var(--radius-md)',
                      border: `1px solid ${isOverdue ? 'var(--color-danger-btn-border)' : 'var(--color-border)'}`,
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <input
                        type="checkbox"
                        checked={item.completed}
                        onChange={() => toggleAssignmentStatus(item.id)}
                      />
                      <span>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem', textDecoration: item.completed ? 'line-through' : 'none' }}>
                          {item.title}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                          {item.subject} • Due {item.deadline}
                        </div>
                      </span>
                    </span>
                    <span className={`badge ${item.completed ? 'badge-success' : isOverdue ? 'badge-danger' : 'badge-warning'}`}>
                      {item.completed ? 'Done' : isOverdue ? 'Overdue' : item.type}
                    </span>
                  </label>
                );
              })}
            </div>
          </article>
        </section>
      )}

      {activeTab === 'notes' && (
        <section className="grid-2">
          <form className="card" onSubmit={handleSaveQuickNote}>
            <h3 style={{ marginBottom: '0.75rem' }}>Add a Quick Note</h3>
            <div className="form-group">
              <label htmlFor="quick-note-title" className="form-label">Note Title</label>
              <input
                id="quick-note-title"
                type="text"
                className="form-control"
                value={quickNoteTitle}
                onChange={(e) => setQuickNoteTitle(e.target.value)}
                placeholder="e.g. React Viva Key Points"
              />
            </div>
            <div className="form-group">
              <label htmlFor="quick-note-body" className="form-label">Content</label>
              <textarea
                id="quick-note-body"
                className="form-control"
                value={quickNoteContent}
                onChange={(e) => setQuickNoteContent(e.target.value)}
                placeholder="Write a quick reminder or study formula..."
              />
            </div>
            <Button type="submit" fullWidth>Save Quick Note</Button>
          </form>

          <article className="card stack-sm">
            <div className="row-between">
              <div>
                <h3>Pinned & Recent Notes ({notes.length})</h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>
                  Study Progress: {computedStats.studyProgressPercent}% completed
                </p>
              </div>
              <Link to="/app/notes">
                <Button size="sm" variant="secondary">All Notes</Button>
              </Link>
            </div>

            {topNotes.map((n) => (
              <div
                key={n.id}
                style={{
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div className="row-between">
                  <strong>{n.pinned ? 'Pinned: ' : ''}{n.title}</strong>
                  <span className="badge badge-info">{n.subject}</span>
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--color-text-secondary)', marginTop: '0.3rem' }}>
                  {n.content}
                </p>
              </div>
            ))}
          </article>
        </section>
      )}

      {activeTab === 'modules' && (
        <section>
          <div className="grid-4">
            {QUICK_MODULES.map((mod) => (
              <Link key={mod.to} to={mod.to} className="quick-module-tile">
                <span className="module-icon-badge">
                  <ModuleIcon name={mod.icon} size={17} />
                </span>
                <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-heading)' }}>{mod.label}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{mod.desc}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
