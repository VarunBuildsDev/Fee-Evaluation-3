import { useState, useMemo } from 'react';
import { CAMPUS_ZONES } from '../data/campusData';
import SearchBar from '../components/SearchBar';
import Button from '../components/Button';

export default function CampusNavigationPage() {
  const [selectedId, setSelectedId] = useState(CAMPUS_ZONES[0].id);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [search, setSearch] = useState('');

  const categories = ['All', 'Academics', 'Library', 'Food', 'Hostels', 'Parking', 'Support', 'Recreation'];

  const visibleZones = useMemo(() => {
    const q = search.toLowerCase();
    return CAMPUS_ZONES.filter((zone) => {
      const matchesCat = categoryFilter === 'All' || zone.category === categoryFilter;
      const matchesQ =
        !q ||
        zone.name.toLowerCase().includes(q) ||
        zone.facilities.some((f) => f.toLowerCase().includes(q));
      return matchesCat && matchesQ;
    });
  }, [categoryFilter, search]);

  const selectedZone =
    CAMPUS_ZONES.find((z) => z.id === selectedId) || visibleZones[0] || CAMPUS_ZONES[0];

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Campus Navigation Map</h1>
          <p className="page-subtitle">
            Interactive CSS Grid campus layout. Click any block, library, cafeteria, hostel, or parking zone for directions.
          </p>
        </div>
      </div>

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search block, library, Wi-Fi, hostel..."
          ariaLabel="Search campus locations"
        />
        <div className="row-wrap">
          {categories.map((cat) => (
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
      </div>

      <section className="campus-map-grid" aria-label="Interactive campus map">
        {visibleZones.map((zone) => (
          <button
            key={zone.id}
            type="button"
            className={`campus-zone-btn ${selectedZone.id === zone.id ? 'selected' : ''}`}
            onClick={() => setSelectedId(zone.id)}
          >
            <div className="row-between" style={{ width: '100%' }}>
              <span className="badge badge-primary">{zone.shortCode}</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                {zone.category}
              </span>
            </div>
            <strong style={{ fontSize: '0.96rem', marginTop: '0.25rem' }}>{zone.name}</strong>
            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
              {zone.timings}
            </span>
          </button>
        ))}
      </section>

      {selectedZone && (
        <section className="card stack-sm" aria-live="polite">
          <div className="row-between" style={{ flexWrap: 'wrap' }}>
            <div>
              <span className="badge badge-info">{selectedZone.category}</span>
              <h2 style={{ fontSize: '1.3rem', marginTop: '0.35rem' }}>{selectedZone.name}</h2>
            </div>
            <span className="badge badge-neutral">{selectedZone.floorInfo}</span>
          </div>

          <p>
            <strong>Timings:</strong> {selectedZone.timings}
          </p>
          <p>
            <strong>Directions from Main Gate:</strong> {selectedZone.directions}
          </p>

          <div>
            <strong>Key Facilities:</strong>
            <div className="row-wrap" style={{ marginTop: '0.45rem' }}>
              {selectedZone.facilities.map((fac) => (
                <span key={fac} className="badge badge-success">✓ {fac}</span>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
