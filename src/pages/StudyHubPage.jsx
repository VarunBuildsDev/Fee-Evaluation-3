import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { STUDY_RESOURCES, YOUTUBE_RESOURCES, FREE_CERTIFICATIONS } from '../data/studyData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useDebounce } from '../hooks/useDebounce';
import { useFetch } from '../hooks/useFetch';
import { useToast } from '../context/ToastContext';
import { useStudentData } from '../context/StudentDataContext';
import { searchStudyBooks } from '../services/studyApiService';
import Tabs from '../components/Tabs';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import Button from '../components/Button';
import InputField from '../components/InputField';
import LoadingSpinner from '../components/LoadingSpinner';

const TABS = [
  { id: 'notes', label: 'Notes & PYQs' },
  { id: 'videos', label: 'YouTube & Courses' },
  { id: 'planner', label: 'Study Planner' },
  { id: 'pomodoro', label: 'Pomodoro Timer' },
  { id: 'books', label: 'Online Book Search (API)' },
];

const POMODORO_MODES = {
  focus: { label: 'Focus Sprint', seconds: 25 * 60 },
  short: { label: 'Short Break', seconds: 5 * 60 },
  long: { label: 'Long Break', seconds: 15 * 60 },
};

export default function StudyHubPage() {
  const [activeTab, setActiveTab] = useState('notes');
  const { showToast } = useToast();
<<<<<<< HEAD
  const {
    studySessions: studyPlan,
    addStudySession,
    toggleStudySession,
    deleteStudySession,
    dbStatus,
    dataLoading,
    dataError,
    retrySync,
  } = useStudentData();
=======
  const { studySessions: studyPlan, setStudySessions: setStudyPlan } = useStudentData();
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f

  // Notes & PYQs state
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);
  const [semesterFilter, setSemesterFilter] = useState('all');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('semester');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  const [planForm, setPlanForm] = useState({ day: 'Wednesday', subject: '', topic: '', duration: '1 hr' });

  // Pomodoro state
  const [pomoMode, setPomoMode] = useState('focus');
  const [secondsLeft, setSecondsLeft] = useState(POMODORO_MODES.focus.seconds);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsDone, setSessionsDone] = useLocalStorage('ssk_pomodoro_count', 0);
  const intervalRef = useRef(null);

  // Online Book Search API state
  const [bookQuery, setBookQuery] = useState('javascript react');
  const debouncedBookQuery = useDebounce(bookQuery, 450);
  const [bookPage, setBookPage] = useState(1);

  const {
    data: booksData,
    loading: booksLoading,
    error: booksError,
    retry: retryBooks,
  } = useFetch(
    (signal) => searchStudyBooks(debouncedBookQuery, bookPage, signal),
    [debouncedBookQuery, bookPage]
  );

  // Pomodoro timer effect
  useEffect(() => {
    if (!isRunning) {
      clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setIsRunning(false);
          if (pomoMode === 'focus') {
            setSessionsDone((c) => c + 1);
            showToast('Pomodoro focus sprint finished! Time for a break.', 'success');
          } else {
            showToast('Break finished! Ready for next study sprint.', 'info');
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [isRunning, pomoMode, setSessionsDone, showToast]);

  const switchPomoMode = useCallback((mode) => {
    setIsRunning(false);
    setPomoMode(mode);
    setSecondsLeft(POMODORO_MODES[mode].seconds);
  }, []);

  const formatTimer = (sec) => {
    const mins = String(Math.floor(sec / 60)).padStart(2, '0');
    const secs = String(sec % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const subjectOptions = useMemo(
    () => Array.from(new Set(STUDY_RESOURCES.map((item) => item.subject))),
    []
  );

  // Filtered & sorted notes
  const filteredResources = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    const list = STUDY_RESOURCES.filter((item) => {
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      const matchesSem = semesterFilter === 'all' || String(item.semester) === semesterFilter;
      const matchesSub = subjectFilter === 'all' || item.subject === subjectFilter;
      const matchesType = typeFilter === 'all' || item.type === typeFilter;
      return matchesSearch && matchesSem && matchesSub && matchesType;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return a.semester - b.semester;
    });
  }, [debouncedSearch, semesterFilter, subjectFilter, typeFilter, sortBy]);

  const paginatedResources = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredResources.slice(start, start + pageSize);
  }, [filteredResources, currentPage]);

  const handleDownloadNote = (resource) => {
    const blob = new Blob([resource.downloadContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${resource.subject.replace(/\s+/g, '_')}_Sem${resource.semester}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(`Downloaded summary for ${resource.subject}`, 'success');
  };

<<<<<<< HEAD
  const handleAddStudyPlan = async (e) => {
=======
  const handleAddStudyPlan = (e) => {
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
    e.preventDefault();
    if (!planForm.subject.trim() || !planForm.topic.trim()) {
      showToast('Please enter subject and topic.', 'error');
      return;
    }
<<<<<<< HEAD
    const res = await addStudySession({ ...planForm, done: false });
    if (res && !res.ok) {
      showToast(res.error || 'Could not save study session.', 'error');
      return;
    }
    setPlanForm({ day: 'Thursday', subject: '', topic: '', duration: '1 hr' });
    showToast(
      res?.mode === 'mysql' ? 'Study session saved to MySQL!' : 'Study session added to planner!',
      'success'
    );
=======
    setStudyPlan((prev) => [{ ...planForm, id: `sp-${Date.now()}`, done: false }, ...prev]);
    setPlanForm({ day: 'Thursday', subject: '', topic: '', duration: '1 hr' });
    showToast('Study session added to planner!', 'success');
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
  };

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Study Hub</h1>
          <p className="page-subtitle">
            Semester-wise notes, PYQs, curated video courses, Pomodoro timer, and textbook search.
          </p>
        </div>
      </div>

      <Tabs tabs={TABS} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === 'notes' && (
        <section className="stack-md">
          <div className="toolbar">
            <SearchBar
              value={searchQuery}
              onChange={(val) => {
                setSearchQuery(val);
                setCurrentPage(1);
              }}
              placeholder="Search notes, subjects, or PYQs..."
              ariaLabel="Search study notes"
            />
            <select
              className="form-control"
              style={{ width: 'auto' }}
              value={semesterFilter}
              onChange={(e) => {
                setSemesterFilter(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by semester"
            >
              <option value="all">All Semesters</option>
              {[1, 2, 3, 4, 5, 6].map((sem) => (
                <option key={sem} value={String(sem)}>Semester {sem}</option>
              ))}
            </select>
            <select
              className="form-control"
              style={{ width: 'auto' }}
              value={subjectFilter}
              onChange={(e) => {
                setSubjectFilter(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by subject"
            >
              <option value="all">All Subjects</option>
              {subjectOptions.map((sub) => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
            <select
              className="form-control"
              style={{ width: 'auto' }}
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by material type"
            >
              <option value="all">Notes & PYQs</option>
              <option value="Notes">Notes Only</option>
              <option value="PYQ">PYQs Only</option>
            </select>
            <select
              className="form-control"
              style={{ width: 'auto' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort resources"
            >
              <option value="semester">Sort: Semester</option>
              <option value="title">Sort: Title (A–Z)</option>
            </select>
          </div>

          {paginatedResources.length === 0 ? (
            <div className="empty-state">No notes or PYQs matched your filters.</div>
          ) : (
            <div className="grid-3">
              {paginatedResources.map((item) => (
                <article key={item.id} className="card card-hover stack-sm">
                  <div className="row-between">
                    <span className={`badge ${item.type === 'PYQ' ? 'badge-warning' : 'badge-primary'}`}>
                      {item.type}
                    </span>
                    <span className="badge badge-neutral">Sem {item.semester}</span>
                  </div>
                  <h3 style={{ fontSize: '1.02rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--color-text-secondary)' }}>
                    {item.summary}
                  </p>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                    {item.subject} • {item.author} • {item.pages} pages
                  </div>
                  <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                    <Button size="sm" fullWidth onClick={() => handleDownloadNote(item)}>
                      Download Cheat Sheet (.txt)
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          )}

          <Pagination
            currentPage={currentPage}
            totalItems={filteredResources.length}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
          />
        </section>
      )}

      {activeTab === 'videos' && (
        <section className="stack-md">
          <div>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>YouTube Learning Resources</h2>
            <div className="grid-2">
              {YOUTUBE_RESOURCES.map((vid) => (
                <article key={vid.id} className="card row-between">
                  <div>
                    <span className="badge badge-info" style={{ marginBottom: '0.4rem' }}>{vid.topic}</span>
                    <h3 style={{ fontSize: '1rem' }}>{vid.title}</h3>
                    <p style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>
                      {vid.channel} • {vid.duration}
                    </p>
                  </div>
                  <a href={vid.url} target="_blank" rel="noreferrer">
                    <Button size="sm" variant="outline">Watch</Button>
                  </a>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>Free Certification Courses</h2>
            <div className="grid-3">
              {FREE_CERTIFICATIONS.map((cert) => (
                <article key={cert.id} className="card stack-sm">
                  <div className="row-between">
                    <span className="badge badge-success">{cert.cost}</span>
                    <span className="badge badge-neutral">{cert.level}</span>
                  </div>
                  <h3 style={{ fontSize: '1rem' }}>{cert.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>{cert.provider}</p>
                  <a href={cert.url} target="_blank" rel="noreferrer" style={{ marginTop: 'auto' }}>
                    <Button size="sm" fullWidth variant="secondary">Open Course Link ↗</Button>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'planner' && (
        <section className="grid-2">
          <form className="card" onSubmit={handleAddStudyPlan}>
            <h2 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Add Study Session</h2>
            <InputField
              label="Day"
              name="day"
              as="select"
              value={planForm.day}
              onChange={(e) => setPlanForm({ ...planForm, day: e.target.value })}
              options={['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']}
            />
            <InputField
              label="Subject"
              name="subject"
              value={planForm.subject}
              onChange={(e) => setPlanForm({ ...planForm, subject: e.target.value })}
              placeholder="e.g. Web Development"
              required
            />
            <InputField
              label="Topic / Goal"
              name="topic"
              value={planForm.topic}
              onChange={(e) => setPlanForm({ ...planForm, topic: e.target.value })}
              placeholder="e.g. Build Pomodoro & Fetch API"
              required
            />
            <InputField
              label="Target Duration"
              name="duration"
              value={planForm.duration}
              onChange={(e) => setPlanForm({ ...planForm, duration: e.target.value })}
              placeholder="e.g. 2 hrs"
            />
            <Button type="submit" fullWidth>Save to Weekly Planner</Button>
          </form>

          <div className="card">
<<<<<<< HEAD
            <div className="row-between" style={{ marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '1.15rem' }}>Weekly Study Schedule</h2>
              <span className={`badge ${dbStatus === 'mysql' ? 'badge-success' : 'badge-neutral'}`}>
                {dbStatus === 'mysql' ? 'MySQL Synced' : 'Local Mode'}
              </span>
            </div>
            {dataError && (
              <div className="alert alert-warning row-between" style={{ marginBottom: '0.75rem' }}>
                <span>{dataError}</span>
                <Button size="sm" variant="secondary" onClick={retrySync}>Retry</Button>
              </div>
            )}
            {dataLoading ? (
              <LoadingSpinner label="Loading study schedule from MySQL..." />
            ) : studyPlan.length === 0 ? (
=======
            <h2 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Weekly Study Schedule</h2>
            {studyPlan.length === 0 ? (
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
              <div className="empty-state">No study blocks yet. Add one on the left!</div>
            ) : (
              <div className="stack-sm">
                {studyPlan.map((block) => (
                  <div key={block.id} className={`todo-item ${block.done ? 'completed' : ''}`}>
                    <label style={{ display: 'flex', gap: '0.6rem', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={block.done}
<<<<<<< HEAD
                        onChange={async () => {
                          const res = await toggleStudySession(block.id);
                          if (res && !res.ok) showToast(res.error || 'Could not update session.', 'error');
                        }}
=======
                        onChange={() =>
                          setStudyPlan((prev) =>
                            prev.map((p) => (p.id === block.id ? { ...p, done: !p.done } : p))
                          )
                        }
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
                      />
                      <div>
                        <div className="todo-title" style={{ fontWeight: 600 }}>
                          {block.subject}: {block.topic}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                          {block.day} • {block.duration}
                        </div>
                      </div>
                    </label>
                    <Button
                      size="sm"
                      variant="ghost"
<<<<<<< HEAD
                      onClick={async () => {
                        const res = await deleteStudySession(block.id);
                        if (res && !res.ok) showToast(res.error || 'Could not delete session.', 'error');
                      }}
=======
                      onClick={() => setStudyPlan((prev) => prev.filter((p) => p.id !== block.id))}
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
                    >
                      Delete
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {activeTab === 'pomodoro' && (
        <section className="card" style={{ maxWidth: '520px', marginInline: 'auto', textAlign: 'center' }}>
          <div className="row-wrap" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
            {Object.entries(POMODORO_MODES).map(([key, cfg]) => (
              <Button
                key={key}
                size="sm"
                variant={pomoMode === key ? 'primary' : 'secondary'}
                onClick={() => switchPomoMode(key)}
              >
                {cfg.label}
              </Button>
            ))}
          </div>

          <div className="pomodoro-ring">
            <div className="pomodoro-time">{formatTimer(secondsLeft)}</div>
            <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
              {POMODORO_MODES[pomoMode].label}
            </span>
          </div>

          <div className="row-wrap" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
            <Button onClick={() => setIsRunning((prev) => !prev)}>
              {isRunning ? 'Pause' : 'Start Timer'}
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setIsRunning(false);
                setSecondsLeft(POMODORO_MODES[pomoMode].seconds);
              }}
            >
              Reset
            </Button>
          </div>

          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
            Completed Focus Sprints: <strong>{sessionsDone}</strong>
          </p>
        </section>
      )}

      {activeTab === 'books' && (
        <section className="stack-md">
          <div className="toolbar">
            <SearchBar
              value={bookQuery}
              onChange={(val) => {
                setBookQuery(val);
                setBookPage(1);
              }}
              placeholder="Search textbooks via Open Library REST API (e.g. algorithms, python, react)..."
              ariaLabel="Search online textbooks"
            />
            <Button variant="secondary" onClick={retryBooks}>
              Reload API
            </Button>
          </div>

          {booksLoading && <LoadingSpinner text="Searching textbooks via Fetch API..." />}
          {!booksLoading && booksError && (
            <div className="alert alert-danger row-between">
              <span>{booksError}</span>
              <Button size="sm" onClick={retryBooks}>Retry</Button>
            </div>
          )}

          {!booksLoading && !booksError && booksData && (
            <>
              {booksData.isFallback && (
                <div className="alert alert-info">
                  Showing curated offline textbook recommendations (live Open Library API unavailable).
                </div>
              )}
              <div className="grid-3">
                {booksData.books.map((book) => (
                  <article key={book.id} className="card stack-sm">
                    <span className="badge badge-primary" style={{ alignSelf: 'flex-start' }}>
                      {book.subject}
                    </span>
                    <h3 style={{ fontSize: '1rem' }}>{book.title}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                      Author: {book.author} • Year: {book.year}
                    </p>
                    {book.openLibraryUrl && (
                      <a href={book.openLibraryUrl} target="_blank" rel="noreferrer" style={{ marginTop: 'auto' }}>
                        <Button size="sm" variant="outline" fullWidth>View on Open Library ↗</Button>
                      </a>
                    )}
                  </article>
                ))}
              </div>
              <Pagination
                currentPage={bookPage}
                totalItems={booksData.totalResults}
                pageSize={booksData.pageSize}
                onPageChange={setBookPage}
              />
            </>
          )}
        </section>
      )}
    </div>
  );
}
