import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { GraduationIcon, SunIcon, MoonIcon, MenuIcon, CloseIcon } from './Icons';
import Button from './Button';

export default function Navbar() {
  const { isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-link">
          <span className="brand-logo">
            <GraduationIcon />
          </span>
          <span>Student Survival Kit</span>
        </Link>

        <nav className="navbar-links" aria-label="Main navigation">
          <NavLink to="/" end className="navbar-link">
            Home
          </NavLink>
          <a href="#modules" className="navbar-link">
            Modules
          </a>
          <a href="#preview" className="navbar-link">
            Preview
          </a>
          {isAuthenticated ? (
            <NavLink to="/app/dashboard" className="navbar-link">
              Dashboard
            </NavLink>
          ) : (
            <NavLink to="/login" className="navbar-link">
              Login
            </NavLink>
          )}
        </nav>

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

          <Link to={isAuthenticated ? '/app/dashboard' : '/register'} className="navbar-links" style={{ display: 'inline-flex' }}>
            <Button size="sm">{isAuthenticated ? 'Open Dashboard' : 'Get Started'}</Button>
          </Link>

          <button
            type="button"
            className="icon-btn mobile-menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu-panel">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <a href="#modules" onClick={() => setMenuOpen(false)}>
            All Modules
          </a>
          {isAuthenticated ? (
            <Link to="/app/dashboard" onClick={() => setMenuOpen(false)}>
              Student Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)}>
                Login
              </Link>
              <Link to="/register" onClick={() => setMenuOpen(false)}>
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
