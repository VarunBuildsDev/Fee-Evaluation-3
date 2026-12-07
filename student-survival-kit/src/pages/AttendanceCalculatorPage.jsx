import { useState, useMemo } from 'react';
import { useStudentData } from '../context/StudentDataContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../context/ToastContext';
import { calculateAttendance } from '../utils/calculations';
import InputField from '../components/InputField';
import Button from '../components/Button';

const DEFAULT_SUBJECT_ATTENDANCE = [
  { id: 'sa-1', subject: 'Web Development', total: 24, attended: 20 },
  { id: 'sa-2', subject: 'Data Structures & Algorithms', total: 26, attended: 21 },
  { id: 'sa-3', subject: 'Engineering Mathematics III', total: 22, attended: 15 },
];

export default function AttendanceCalculatorPage() {
  const { attendanceSummary, setAttendanceSummary } = useStudentData();
  const [totalInput, setTotalInput] = useState(String(attendanceSummary.total));
  const [attendedInput, setAttendedInput] = useState(String(attendanceSummary.attended));
  const [subjects, setSubjects] = useLocalStorage('ssk_subject_attendance', DEFAULT_SUBJECT_ATTENDANCE);
  const [newSubject, setNewSubject] = useState('');
  const { showToast } = useToast();

  const result = useMemo(
    () => calculateAttendance(totalInput, attendedInput),
    [totalInput, attendedInput]
  );

  const handleSyncToDashboard = (nextTotal, nextAttended) => {
    const check = calculateAttendance(nextTotal, nextAttended);
    if (check.valid) {
      setAttendanceSummary({ total: check.total, attended: check.attended });
    }
  };

  const handleTotalChange = (e) => {
    const val = e.target.value;
    setTotalInput(val);
    handleSyncToDashboard(val, attendedInput);
  };

  const handleAttendedChange = (e) => {
    const val = e.target.value;
    setAttendedInput(val);
    handleSyncToDashboard(totalInput, val);
  };

  const updateSubjectCount = (id, attendedDelta) => {
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, total: s.total + 1, attended: s.attended + attendedDelta }
          : s
      )
    );
  };

  const handleAddSubject = (e) => {
    e.preventDefault();
    if (!newSubject.trim()) return;
    setSubjects((prev) => [
      ...prev,
      { id: `sa-${Date.now()}`, subject: newSubject.trim(), total: 1, attended: 1 },
    ]);
    setNewSubject('');
    showToast('Subject added to attendance tracker!', 'success');
  };

  const ringColor = !result.valid
    ? 'var(--color-border)'
    : result.isSafe
    ? 'var(--color-success)'
    : 'var(--color-danger)';

  const ringDegrees = result.valid ? Math.min(360, (result.percentage / 100) * 360) : 0;

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">75% Attendance Calculator</h1>
          <p className="page-subtitle">
            Check how many classes you can safely miss or must attend consecutively to reach 75%.
          </p>
        </div>
      </div>

      <div className="grid-2">
        <section className="card">
          <h2 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Enter Class Counts</h2>
          <InputField
            label="Total Classes Conducted"
            name="totalClasses"
            type="number"
            min="1"
            value={totalInput}
            onChange={handleTotalChange}
            placeholder="e.g. 80"
          />
          <InputField
            label="Classes Attended"
            name="attendedClasses"
            type="number"
            min="0"
            value={attendedInput}
            onChange={handleAttendedChange}
            placeholder="e.g. 64"
          />

          {!result.valid && (
            <div className="alert alert-danger" role="alert">
              {result.error}
            </div>
          )}

          {result.valid && (
            <div
              className={`alert ${result.isSafe ? 'alert-success' : 'alert-warning'}`}
              role="status"
            >
              {result.isSafe ? (
                <span>
                  You are safe! You can miss <strong>{result.canMiss}</strong> more{' '}
                  {result.canMiss === 1 ? 'class' : 'classes'} and still maintain ≥ 75%.
                </span>
              ) : (
                <span>
                  Below 75%! Attend <strong>{result.needToAttend}</strong> consecutive{' '}
                  {result.needToAttend === 1 ? 'class' : 'classes'} to reach 75%.
                </span>
              )}
            </div>
          )}
        </section>

        <section className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
          <div
            className="attendance-ring"
            style={{
              background: `conic-gradient(${ringColor} ${ringDegrees}deg, var(--color-surface-alt) 0deg)`,
            }}
          >
            <div className="attendance-ring-inner">
              <div style={{ fontSize: '1.85rem', fontWeight: 800, color: ringColor }}>
                {result.valid ? `${result.percentage}%` : '--'}
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                {result.valid ? (result.isSafe ? 'Eligible (≥75%)' : 'Shortage (<75%)') : 'Invalid Input'}
              </span>
            </div>
          </div>

          {result.valid && (
            <div className="grid-2" style={{ marginTop: '1.25rem' }}>
              <div className="card">
                <div className="kpi-title">Safe to Miss</div>
                <div className="kpi-value" style={{ color: 'var(--color-success)' }}>{result.canMiss}</div>
              </div>
              <div className="card">
                <div className="kpi-title">Need to Attend</div>
                <div className="kpi-value" style={{ color: 'var(--color-danger)' }}>{result.needToAttend}</div>
              </div>
            </div>
          )}
        </section>
      </div>

      <section className="card stack-md">
        <div className="row-between" style={{ flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ fontSize: '1.15rem' }}>Subject-Wise Quick Tracker</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
              Tap +Present or +Absent after each lecture (saved in localStorage).
            </p>
          </div>
          <form onSubmit={handleAddSubject} className="row-wrap">
            <input
              type="text"
              className="form-control"
              style={{ width: '210px' }}
              placeholder="New subject name..."
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
            />
            <Button type="submit" size="sm">+ Add Subject</Button>
          </form>
        </div>

        <div className="grid-3">
          {subjects.map((sub) => {
            const calc = calculateAttendance(sub.total, sub.attended);
            return (
              <article key={sub.id} className="card stack-sm">
                <div className="row-between">
                  <strong>{sub.subject}</strong>
                  <span className={`badge ${calc.isSafe ? 'badge-success' : 'badge-danger'}`}>
                    {calc.valid ? `${calc.percentage}%` : '0%'}
                  </span>
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--color-text-secondary)' }}>
                  Attended {sub.attended} / {sub.total} classes
                </div>
                <div className="row-wrap">
                  <Button size="sm" variant="secondary" onClick={() => updateSubjectCount(sub.id, 1)}>
                    + Present
                  </Button>
                  <Button size="sm" variant="secondary" onClick={() => updateSubjectCount(sub.id, 0)}>
                    + Absent
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setSubjects((prev) => prev.filter((item) => item.id !== sub.id))}
                  >
                    Remove
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
