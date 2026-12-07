import { useParams, Link } from 'react-router-dom';
import { EVENTS_AND_CLUBS } from '../data/campusData';
import { useAuth } from '../context/AuthContext';
import { useStudentData } from '../context/StudentDataContext';
import { useToast } from '../context/ToastContext';
import Button from '../components/Button';

export default function EventDetailPage() {
  const { eventId } = useParams();
  const { user } = useAuth();
  const { registeredEvents, registerForEvent } = useStudentData();
  const { showToast } = useToast();

  const event = EVENTS_AND_CLUBS.find((e) => e.id === eventId);

  if (!event) {
    return (
      <div className="card empty-state">
        <h2>Event Not Found</h2>
        <p style={{ margin: '0.5rem 0 1rem' }}>No event matched ID: {eventId}</p>
        <Link to="/app/events">
          <Button>Back to Events & Clubs</Button>
        </Link>
      </div>
    );
  }

  const alreadyRegistered = registeredEvents.some((r) => r.eventId === event.id);

  const handleQuickRegister = () => {
    registerForEvent({
      eventId: event.id,
      eventTitle: event.title,
      studentName: user?.name || 'Student',
      email: user?.email || 'student@college.edu',
    });
    showToast(`Successfully registered for ${event.title}!`, 'success');
  };

  return (
    <div className="stack-md">
      <div>
        <Link to="/app/events">
          <Button variant="ghost" size="sm">← Back to Events & Clubs</Button>
        </Link>
      </div>

      <article className="card stack-md">
        <div className="row-between" style={{ flexWrap: 'wrap' }}>
          <div className="row-wrap">
            <span className="badge badge-info">{event.category}</span>
            <span className="badge badge-success">{event.fee}</span>
          </div>
          <span className="badge badge-neutral">{event.teamSize}</span>
        </div>

        <h1 className="page-title">{event.title}</h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem' }}>
          {event.description}
        </p>

        <div className="grid-3">
          <div className="card">
            <div className="kpi-title">Organizer</div>
            <div style={{ fontWeight: 700 }}>{event.organizer}</div>
          </div>
          <div className="card">
            <div className="kpi-title">Date & Time</div>
            <div style={{ fontWeight: 700 }}>{event.date} • {event.time}</div>
          </div>
          <div className="card">
            <div className="kpi-title">Venue</div>
            <div style={{ fontWeight: 700 }}>{event.venue}</div>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '0.5rem' }}>Highlights</h3>
          <ul style={{ paddingLeft: '1.25rem', color: 'var(--color-text-secondary)' }}>
            {event.highlights.map((item) => (
              <li key={item} style={{ marginBottom: '0.3rem' }}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="row-wrap">
          <Button disabled={alreadyRegistered} onClick={handleQuickRegister}>
            {alreadyRegistered ? 'Already Registered ✓' : 'Quick Register as Logged-in Student'}
          </Button>
        </div>
      </article>
    </div>
  );
}
