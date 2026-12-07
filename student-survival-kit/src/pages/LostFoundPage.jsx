import { useState, useMemo } from 'react';
import { INITIAL_LOST_FOUND } from '../data/campusData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useDebounce } from '../hooks/useDebounce';
import { useToast } from '../context/ToastContext';
import SearchBar from '../components/SearchBar';
import Button from '../components/Button';
import Modal from '../components/Modal';
import InputField from '../components/InputField';

export default function LostFoundPage() {
  const [posts, setPosts] = useLocalStorage('ssk_lost_found', INITIAL_LOST_FOUND);
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 250);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    type: 'Lost',
    item: '',
    location: '',
    description: '',
    contact: '',
    status: 'Open',
  });
  const { showToast } = useToast();

  const filteredPosts = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    return posts.filter((p) => {
      const matchesType = typeFilter === 'All' || p.type === typeFilter;
      const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
      const matchesQ =
        !q ||
        p.item.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesType && matchesStatus && matchesQ;
    });
  }, [posts, typeFilter, statusFilter, debouncedSearch]);

  const openModal = (post = null) => {
    if (post) {
      setEditingId(post.id);
      setForm({
        type: post.type,
        item: post.item,
        location: post.location,
        description: post.description,
        contact: post.contact,
        status: post.status,
      });
    } else {
      setEditingId(null);
      setForm({ type: 'Lost', item: '', location: '', description: '', contact: '', status: 'Open' });
    }
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.item.trim() || !form.contact.trim()) {
      showToast('Item name and contact information are required.', 'error');
      return;
    }

    if (editingId) {
      setPosts((prev) => prev.map((p) => (p.id === editingId ? { ...p, ...form } : p)));
      showToast('Listing updated!', 'success');
    } else {
      setPosts((prev) => [
        { ...form, id: `lf-${Date.now()}`, date: new Date().toISOString().slice(0, 10) },
        ...prev,
      ]);
      showToast('Lost & Found post published!', 'success');
    }
    setModalOpen(false);
  };

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Campus Lost & Found</h1>
          <p className="page-subtitle">
            Report lost belongings or found items on campus. Listings persist in <code>localStorage</code>.
          </p>
        </div>
        <Button onClick={() => openModal()}>+ Post Lost / Found Item</Button>
      </div>

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search item, location, description..."
          ariaLabel="Search lost and found"
        />
        <select
          className="form-control"
          style={{ width: 'auto' }}
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          aria-label="Filter by post type"
        >
          <option value="All">Lost & Found</option>
          <option value="Lost">Lost Only</option>
          <option value="Found">Found Only</option>
        </select>
        <select
          className="form-control"
          style={{ width: 'auto' }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
        >
          <option value="All">All Statuses</option>
          <option value="Open">Open</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="empty-state">No lost or found listings match your filters.</div>
      ) : (
        <div className="grid-3">
          {filteredPosts.map((post) => (
            <article key={post.id} className="card card-hover stack-sm">
              <div className="row-between">
                <span className={`badge ${post.type === 'Lost' ? 'badge-danger' : 'badge-success'}`}>
                  {post.type}
                </span>
                <span className={`badge ${post.status === 'Resolved' ? 'badge-neutral' : 'badge-warning'}`}>
                  {post.status}
                </span>
              </div>

              <h3 style={{ fontSize: '1.06rem' }}>{post.item}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--color-text-secondary)' }}>
                {post.description}
              </p>
              <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                <div>📍 {post.location} • {post.date}</div>
                <div>📞 {post.contact}</div>
              </div>

              <div className="row-wrap" style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    setPosts((prev) =>
                      prev.map((p) =>
                        p.id === post.id
                          ? { ...p, status: p.status === 'Open' ? 'Resolved' : 'Open' }
                          : p
                      )
                    )
                  }
                >
                  {post.status === 'Open' ? 'Mark Resolved' : 'Reopen'}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => openModal(post)}>
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setPosts((prev) => prev.filter((p) => p.id !== post.id));
                    showToast('Listing deleted.', 'info');
                  }}
                >
                  Delete
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Listing' : 'New Lost / Found Post'}>
        <form onSubmit={handleSave}>
          <div className="grid-2">
            <InputField
              label="Post Type"
              name="type"
              as="select"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              options={['Lost', 'Found']}
            />
            <InputField
              label="Status"
              name="status"
              as="select"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              options={['Open', 'Resolved']}
            />
          </div>
          <InputField
            label="Item Name"
            name="item"
            value={form.item}
            onChange={(e) => setForm({ ...form, item: e.target.value })}
            placeholder="e.g. Silver Dell Laptop Charger"
            required
          />
          <InputField
            label="Location"
            name="location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="e.g. Block A Lab 201"
          />
          <InputField
            label="Description"
            name="description"
            as="textarea"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Color, distinguishing marks, time..."
          />
          <InputField
            label="Contact Info"
            name="contact"
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
            placeholder="Name & phone or college email"
            required
          />
          <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editingId ? 'Save Changes' : 'Publish Listing'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
