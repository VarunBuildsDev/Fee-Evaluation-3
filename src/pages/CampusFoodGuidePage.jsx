import { useState, useMemo } from 'react';
import { INITIAL_FOOD_ITEMS } from '../data/campusData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useDebounce } from '../hooks/useDebounce';
import { useToast } from '../context/ToastContext';
import Tabs from '../components/Tabs';
import SearchBar from '../components/SearchBar';
import Button from '../components/Button';
import Modal from '../components/Modal';
import InputField from '../components/InputField';

const FOOD_TABS = [
  { id: 'all', label: 'All Food Spots' },
  { id: 'Canteen', label: 'Canteen Menu' },
  { id: 'budget', label: 'Budget Picks (≤ ₹80)' },
  { id: 'Nearby Cafe', label: 'Nearby Cafes' },
];

export default function CampusFoodGuidePage() {
  const [foodItems, setFoodItems] = useLocalStorage('ssk_food_guide', INITIAL_FOOD_ITEMS);
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 250);
  const [vegOnly, setVegOnly] = useState(false);
  const [sortBy, setSortBy] = useState('rating');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', place: '', category: 'Canteen', price: '', isVeg: true });
  const { showToast } = useToast();

  const filteredFood = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    const list = foodItems.filter((item) => {
      const matchesTab =
        activeTab === 'all' ||
        (activeTab === 'budget' ? item.price <= 80 : item.category === activeTab);
      const matchesSearch =
        !q || item.name.toLowerCase().includes(q) || item.place.toLowerCase().includes(q);
      const matchesVeg = !vegOnly || item.isVeg;
      return matchesTab && matchesSearch && matchesVeg;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return b.rating - a.rating;
    });
  }, [foodItems, activeTab, debouncedSearch, vegOnly, sortBy]);

  const handleUpvote = (id) => {
    setFoodItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              votes: item.votes + 1,
              rating: Number(Math.min(5, item.rating + 0.05).toFixed(2)),
            }
          : item
      )
    );
    showToast('Thanks for rating this campus dish!', 'success');
  };

  const openModal = (item = null) => {
    if (item) {
      setEditingId(item.id);
      setForm({
        name: item.name,
        place: item.place,
        category: item.category,
        price: String(item.price),
        isVeg: item.isVeg,
      });
    } else {
      setEditingId(null);
      setForm({ name: '', place: 'Main Canteen', category: 'Canteen', price: '', isVeg: true });
    }
    setModalOpen(true);
  };

  const handleSaveFood = (e) => {
    e.preventDefault();
    const priceNum = Number(form.price);
    if (!form.name.trim() || !form.place.trim() || !Number.isFinite(priceNum) || priceNum <= 0) {
      showToast('Please enter dish name, place, and valid price.', 'error');
      return;
    }

    if (editingId) {
      setFoodItems((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...item, ...form, price: priceNum } : item
        )
      );
      showToast('Food item updated!', 'success');
    } else {
      setFoodItems((prev) => [
        {
          id: `food-${Date.now()}`,
          name: form.name.trim(),
          place: form.place.trim(),
          category: form.category,
          price: priceNum,
          isVeg: form.isVeg,
          rating: 4.5,
          votes: 1,
          tags: priceNum <= 80 ? ['Budget Pick', 'Student Added'] : ['Student Added'],
        },
        ...prev,
      ]);
      showToast('Food item added to guide!', 'success');
    }
    setModalOpen(false);
  };

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Campus Food Guide</h1>
          <p className="page-subtitle">
            Sample canteen & cafe menu stored in <code>localStorage</code>—add, edit, or rate your favorite dishes.
          </p>
        </div>
        <Button onClick={() => openModal()}>+ Add Food Item</Button>
      </div>

      <Tabs tabs={FOOD_TABS} activeTab={activeTab} onChange={setActiveTab} />

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search dishes or cafes..."
          ariaLabel="Search campus food"
        />
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.9rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} />
          Pure Veg Only
        </label>
        <select
          className="form-control"
          style={{ width: 'auto' }}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort food items"
        >
          <option value="rating">Top Rated</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {filteredFood.length === 0 ? (
        <div className="empty-state">No food items match your current filter.</div>
      ) : (
        <div className="grid-3">
          {filteredFood.map((item) => (
            <article key={item.id} className="card card-hover stack-sm">
              <div className="row-between">
                <span className={`badge ${item.isVeg ? 'badge-success' : 'badge-danger'}`}>
                  {item.isVeg ? 'Veg' : 'Non-Veg'}
                </span>
                <span className="badge badge-warning">★ {item.rating.toFixed(1)} ({item.votes})</span>
              </div>

              <h3 style={{ fontSize: '1.05rem' }}>{item.name}</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
                {item.place} • <strong>{item.category}</strong>
              </p>

              <div className="row-between" style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--color-primary)' }}>
                  ₹{item.price}
                </span>
                <div className="row-wrap">
                  <Button size="sm" variant="secondary" onClick={() => handleUpvote(item.id)}>
                    👍 Rate
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => openModal(item)}>
                    Edit
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Food Item' : 'Add Food Item'}>
        <form onSubmit={handleSaveFood}>
          <InputField
            label="Dish Name"
            name="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Aloo Paratha with Curd"
            required
          />
          <InputField
            label="Canteen / Cafe Name"
            name="place"
            value={form.place}
            onChange={(e) => setForm({ ...form, place: e.target.value })}
            required
          />
          <div className="grid-2">
            <InputField
              label="Category"
              name="category"
              as="select"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              options={['Canteen', 'Nearby Cafe']}
            />
            <InputField
              label="Price (₹)"
              name="price"
              type="number"
              min="5"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              required
            />
          </div>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={form.isVeg}
              onChange={(e) => setForm({ ...form, isVeg: e.target.checked })}
            />
            Vegetarian Dish
          </label>
          <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editingId ? 'Update Item' : 'Add Item'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
