import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateLoginForm } from '../utils/validation';
import Navbar from '../components/Navbar';
import InputField from '../components/InputField';
import Button from '../components/Button';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '', rememberMe: true });
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
<<<<<<< HEAD
  const [submitting, setSubmitting] = useState(false);
=======
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f

  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = location.state?.from?.pathname || '/app/dashboard';

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setAuthError('');
  };

  const handleFillDemo = () => {
    setForm({ email: 'demo@college.edu', password: 'student123', rememberMe: true });
    setErrors({});
    setAuthError('');
  };

<<<<<<< HEAD
  const handleSubmit = async (e) => {
=======
  const handleSubmit = (e) => {
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
    e.preventDefault();
    const validationErrors = validateLoginForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

<<<<<<< HEAD
    setSubmitting(true);
    const result = await login(form);
    setSubmitting(false);

=======
    const result = login(form);
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
    if (!result.ok) {
      setAuthError(result.error);
      return;
    }

    showToast(`Welcome back, ${result.user.name}!`, 'success');
    navigate(redirectPath, { replace: true });
  };

  return (
    <div>
      <Navbar />
      <main className="auth-page">
        <section className="card auth-card">
          <h1 style={{ fontSize: '1.6rem', marginBottom: '0.35rem' }}>Student Login</h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
            Sign in to access your Student Survival Kit dashboard.
          </p>

          <div className="alert alert-info" style={{ marginBottom: '1.25rem' }}>
            <div>
<<<<<<< HEAD
              <strong>MySQL & Demo Authentication:</strong> Connects to Express + MySQL when running locally, with automatic browser <code>localStorage</code> fallback.
=======
              <strong>Frontend Demo Authentication:</strong> Uses browser <code>localStorage</code> for academic demonstration only—do not enter real passwords.
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
              <div style={{ marginTop: '0.45rem' }}>
                <Button type="button" size="sm" variant="outline" onClick={handleFillDemo}>
                  Use Demo Account (demo@college.edu)
                </Button>
              </div>
            </div>
          </div>

          {authError && (
            <div className="alert alert-danger" role="alert" style={{ marginBottom: '1rem' }}>
              {authError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <InputField
              label="College Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@college.edu"
              error={errors.email}
              required
            />

            <InputField
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              error={errors.password}
              required
            />

            <div className="row-between" style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={form.rememberMe}
                  onChange={handleChange}
                />
                Remember login session (localStorage)
              </label>
            </div>

<<<<<<< HEAD
            <Button type="submit" fullWidth size="lg" disabled={submitting}>
              {submitting ? 'Signing In...' : 'Login to Dashboard'}
=======
            <Button type="submit" fullWidth size="lg">
              Login to Dashboard
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
            </Button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
            New student?{' '}
            <Link to="/register" style={{ color: 'var(--color-secondary)', fontWeight: 600 }}>
              Create an account
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
