import { useState, useMemo } from 'react';
import { useStudentData } from '../context/StudentDataContext';
import { useToast } from '../context/ToastContext';
import { useDebounce } from '../hooks/useDebounce';
import SearchBar from '../components/SearchBar';
import Button from '../components/Button';
import Modal from '../components/Modal';
import InputField from '../components/InputField';

export default function AssignmentTrackerPage() {
  const {
    assignments,
    addAssignment,
    updateAssignment,
    deleteAssignment,
    toggleAssignmentStatus,
  } = useStudentData();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 250);
  const [statusFilter, setStatusFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const todayStr = new Date().toISOString().slice(0, 10);

  const [form, setForm] = useState({
    subject: '',
    title: '',
    type: 'Assignment',
    deadline: todayStr,
    notes: '',
    completed: false,
  });

  const stats = useMemo(() => {
    const completed = assignments.filter((a) => a.completed).length;
    const overdue = assignments.filter((a) => !a.completed && a.deadline < todayStr).length;
    const upcoming = assignments.filter((a) => !a.completed && a.deadline >= todayStr).length;
    return { total: assignments.length, completed, overdue, upcoming };
  }, [assignments, todayStr]);

  const filteredAssignments = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    return assignments
      .filter((item) => {
        const isOverdue = !item.completed && item.deadline < todayStr;
        const isUpcoming = !item.completed && item.deadline >= todayStr;
        const matchesStatus =
          statusFilter === 'all' ||
          (statusFilter === 'overdue' && isOverdue) ||
          (statusFilter === 'upcoming' && isUpcoming) ||
          (statusFilter === 'completed' && item.completed);
        const matchesQ =
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.subject.toLowerCase().includes(q);
        return matchesStatus && matchesQ;
      })
      .sort((a, b) => a.deadline.localeCompare(b.deadline));
  }, [assignments, debouncedSearch, statusFilter, todayStr]);

  const openModal = (item = null) => {
    if (item) {
      setEditingId(item.id);
      setForm({
        subject: item.subject,
        title: item.title,
        type: item.type,
        deadline: item.deadline,
        notes: item.notes || '',
        completed: item.completed,
      });
    } else {
      setEditingId(null);
      setForm({
        subject: '',
        title: '',
        type: 'Assignment',
        deadline: todayStr,
        notes: '',
        completed: false,
      });
    }
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.subject.trim() || !form.title.trim() || !form.deadline) {
      showToast('Subject, title, and deadline date are required.', 'error');
      return;
    }

    if (editingId) {
      updateAssignment(editingId, {
        ...form,
        subject: form.subject.trim(),
        title: form.title.trim(),
      });
      showToast('Assignment updated!', 'success');
    } else {
      addAssignment({
        ...form,
        subject: form.subject.trim(),
        title: form.title.trim(),
      });
      showToast('Assignment / Exam added!', 'success');
    }
    setModalOpen(false);
  };

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Assignment & Exam Tracker</h1>
          <p className="page-subtitle">
            Track upcoming deadlines, spot overdue submissions, and manage exams in <code>localStorage</code>.
          </p>
        </div>
        <Button onClick={() => openModal()}>+ Add Assignment / Exam</Button>
      </div>

      <div className="stats-grid">
        <article className="card">
          <div className="kpi-title">Total Tracked</div>
          <div className="kpi-value">{stats.total}</div>
        </article>
        <article className="card">
          <div className="kpi-title">Upcoming</div>
          <div className="kpi-value" style={{ color: 'var(--color-accent)' }}>{stats.upcoming}</div>
        </article>
        <article className="card">
          <div className="kpi-title">Overdue</div>
          <div className="kpi-value" style={{ color: 'var(--color-danger)' }}>{stats.overdue}</div>
        </article>
        <article className="card">
          <div className="kpi-title">Completed</div>
          <div className="kpi-value" style={{ color: 'var(--color-success)' }}>{stats.completed}</div>
        </article>
      </div>

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search by subject or assignment title..."
          ariaLabel="Search assignments"
        />
        <select
          className="form-control"
          style={{ width: 'auto' }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter assignments"
        >
          <option value="all">All ({stats.total})</option>
          <option value="upcoming">Upcoming ({stats.upcoming})</option>
          <option value="overdue">Overdue ({stats.overdue})</option>
          <option value="completed">Completed ({stats.completed})</option>
        </select>
      </div>

      {filteredAssignments.length === 0 ? (
        <div className="empty-state">No assignments or exams match your current filter.</div>
      ) : (
        <div className="stack-sm">
          {filteredAssignments.map((item) => {
            const isOverdue = !item.completed && item.deadline < todayStr;
            const isDueToday = !item.completed && item.deadline === todayStr;

            return (
              <article
                key={item.id}
                className={`todo-item ${item.completed ? 'completed' : ''} ${isOverdue ? 'overdue-card' : ''}`}
              >
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer', flex: 1 }}>
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => toggleAssignmentStatus(item.id)}
                    style={{ marginTop: '0.25rem' }}
                  />
                  <div>
                    <div className="todo-title" style={{ fontWeight: 700, fontSize: '1rem' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--color-text-secondary)', marginTop: '0.2rem' }}>
                      {item.subject} {item.notes ? `• ${item.notes}` : ''}
                    </div>
                    <div className="row-wrap" style={{ marginTop: '0.45rem' }}>
                      <span className="badge badge-info">{item.type}</span>
                      {item.completed ? (
                        <span className="badge badge-success">Submitted / Completed</span>
                      ) : isOverdue ? (
                        <span className="badge badge-danger">Overdue!</span>
                      ) : isDueToday ? (
                        <span className="badge badge-warning">Due Today</span>
                      ) : (
                        <span className="badge badge-primary">Upcoming</span>
                      )}
                      <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                        Deadline: {item.deadline}
                      </span>
                    </div>
                  </div>
                </label>

                <div className="row-wrap">
                  <Button size="sm" variant="secondary" onClick={() => openModal(item)}>
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      deleteAssignment(item.id);
                      showToast('Assignment deleted.', 'info');
                    }}
                  >
                    Delete
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Assignment / Exam' : 'Add Assignment / Exam'}
      >
        <form onSubmit={handleSave}>
          <InputField
            label="Subject Name"
            name="subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            placeholder="e.g. Front End Engineering-II"
            required
          />
          <InputField
            label="Assignment / Exam Title"
            name="title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Unit 4 React Router Practical"
            required
          />
          <div className="grid-2">
            <InputField
              label="Type"
              name="type"
              as="select"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              options={['Assignment', 'Exam', 'Lab', 'Project']}
            />
            <InputField
              label="Deadline Date"
              name="deadline"
              type="date"
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              required
            />
          </div>
          <InputField
            label="Notes (Optional)"
            name="notes"
            as="textarea"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Submission portal, syllabus chapters, or team info"
          />
          <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editingId ? 'Save Changes' : 'Add Item'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
