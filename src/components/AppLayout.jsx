import { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { useStudentData } from '../context/StudentDataContext';
import Sidebar from './Sidebar';
import Footer from './Footer';
import Dropdown from './Dropdown';
import Button from './Button';
import { MenuIcon, SunIcon, MoonIcon } from './Icons';

const ROUTE_META = {
  '/app/dashboard': { title: 'Student Dashboard', icon: 'dashboard' },
  '/app/profile': { title: 'Student Profile', icon: 'profile' },
  '/app/study-hub': { title: 'Study Hub & Pomodoro', icon: 'study' },
  '/app/assignments': { title: 'Assignments & Exams Tracker', icon: 'assignments' },
  '/app/notes': { title: 'Personal Study Notes', icon: 'notes' },
  '/app/budget': { title: 'Monthly Budget Calculator', icon: 'budget' },
  '/app/food-guide': { title: 'Campus Food Guide', icon: 'food' },
  '/app/transport': { title: 'Transport & Cab Estimator', icon: 'transport' },
  '/app/events': { title: 'Events & Technical Clubs', icon: 'events' },
  '/app/emergency': { title: 'Emergency Contacts', icon: 'emergency' },
  '/app/campus-map': { title: 'Campus Navigation Map', icon: 'map' },
  '/app/cgpa': { title: 'CGPA & SGPA Calculator', icon: 'cgpa' },
  '/app/attendance': { title: 'Attendance Calculator (75%)', icon: 'attendance' },
  '/app/todo': { title: 'To-Do & Deadlines', icon: 'todo' },
  '/app/packing': { title: 'Hostel Packing Checklist', icon: 'packing' },
  '/app/career': { title: 'Resume & Career Resources', icon: 'career' },
  '/app/assistant': { title: 'Student Study Assistant', icon: 'assistant' },
  '/app/weather': { title: 'Campus Weather', icon: 'weather' },
  '/app/github': { title: 'GitHub Profile Viewer', icon: 'github' },
  '/app/lost-found': { title: 'Lost & Found Board', icon: 'search' },
  '/app/reviews': { title: 'Student Reviews', icon: 'star' },
  '/app/fun': { title: 'Fun Corner', icon: 'fun' },
};

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const { recordModuleVisit } = useStudentData();
  const navigate = useNavigate();
  const location = useLocation();

  const matchedMeta = ROUTE_META[location.pathname];
  const pageTitle =
    matchedMeta?.title ||
    (location.pathname.startsWith('/app/events/') ? 'Event Details' : 'Student Portal');

  useEffect(() => {
    if (matchedMeta && location.pathname !== '/app/dashboard') {
      recordModuleVisit({
        path: location.pathname,
        label: matchedMeta.title,
        icon: matchedMeta.icon,
      });
    }
  }, [location.pathname, matchedMeta, recordModuleVisit]);

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully.', 'info');
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="app-main-area">
        <header className="app-topbar">
          <div className="app-topbar-left">
            <button
              type="button"
              className="icon-btn topbar-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation sidebar"
            >
              <MenuIcon />
            </button>
            <h2 className="app-topbar-title">{pageTitle}</h2>
          </div>

          <div className="navbar-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title="Toggle theme"
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>

            <Dropdown
              trigger={
                <Button variant="secondary" size="sm">
                  {user?.name?.split(' ')[0] || 'Student'} ▾
                </Button>
              }
              items={[
                { label: 'My Student Profile', onClick: () => navigate('/app/profile') },
                { label: 'Study Hub', onClick: () => navigate('/app/study-hub') },
                { label: 'GitHub Viewer', onClick: () => navigate('/app/github') },
                { label: 'Emergency Info', onClick: () => navigate('/app/emergency') },
                { label: 'Logout', danger: true, onClick: handleLogout },
              ]}
            />
          </div>
        </header>

        <main className="app-content">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}
