import { useState, useMemo } from 'react';
import { DEFAULT_PACKING_ITEMS } from '../data/campusData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../context/ToastContext';
import Button from '../components/Button';

const PACKING_CATEGORIES = ['All', 'Clothes', 'Charger', 'Documents', 'Laptop', 'Medicines', 'Personal Essentials'];

export default function PackingChecklistPage() {
  const [items, setItems] = useLocalStorage('ssk_packing_list', DEFAULT_PACKING_ITEMS);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Personal Essentials');
  const { showToast } = useToast();

  const packedCount = useMemo(() => items.filter((i) => i.packed).length, [items]);
  const progress = items.length > 0 ? Math.round((packedCount / items.length) * 100) : 0;

  const visibleItems = useMemo(
    () => items.filter((i) => categoryFilter === 'All' || i.category === categoryFilter),
    [items, categoryFilter]
  );

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newName.trim()) {
      showToast('Enter an item name first.', 'error');
      return;
    }
    setItems((prev) => [
      { id: `pk-${Date.now()}`, name: newName.trim(), category: newCategory, packed: false },
      ...prev,
    ]);
    setNewName('');
    showToast('Item added to packing checklist!', 'success');
  };

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Hostel & Campus Packing Checklist</h1>
          <p className="page-subtitle">
            Never forget your charger, ID card, laptop, or medicines when moving to hostel or visiting home.
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            setItems(DEFAULT_PACKING_ITEMS);
            showToast('Default packing checklist restored.', 'info');
          }}
        >
          Reset Defaults
        </Button>
      </div>

      <section className="card">
        <div className="row-between" style={{ marginBottom: '0.5rem' }}>
          <strong>Packing Progress</strong>
          <span>{packedCount} / {items.length} packed ({progress}%)</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </section>

      <form onSubmit={handleAddItem} className="card row-wrap">
        <input
          type="text"
          className="form-control"
          style={{ flex: 2, minWidth: '200px' }}
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Add custom item (e.g. Extension Board, Raincoat)..."
          aria-label="Custom packing item"
        />
        <select
          className="form-control"
          style={{ flex: 1, minWidth: '160px' }}
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          aria-label="Packing category"
        >
          {PACKING_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <Button type="submit">+ Add Item</Button>
      </form>

      <div className="row-wrap">
        {PACKING_CATEGORIES.map((cat) => (
          <Button
            key={cat}
            size="sm"
            variant={categoryFilter === cat ? 'primary' : 'secondary'}
            onClick={() => setCategoryFilter(cat)}
          >
            {cat}
          </Button>
        ))}
      </div>

      <div className="grid-2">
        {visibleItems.map((item) => (
          <div key={item.id} className={`todo-item ${item.packed ? 'completed' : ''}`}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', cursor: 'pointer', flex: 1 }}>
              <input
                type="checkbox"
                checked={item.packed}
                onChange={() =>
                  setItems((prev) =>
                    prev.map((p) => (p.id === item.id ? { ...p, packed: !p.packed } : p))
                  )
                }
              />
              <div>
                <div className="todo-title" style={{ fontWeight: 600 }}>{item.name}</div>
                <span className="badge badge-neutral">{item.category}</span>
              </div>
            </label>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setItems((prev) => prev.filter((p) => p.id !== item.id))}
            >
              Remove
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
