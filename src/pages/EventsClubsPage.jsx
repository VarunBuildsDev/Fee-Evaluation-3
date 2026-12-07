import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { EVENTS_AND_CLUBS } from '../data/campusData';
import { useAuth } from '../context/AuthContext';
import { useStudentData } from '../context/StudentDataContext';
import { useToast } from '../context/ToastContext';
import Tabs from '../components/Tabs';
import SearchBar from '../components/SearchBar';
import Button from '../components/Button';
import Modal from '../components/Modal';
import InputField from '../components/InputField';

const EVENT_TABS = [
  { id: 'all', label: 'All' },
  { id: 'Hackathon', label: 'Hackathons' },
  { id: 'Workshop', label: 'Workshops' },
  { id: 'Club', label: 'Technical Clubs' },
  { id: 'Event', label: 'Campus Events' },
];

export default function EventsClubsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const { user } = useAuth();
  const { registeredEvents, registerForEvent } = useStudentData();
  const { showToast } = useToast();

  const [regForm, setRegForm] = useState({
    studentName: user?.name || '',
    email: user?.email || '',
    phone: '',
    teamName: '',
  });

  const filteredEvents = useMemo(() => {
    const q = search.toLowerCase();
    return EVENTS_AND_CLUBS.filter((item) => {
      const matchesTab = activeTab === 'all' || item.category === activeTab;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.organizer.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });
  }, [activeTab, search]);

  const isRegistered = (eventId) =>
    registeredEvents.some((reg) => reg.eventId === eventId);

  const handleOpenReg = (evt) => {
    setSelectedEvent(evt);
    setRegForm({
      studentName: user?.name || '',
      email: user?.email || '',
      phone: '',
      teamName: '',
    });
  };

  const handleSubmitRegistration = (e) => {
    e.preventDefault();
    if (!regForm.studentName.trim() || !regForm.email.trim()) {
      showToast('Name and email are required.', 'error');
      return;
    }
    registerForEvent({
      eventId: selectedEvent.id,
      eventTitle: selectedEvent.title,
      ...regForm,
    });
    showToast(`Registered for ${selectedEvent.title}!`, 'success');
    setSelectedEvent(null);
  };

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Events, Hackathons & Technical Clubs</h1>
          <p className="page-subtitle">
            Discover campus opportunities, view full event pages, and register directly.
          </p>
        </div>
        <span className="badge badge-primary">
          My Registrations: {registeredEvents.length}
        </span>
      </div>

      <Tabs tabs={EVENT_TABS} activeTab={activeTab} onChange={setActiveTab} />

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search events, hackathons, or clubs..."
          ariaLabel="Search events and clubs"
        />
      </div>

      {filteredEvents.length === 0 ? (
        <div className="empty-state">No events or clubs match your search.</div>
      ) : (
        <div className="grid-3">
          {filteredEvents.map((evt) => {
            const registered = isRegistered(evt.id);
            return (
              <article key={evt.id} className="card card-hover stack-sm">
                <div className="row-between">
                  <span className="badge badge-info">{evt.category}</span>
                  <span className="badge badge-neutral">{evt.fee}</span>
                </div>
                <h3 style={{ fontSize: '1.08rem' }}>{evt.title}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--color-text-secondary)' }}>
                  {evt.description}
                </p>
                <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                  <div>📅 {evt.date} • {evt.time}</div>
                  <div>📍 {evt.venue}</div>
                </div>
                <div className="row-wrap" style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                  <Link to={`/app/events/${evt.id}`}>
                    <Button size="sm" variant="secondary">View Details</Button>
                  </Link>
                  <Button
                    size="sm"
                    disabled={registered}
                    onClick={() => handleOpenReg(evt)}
                  >
                    {registered ? 'Registered ✓' : 'Register'}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={`Register: ${selectedEvent?.title || ''}`}
      >
        <form onSubmit={handleSubmitRegistration}>
          <InputField
            label="Full Name"
            name="studentName"
            value={regForm.studentName}
            onChange={(e) => setRegForm({ ...regForm, studentName: e.target.value })}
            required
          />
          <InputField
            label="College Email"
            name="email"
            type="email"
            value={regForm.email}
            onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
            required
          />
          <InputField
            label="Phone Number"
            name="phone"
            value={regForm.phone}
            onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
            placeholder="+91 98XXXXXXXX"
          />
          <InputField
            label="Team / Club Interest Note (Optional)"
            name="teamName"
            value={regForm.teamName}
            onChange={(e) => setRegForm({ ...regForm, teamName: e.target.value })}
            placeholder="e.g. Solo or Team ByteSquad"
          />
          <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
            <Button variant="secondary" onClick={() => setSelectedEvent(null)}>Cancel</Button>
            <Button type="submit">Confirm Registration</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
