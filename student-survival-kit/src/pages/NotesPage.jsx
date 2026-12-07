import { useState, useMemo } from 'react';
import { useStudentData } from '../context/StudentDataContext';
import { useToast } from '../context/ToastContext';
import { useDebounce } from '../hooks/useDebounce';
import SearchBar from '../components/SearchBar';
import Button from '../components/Button';
import Modal from '../components/Modal';
import InputField from '../components/InputField';

export default function NotesPage() {
  const { notes, addNote, updateNote, deleteNote, togglePinNote } = useStudentData();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 250);
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ title: '', subject: '', content: '', pinned: false });

  const subjects = useMemo(
    () => ['All', ...Array.from(new Set(notes.map((n) => n.subject)))],
    [notes]
  );

  const filteredNotes = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    return [...notes]
      .filter((n) => {
        const matchesSub = subjectFilter === 'All' || n.subject === subjectFilter;
        const matchesQ =
          !q ||
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.subject.toLowerCase().includes(q);
        return matchesSub && matchesQ;
      })
      .sort((a, b) => Number(b.pinned) - Number(a.pinned));
  }, [notes, subjectFilter, debouncedSearch]);

  const openModal = (note = null) => {
    if (note) {
      setEditingId(note.id);
      setForm({
        title: note.title,
        subject: note.subject,
        content: note.content,
        pinned: Boolean(note.pinned),
      });
    } else {
      setEditingId(null);
      setForm({ title: '', subject: 'Front End Engineering-II', content: '', pinned: false });
    }
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      showToast('Note title and content are required.', 'error');
      return;
    }

    if (editingId) {
      updateNote(editingId, {
        title: form.title.trim(),
        subject: form.subject.trim() || 'General',
        content: form.content.trim(),
        pinned: form.pinned,
      });
      showToast('Note updated!', 'success');
    } else {
      addNote({
        title: form.title.trim(),
        subject: form.subject.trim() || 'General',
        content: form.content.trim(),
        pinned: form.pinned,
      });
      showToast('Note saved to localStorage!', 'success');
    }
    setModalOpen(false);
  };

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Personal Study Notes</h1>
          <p className="page-subtitle">
            Create, pin, search, edit, and organize your quick lecture notes in <code>localStorage</code>.
          </p>
        </div>
        <Button onClick={() => openModal()}>+ Create Note</Button>
      </div>

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search notes by title, subject, or content..."
          ariaLabel="Search personal notes"
        />
        <select
          className="form-control"
          style={{ width: 'auto' }}
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          aria-label="Filter notes by subject"
        >
          {subjects.map((sub) => (
            <option key={sub} value={sub}>{sub}</option>
          ))}
        </select>
      </div>

      {filteredNotes.length === 0 ? (
        <div className="empty-state">No notes found. Click "+ Create Note" to add one!</div>
      ) : (
        <div className="grid-3">
          {filteredNotes.map((note) => (
            <article key={note.id} className="card card-hover note-card stack-sm">
              <div className="row-between">
                <span className="badge badge-info">{note.subject}</span>
                <Button size="sm" variant="ghost" onClick={() => togglePinNote(note.id)}>
                  {note.pinned ? '📌 Pinned' : 'Pin'}
                </Button>
              </div>
              <h3 style={{ fontSize: '1.05rem' }}>{note.title}</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', whiteSpace: 'pre-wrap' }}>
                {note.content}
              </p>
              <div className="row-between" style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                  Updated: {note.updatedAt}
                </span>
                <div className="row-wrap">
                  <Button size="sm" variant="secondary" onClick={() => openModal(note)}>
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      deleteNote(note.id);
                      showToast('Note deleted.', 'info');
                    }}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Note' : 'Create Study Note'}>
        <form onSubmit={handleSave}>
          <InputField
            label="Note Title"
            name="title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. ES6+ Destructuring & Spread Notes"
            required
          />
          <InputField
            label="Subject"
            name="subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            placeholder="e.g. Front End Engineering-II"
          />
          <InputField
            label="Note Content"
            name="content"
            as="textarea"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            placeholder="Write formulas, definitions, or viva bullet points..."
            required
          />
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={form.pinned}
              onChange={(e) => setForm({ ...form, pinned: e.target.checked })}
            />
            Pin this note to the top (and Dashboard)
          </label>
          <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editingId ? 'Save Note' : 'Create Note'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
