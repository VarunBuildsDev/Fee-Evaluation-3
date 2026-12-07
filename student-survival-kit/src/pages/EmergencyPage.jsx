import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../context/ToastContext';
import { DEFAULT_EMERGENCY_CONTACTS } from '../data/campusData';
import Button from '../components/Button';
import InputField from '../components/InputField';
import Modal from '../components/Modal';

export default function EmergencyPage() {
  const [contacts, setContacts] = useLocalStorage('ssk_emergency_contacts', DEFAULT_EMERGENCY_CONTACTS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ title: '', number: '', category: 'Medical', available: '24/7', note: '' });
  const { showToast } = useToast();

  const handleCopy = async (number, title) => {
    try {
      await navigator.clipboard.writeText(number);
      showToast(`Copied ${title}: ${number}`, 'success');
    } catch {
      showToast(`${title}: ${number}`, 'info');
    }
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm({ title: '', number: '', category: 'Medical', available: '24/7', note: '' });
    setModalOpen(true);
  };

  const openEditModal = (contact) => {
    setEditingId(contact.id);
    setForm({
      title: contact.title,
      number: contact.number,
      category: contact.category,
      available: contact.available,
      note: contact.note,
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.number.trim()) {
      showToast('Contact title and phone number are required.', 'error');
      return;
    }

    if (editingId) {
      setContacts((prev) => prev.map((c) => (c.id === editingId ? { ...c, ...form } : c)));
      showToast('Emergency contact updated.', 'success');
    } else {
      setContacts((prev) => [{ ...form, id: `em-${Date.now()}` }, ...prev]);
      showToast('Emergency contact added.', 'success');
    }
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
    showToast('Contact removed.', 'info');
  };

  return (
    <div className="stack-md">
      <section className="emergency-banner">
        <div className="row-between" style={{ flexWrap: 'wrap' }}>
          <div>
            <h1>
              Campus Emergency & Safety Directory
            </h1>
            <p>
              Demo / Sample Data Notice: Campus phone numbers below are editable sample entries stored in <code>localStorage</code>. Replace them with your real college numbers before campus use.
            </p>
          </div>
          <div className="row-wrap">
            <Button variant="secondary" size="sm" onClick={openAddModal}>
              + Add Contact
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setContacts(DEFAULT_EMERGENCY_CONTACTS);
                showToast('Demo emergency contacts restored.', 'info');
              }}
            >
              Reset Defaults
            </Button>
          </div>
        </div>
      </section>

      <div className="grid-3">
        {contacts.map((contact) => (
          <article key={contact.id} className="card card-hover stack-sm">
            <div className="row-between">
              <span className="badge badge-danger">{contact.category}</span>
              <span className="badge badge-neutral">{contact.available}</span>
            </div>

            <h3 style={{ fontSize: '1.08rem' }}>{contact.title}</h3>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--color-danger)' }}>
              {contact.number}
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>{contact.note}</p>

            <div className="row-wrap" style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
              <a href={`tel:${contact.number.replace(/\s+/g, '')}`}>
                <Button size="sm" variant="danger">Call Now</Button>
              </a>
              <Button size="sm" variant="secondary" onClick={() => handleCopy(contact.number, contact.title)}>
                Copy
              </Button>
              <Button size="sm" variant="ghost" onClick={() => openEditModal(contact)}>
                Edit
              </Button>
              <Button size="sm" variant="ghost" onClick={() => handleDelete(contact.id)}>
                Delete
              </Button>
            </div>
          </article>
        ))}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Emergency Contact' : 'Add Emergency Contact'}>
        <form onSubmit={handleSave}>
          <InputField
            label="Contact Title"
            name="title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Hostel Warden Desk"
            required
          />
          <InputField
            label="Phone Number"
            name="number"
            value={form.number}
            onChange={(e) => setForm({ ...form, number: e.target.value })}
            placeholder="e.g. +91 98110-00999"
            required
          />
          <div className="grid-2">
            <InputField
              label="Category"
              name="category"
              as="select"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              options={['Medical', 'Security', 'Hospital', 'Helpline']}
            />
            <InputField
              label="Availability"
              name="available"
              value={form.available}
              onChange={(e) => setForm({ ...form, available: e.target.value })}
              placeholder="24/7"
            />
          </div>
          <InputField
            label="Location / Note"
            name="note"
            as="textarea"
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
            placeholder="Describe office location or instructions"
          />
          <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editingId ? 'Save Changes' : 'Add Contact'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
