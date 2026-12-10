import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useStudentData } from '../context/StudentDataContext';
import { useToast } from '../context/ToastContext';
import campusBadge from '../assets/campus-badge.svg';
import { ModuleIcon } from '../components/Icons';
import InputField from '../components/InputField';
import Button from '../components/Button';
import DashboardCard from '../components/DashboardCard';

const BRANCH_OPTIONS = [
  'B.Tech CSE (AI/ML)',
  'B.Tech CSE (Core)',
  'B.Tech IT',
  'B.Tech ECE',
  'B.Tech Mechanical',
];

export default function StudentProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const { computedStats } = useStudentData();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: user?.name || '',
    branch: user?.branch || 'B.Tech CSE (AI/ML)',
    semester: String(user?.semester || 3),
    rollNo: user?.rollNo || '',
    goal: user?.goal || '',
  });
  const [errors, setErrors] = useState({});

  const initials = (user?.name || 'ST')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

<<<<<<< HEAD
  const handleSubmit = async (e) => {
=======
  const handleSubmit = (e) => {
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }
    if (!form.rollNo.trim()) {
      nextErrors.rollNo = 'Roll number is required.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

<<<<<<< HEAD
    const result = await updateProfile(form);
    if (result && !result.ok) {
      showToast(result.error || 'Could not update profile.', 'error');
      return;
    }
    showToast(
      result?.mode === 'mysql'
        ? 'Student profile updated in MySQL!'
        : 'Student profile updated and saved to localStorage!',
      'success'
    );
=======
    updateProfile(form);
    showToast('Student profile updated and saved to localStorage!', 'success');
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
  };

  return (
    <div className="stack-md">
      <section className="card row-between" style={{ flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="profile-avatar" aria-hidden="true">
            {initials}
          </div>
          <div>
            <div className="row-wrap">
              <h1 style={{ fontSize: '1.45rem' }}>{user?.name}</h1>
              <img src={campusBadge} alt="Student Survival Kit badge" width="24" height="24" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem' }}>
              {user?.email} • {user?.branch} • Semester {user?.semester}
            </p>
            <span className="badge badge-primary" style={{ marginTop: '0.35rem' }}>
              Roll No: {user?.rollNo}
            </span>
          </div>
        </div>

        <Button variant="danger" size="sm" onClick={logout}>
          Logout Session
        </Button>
      </section>

      <section className="stats-grid" aria-label="Student academic summary">
        <DashboardCard
          title="Attendance"
          value={`${computedStats.attendancePercentage}%`}
          subtitle={computedStats.attendanceSafe ? 'Eligible (≥75%)' : 'Needs attention'}
          badgeType={computedStats.attendanceSafe ? 'success' : 'danger'}
          badge={computedStats.attendanceSafe ? 'Safe' : 'Low'}
          icon={<ModuleIcon name="attendance" size={18} />}
        />
        <DashboardCard
          title="Current CGPA"
          value={computedStats.cgpa.toFixed(2)}
          subtitle="Cumulative GPA"
          badge="Synced"
          badgeType="primary"
          icon={<ModuleIcon name="cgpa" size={18} />}
        />
        <DashboardCard
          title="Tasks Completed"
          value={`${computedStats.completedTasks}`}
          subtitle={`${computedStats.pendingTasks} pending`}
          badge="To-Do"
          badgeType="info"
          icon={<ModuleIcon name="todo" size={18} />}
        />
        <DashboardCard
          title="Saved Notes"
          value={`${computedStats.notesCount}`}
          subtitle={`${computedStats.studyProgressPercent}% study plan done`}
          badge="Study"
          badgeType="success"
          icon={<ModuleIcon name="notes" size={18} />}
        />
      </section>

      <section className="card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '0.35rem' }}>Edit Student Profile</h2>
        <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
          Academic frontend demo: changes update your active session in <code>localStorage</code>.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid-2">
            <InputField
              label="Full Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              error={errors.name}
              required
            />
            <InputField
              label="Roll Number"
              name="rollNo"
              value={form.rollNo}
              onChange={handleChange}
              error={errors.rollNo}
              required
            />
          </div>

          <div className="grid-2">
            <InputField
              label="Branch"
              name="branch"
              as="select"
              value={form.branch}
              onChange={handleChange}
              options={BRANCH_OPTIONS}
            />
            <InputField
              label="Current Semester"
              name="semester"
              as="select"
              value={form.semester}
              onChange={handleChange}
              options={[1, 2, 3, 4, 5, 6, 7, 8].map((s) => ({
                value: String(s),
                label: `Semester ${s}`,
              }))}
            />
          </div>

          <InputField
            label="Semester Goal"
            name="goal"
            as="textarea"
            value={form.goal}
            onChange={handleChange}
            placeholder="e.g. Complete React project and maintain 8.5+ CGPA"
          />

          <Button type="submit">Save Profile Changes</Button>
        </form>
      </section>
    </div>
  );
}
