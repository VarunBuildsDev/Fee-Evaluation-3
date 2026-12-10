import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateRegisterForm } from '../utils/validation';
import Navbar from '../components/Navbar';
import InputField from '../components/InputField';
import Button from '../components/Button';

const BRANCH_OPTIONS = [
  'B.Tech CSE (AI/ML)',
  'B.Tech CSE (Core)',
  'B.Tech IT',
  'B.Tech ECE',
  'B.Tech Mechanical',
];

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    branch: 'B.Tech CSE (AI/ML)',
    semester: '3',
    rollNo: '',
    password: '',
    confirmPassword: '',
    rememberMe: true,
  });
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
<<<<<<< HEAD
  const [submitting, setSubmitting] = useState(false);
=======
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f

  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setAuthError('');
  };

<<<<<<< HEAD
  const handleSubmit = async (e) => {
=======
  const handleSubmit = (e) => {
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
    e.preventDefault();
    const validationErrors = validateRegisterForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

<<<<<<< HEAD
    setSubmitting(true);
    const result = await register(form);
    setSubmitting(false);

=======
    const result = register(form);
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
    if (!result.ok) {
      setAuthError(result.error);
      return;
    }

    showToast('Registration successful! Welcome to Student Survival Kit.', 'success');
    navigate('/app/dashboard', { replace: true });
  };

  return (
    <div>
      <Navbar />
      <main className="auth-page">
        <section className="card auth-card" style={{ maxWidth: '520px' }}>
          <h1 style={{ fontSize: '1.6rem', marginBottom: '0.35rem' }}>Student Registration</h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem', marginBottom: '1rem' }}>
            Create your demo profile to unlock all 18+ student modules.
          </p>

          <div className="alert alert-warning" style={{ marginBottom: '1.25rem' }}>
            <span>
              <strong>Demo Notice:</strong> Registration data is stored locally in browser <code>localStorage</code> for academic demonstration only—do not use real passwords.
            </span>
          </div>

          {authError && (
            <div className="alert alert-danger" role="alert" style={{ marginBottom: '1rem' }}>
              {authError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <InputField
              label="Full Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Vanshika Verma"
              error={errors.name}
              required
            />

            <InputField
              label="College Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="student@college.edu"
              error={errors.email}
              required
            />

            <div className="grid-2">
              <InputField
                label="Branch"
                name="branch"
                as="select"
                value={form.branch}
                onChange={handleChange}
                options={BRANCH_OPTIONS}
                error={errors.branch}
                required
              />

              <InputField
                label="Semester"
                name="semester"
                as="select"
                value={form.semester}
                onChange={handleChange}
                options={[1, 2, 3, 4, 5, 6, 7, 8].map((s) => ({ value: String(s), label: `Semester ${s}` }))}
                error={errors.semester}
                required
              />
            </div>

            <InputField
              label="Roll Number (Optional)"
              name="rollNo"
              value={form.rollNo}
              onChange={handleChange}
              placeholder="e.g. 24CSE-AIML-019"
            />

            <div className="grid-2">
              <InputField
                label="Password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Min 6 characters"
                error={errors.password}
                required
              />

              <InputField
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter password"
                error={errors.confirmPassword}
                required
              />
            </div>

            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', marginBottom: '1.25rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                name="rememberMe"
                checked={form.rememberMe}
                onChange={handleChange}
              />
              Keep me signed in on this browser
            </label>

<<<<<<< HEAD
            <Button type="submit" fullWidth size="lg" disabled={submitting}>
              {submitting ? 'Creating Account...' : 'Register & Open Dashboard'}
=======
            <Button type="submit" fullWidth size="lg">
              Register & Open Dashboard
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
            </Button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
            Already registered?{' '}
            <Link to="/login" style={{ color: 'var(--color-secondary)', fontWeight: 600 }}>
              Sign in here
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
