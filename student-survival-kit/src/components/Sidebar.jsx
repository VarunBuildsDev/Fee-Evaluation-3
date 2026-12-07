import { NavLink, Link } from 'react-router-dom';
import { GraduationIcon, CloseIcon, ModuleIcon } from './Icons';

const SIDEBAR_GROUPS = [
  {
    title: 'Overview',
    links: [
      { to: '/app/dashboard', label: 'Dashboard', icon: 'dashboard' },
      { to: '/app/profile', label: 'Student Profile', icon: 'profile' },
    ],
  },
  {
    title: 'Academics & Productivity',
    links: [
      { to: '/app/study-hub', label: 'Study Hub', icon: 'study' },
      { to: '/app/assignments', label: 'Assignments & Exams', icon: 'assignments' },
      { to: '/app/todo', label: 'To-Do & Deadlines', icon: 'todo' },
      { to: '/app/notes', label: 'My Notes', icon: 'notes' },
      { to: '/app/attendance', label: 'Attendance Calc', icon: 'attendance' },
      { to: '/app/cgpa', label: 'CGPA Calculator', icon: 'cgpa' },
      { to: '/app/career', label: 'Resume & Career', icon: 'career' },
      { to: '/app/assistant', label: 'Study Assistant', icon: 'assistant' },
    ],
  },
  {
    title: 'Campus & APIs',
    links: [
      { to: '/app/budget', label: 'Budget Calculator', icon: 'budget' },
      { to: '/app/food-guide', label: 'Campus Food Guide', icon: 'food' },
      { to: '/app/transport', label: 'Transport & Cabs', icon: 'transport' },
      { to: '/app/campus-map', label: 'Campus Navigation', icon: 'map' },
      { to: '/app/events', label: 'Events & Clubs', icon: 'events' },
      { to: '/app/weather', label: 'Campus Weather', icon: 'weather' },
      { to: '/app/github', label: 'GitHub Viewer', icon: 'github' },
    ],
  },
  {
    title: 'Student Services',
    links: [
      { to: '/app/packing', label: 'Packing Checklist', icon: 'packing' },
      { to: '/app/lost-found', label: 'Lost & Found', icon: 'search' },
      { to: '/app/reviews', label: 'Student Reviews', icon: 'star' },
      { to: '/app/emergency', label: 'Emergency Contacts', icon: 'emergency' },
      { to: '/app/fun', label: 'Fun Corner', icon: 'fun' },
    ],
  },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} aria-hidden="true" />}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Student modules navigation">
        <div className="sidebar-header">
          <Link to="/" className="brand-link" onClick={onClose}>
            <span className="brand-logo">
              <GraduationIcon size={18} />
            </span>
            <span style={{ fontSize: '0.96rem' }}>Survival Kit</span>
          </Link>
          <button
            type="button"
            className="icon-btn sidebar-close-btn"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="sidebar-nav">
          {SIDEBAR_GROUPS.map((group) => (
            <div key={group.title} className="sidebar-group">
              <div className="sidebar-group-title">{group.title}</div>
              {group.links.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <ModuleIcon name={item.icon} size={16} />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          Everything a Student Needs in One Place.
        </div>
      </aside>
    </>
  );
}
