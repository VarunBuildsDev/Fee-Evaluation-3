import { useState, useMemo } from 'react';
import { INITIAL_REVIEWS } from '../data/campusData';
import { useAuth } from '../context/AuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../context/ToastContext';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import Button from '../components/Button';
import Modal from '../components/Modal';
import InputField from '../components/InputField';

const REVIEW_CATEGORIES = ['All', 'Cafeteria', 'Clubs', 'Campus Facilities', 'Student Services'];

export default function StudentReviewsPage() {
  const [reviews, setReviews] = useLocalStorage('ssk_student_reviews', INITIAL_REVIEWS);
  const { user } = useAuth();
  const { showToast } = useToast();

  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);
  const pageSize = 4;

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    category: 'Cafeteria',
    target: '',
    rating: '5',
    comment: '',
  });

  const filteredReviews = useMemo(() => {
    const q = search.toLowerCase();
    const list = reviews.filter((r) => {
      const matchesCat = category === 'All' || r.category === category;
      const matchesQ =
        !q ||
        r.target.toLowerCase().includes(q) ||
        r.comment.toLowerCase().includes(q) ||
        r.author.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'highest') return b.rating - a.rating;
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [reviews, category, search, sortBy]);

  const paginatedReviews = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredReviews.slice(start, start + pageSize);
  }, [filteredReviews, page]);

  const avgRating = useMemo(() => {
    if (reviews.length === 0) return '0.0';
    const sum = reviews.reduce((acc, r) => acc + Number(r.rating), 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const openModal = (review = null) => {
    if (review) {
      setEditingId(review.id);
      setForm({
        category: review.category,
        target: review.target,
        rating: String(review.rating),
        comment: review.comment,
      });
    } else {
      setEditingId(null);
      setForm({ category: 'Cafeteria', target: '', rating: '5', comment: '' });
    }
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.target.trim() || !form.comment.trim()) {
      showToast('Please enter what you are reviewing and your comment.', 'error');
      return;
    }

    if (editingId) {
      setReviews((prev) =>
        prev.map((r) =>
          r.id === editingId ? { ...r, ...form, rating: Number(form.rating) } : r
        )
      );
      showToast('Review updated!', 'success');
    } else {
      setReviews((prev) => [
        {
          id: `rev-${Date.now()}`,
          category: form.category,
          target: form.target.trim(),
          rating: Number(form.rating),
          comment: form.comment.trim(),
          author: `${user?.name || 'Student'} (Sem ${user?.semester || 3})`,
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...prev,
      ]);
      showToast('Review posted!', 'success');
    }
    setModalOpen(false);
  };

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Reviews & Ratings</h1>
          <p className="page-subtitle">
            Average Campus Rating: <strong>★ {avgRating} / 5.0</strong> across {reviews.length} reviews.
          </p>
        </div>
        <Button onClick={() => openModal()}>+ Write a Review</Button>
      </div>

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={(val) => {
            setSearch(val);
            setPage(1);
          }}
          placeholder="Search cafeteria, clubs, library..."
          ariaLabel="Search student reviews"
        />
        <select
          className="form-control"
          style={{ width: 'auto' }}
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          aria-label="Filter review category"
        >
          {REVIEW_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <select
          className="form-control"
          style={{ width: 'auto' }}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort reviews"
        >
          <option value="newest">Newest First</option>
          <option value="highest">Highest Rated</option>
        </select>
      </div>

      {paginatedReviews.length === 0 ? (
        <div className="empty-state">No reviews found. Be the first to share feedback!</div>
      ) : (
        <div className="grid-2">
          {paginatedReviews.map((rev) => (
            <article key={rev.id} className="card stack-sm">
              <div className="row-between">
                <span className="badge badge-primary">{rev.category}</span>
                <span className="badge badge-warning">
                  {'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)} ({rev.rating}/5)
                </span>
              </div>
              <h3 style={{ fontSize: '1.06rem' }}>{rev.target}</h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem' }}>
                “{rev.comment}”
              </p>
              <div className="row-between" style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                  {rev.author} • {rev.createdAt}
                </span>
                <div className="row-wrap">
                  <Button size="sm" variant="ghost" onClick={() => openModal(rev)}>Edit</Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setReviews((prev) => prev.filter((r) => r.id !== rev.id));
                      showToast('Review deleted.', 'info');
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

      <Pagination
        currentPage={page}
        totalItems={filteredReviews.length}
        pageSize={pageSize}
        onPageChange={setPage}
      />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Review' : 'Add Student Review'}>
        <form onSubmit={handleSave}>
          <div className="grid-2">
            <InputField
              label="Category"
              name="category"
              as="select"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              options={REVIEW_CATEGORIES.filter((c) => c !== 'All')}
            />
            <InputField
              label="Star Rating"
              name="rating"
              as="select"
              value={form.rating}
              onChange={(e) => setForm({ ...form, rating: e.target.value })}
              options={[
                { value: '5', label: '5 Stars — Excellent' },
                { value: '4', label: '4 Stars — Good' },
                { value: '3', label: '3 Stars — Average' },
                { value: '2', label: '2 Stars — Needs Work' },
                { value: '1', label: '1 Star — Poor' },
              ]}
            />
          </div>
          <InputField
            label="Place / Club / Service Name"
            name="target"
            value={form.target}
            onChange={(e) => setForm({ ...form, target: e.target.value })}
            placeholder="e.g. Nescafe Kiosk or WebDev Guild"
            required
          />
          <InputField
            label="Your Review"
            name="comment"
            as="textarea"
            value={form.comment}
            onChange={(e) => setForm({ ...form, comment: e.target.value })}
            placeholder="Share honest pros and cons for fellow students..."
            required
          />
          <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editingId ? 'Update Review' : 'Post Review'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
