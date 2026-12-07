import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4 style={{ marginBottom: '0.5rem' }}>Student Survival Kit</h4>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem', maxWidth: '380px' }}>
              Everything a Student Needs in One Place. Built with semantic HTML5, CSS3, ES6+ JavaScript, React 18, and React Router for 3rd-Semester Evaluation-III.
            </p>
          </div>
          <div>
            <div className="footer-title">Quick Links</div>
            <ul className="footer-links">
              <li><Link to="/app/dashboard">Dashboard</Link></li>
              <li><Link to="/app/study-hub">Study Hub</Link></li>
              <li><Link to="/app/attendance">Attendance Calculator</Link></li>
              <li><Link to="/app/cgpa">CGPA Calculator</Link></li>
            </ul>
          </div>
          <div>
            <div className="footer-title">Campus Essentials</div>
            <ul className="footer-links">
              <li><Link to="/app/budget">Budget Calculator</Link></li>
              <li><Link to="/app/emergency">Emergency Contacts</Link></li>
              <li><Link to="/app/weather">Weather & Tips</Link></li>
              <li><Link to="/app/assistant">Study Assistant</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Student Survival Kit • Frontend Demo Project</span>
          <span>Data stored locally in browser localStorage</span>
        </div>
      </div>
    </footer>
  );
}
