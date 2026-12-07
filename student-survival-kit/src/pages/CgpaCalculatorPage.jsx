import { useState, useMemo } from 'react';
import { useStudentData } from '../context/StudentDataContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../context/ToastContext';
import { GRADE_POINTS, calculateSgpa, calculateCgpa } from '../utils/calculations';
import Button from '../components/Button';
import InputField from '../components/InputField';

const DEFAULT_SUBJECTS = [
  { id: 'sub-1', name: 'Web Development', credits: 4, grade: 'O' },
  { id: 'sub-2', name: 'Data Structures & Algorithms', credits: 4, grade: 'A+' },
  { id: 'sub-3', name: 'Engineering Maths III', credits: 4, grade: 'A' },
  { id: 'sub-4', name: 'Python for AI/ML', credits: 3, grade: 'A+' },
];

export default function CgpaCalculatorPage() {
  const { semesters, setSemesters } = useStudentData();
  const [subjects, setSubjects] = useLocalStorage('ssk_cgpa_subjects', DEFAULT_SUBJECTS);
  const [semesterLabel, setSemesterLabel] = useState('Semester 3');
  const { showToast } = useToast();

  const sgpaResult = useMemo(() => calculateSgpa(subjects), [subjects]);
  const cgpaResult = useMemo(() => calculateCgpa(semesters), [semesters]);

  const handleSubjectChange = (id, field, value) => {
    setSubjects((prev) =>
      prev.map((sub) => (sub.id === id ? { ...sub, [field]: value } : sub))
    );
  };

  const handleAddSubject = () => {
    setSubjects((prev) => [
      ...prev,
      { id: `sub-${Date.now()}`, name: `Subject ${prev.length + 1}`, credits: 3, grade: 'A' },
    ]);
  };

  const handleRemoveSubject = (id) => {
    if (subjects.length <= 1) {
      showToast('Keep at least one subject.', 'warning');
      return;
    }
    setSubjects((prev) => prev.filter((sub) => sub.id !== id));
  };

  const handleSaveSemester = (e) => {
    e.preventDefault();
    if (!semesterLabel.trim() || sgpaResult.totalCredits <= 0) {
      showToast('Enter a valid semester name and credits.', 'error');
      return;
    }

    setSemesters((prev) => {
      const existingIndex = prev.findIndex(
        (s) => s.semester.toLowerCase() === semesterLabel.trim().toLowerCase()
      );
      const record = {
        id: existingIndex >= 0 ? prev[existingIndex].id : `sem-${Date.now()}`,
        semester: semesterLabel.trim(),
        credits: sgpaResult.totalCredits,
        sgpa: sgpaResult.sgpa,
      };
      if (existingIndex >= 0) {
        const copy = [...prev];
        copy[existingIndex] = record;
        return copy;
      }
      return [...prev, record];
    });

    showToast(`${semesterLabel} saved to CGPA history!`, 'success');
  };

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">CGPA & SGPA Calculator</h1>
          <p className="page-subtitle">
            Calculate your current semester SGPA and cumulative CGPA across semesters (10-point grading scale).
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <article className="card">
          <div className="kpi-title">Current Semester SGPA</div>
          <div className="kpi-value" style={{ color: 'var(--color-secondary)' }}>
            {sgpaResult.sgpa.toFixed(2)}
          </div>
          <p className="kpi-subtitle">{sgpaResult.totalCredits} credits this semester</p>
        </article>
        <article className="card">
          <div className="kpi-title">Cumulative CGPA</div>
          <div className="kpi-value" style={{ color: 'var(--color-primary)' }}>
            {cgpaResult.cgpa.toFixed(2)}
          </div>
          <p className="kpi-subtitle">Across {semesters.length} saved semesters</p>
        </article>
        <article className="card">
          <div className="kpi-title">Total Weighted Credits</div>
          <div className="kpi-value">{cgpaResult.totalCredits}</div>
          <p className="kpi-subtitle">Cumulative credits earned</p>
        </article>
        <article className="card">
          <div className="kpi-title">Equivalent % (Approx)</div>
          <div className="kpi-value">{(cgpaResult.cgpa * 9.5).toFixed(1)}%</div>
          <p className="kpi-subtitle">Standard CGPA × 9.5 rule</p>
        </article>
      </div>

      <div className="grid-2">
        <section className="card stack-md">
          <div className="row-between">
            <h2 style={{ fontSize: '1.15rem' }}>Semester Subjects</h2>
            <Button size="sm" onClick={handleAddSubject}>+ Add Subject</Button>
          </div>

          <div className="stack-sm">
            {subjects.map((sub) => (
              <div
                key={sub.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '2fr 1fr 1fr auto',
                  gap: '0.5rem',
                  alignItems: 'center',
                }}
              >
                <input
                  type="text"
                  className="form-control"
                  value={sub.name}
                  onChange={(e) => handleSubjectChange(sub.id, 'name', e.target.value)}
                  aria-label="Subject name"
                />
                <input
                  type="number"
                  min="1"
                  max="10"
                  className="form-control"
                  value={sub.credits}
                  onChange={(e) => handleSubjectChange(sub.id, 'credits', e.target.value)}
                  aria-label="Subject credits"
                />
                <select
                  className="form-control"
                  value={sub.grade}
                  onChange={(e) => handleSubjectChange(sub.id, 'grade', e.target.value)}
                  aria-label="Subject grade"
                >
                  {Object.entries(GRADE_POINTS).map(([grade, pts]) => (
                    <option key={grade} value={grade}>
                      {grade} ({pts})
                    </option>
                  ))}
                </select>
                <Button size="sm" variant="ghost" onClick={() => handleRemoveSubject(sub.id)}>
                  ×
                </Button>
              </div>
            ))}
          </div>

          <form onSubmit={handleSaveSemester} className="row-wrap" style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
            <input
              type="text"
              className="form-control"
              style={{ flex: 1 }}
              value={semesterLabel}
              onChange={(e) => setSemesterLabel(e.target.value)}
              placeholder="e.g. Semester 3"
              aria-label="Semester label"
            />
            <Button type="submit">Save Semester SGPA ({sgpaResult.sgpa.toFixed(2)})</Button>
          </form>
        </section>

        <section className="stack-md">
          <div className="card">
            <h2 style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>Saved Semesters for CGPA</h2>
            {semesters.length === 0 ? (
              <div className="empty-state">No semesters saved yet.</div>
            ) : (
              <div className="stack-sm">
                {semesters.map((sem) => (
                  <div key={sem.id} className="row-between" style={{ padding: '0.65rem 0.85rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
                    <div>
                      <strong>{sem.semester}</strong>
                      <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                        {sem.credits} credits
                      </div>
                    </div>
                    <div className="row-wrap">
                      <span className="badge badge-primary">SGPA: {Number(sem.sgpa).toFixed(2)}</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setSemesters((prev) => prev.filter((s) => s.id !== sem.id))}
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card">
            <h2 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>How CGPA is Calculated</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
              <strong>1. Semester GPA (SGPA):</strong> Multiply each subject’s credits by its grade point (O=10, A+=9, A=8, B+=7, B=6, C=5, P=4, F=0), sum them up, and divide by total semester credits.
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
              <strong>2. Cumulative GPA (CGPA):</strong> <code>Σ(Semester SGPA × Semester Credits) / Total Earned Credits</code> across all saved semesters.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
