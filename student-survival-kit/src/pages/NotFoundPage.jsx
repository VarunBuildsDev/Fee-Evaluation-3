import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';

export default function NotFoundPage() {
  const { isAuthenticated } = useAuth();

  return (
    <main className="auth-page">
      <section className="card" style={{ maxWidth: '480px', textAlign: 'center', padding: '2.5rem 2rem' }}>
        <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--color-secondary)' }}>404</div>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Page Not Found</h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
          The campus route you tried to open does not exist or may have moved.
        </p>
        <div className="row-wrap" style={{ justifyContent: 'center' }}>
          <Link to={isAuthenticated ? '/app/dashboard' : '/'}>
            <Button>{isAuthenticated ? 'Back to Dashboard' : 'Back to Home'}</Button>
          </Link>
          <Link to="/app/study-hub">
            <Button variant="secondary">Open Study Hub</Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
