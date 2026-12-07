import { useState } from 'react';
import { CAREER_RESOURCES } from '../data/campusData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../context/ToastContext';
import Tabs from '../components/Tabs';
import Button from '../components/Button';
import Modal from '../components/Modal';

const CAREER_TABS = [
  { id: 'resumes', label: 'Resume Templates' },
  { id: 'internships', label: 'Internship Websites' },
  { id: 'linkedin', label: 'LinkedIn Tips' },
  { id: 'interview', label: 'Interview Prep' },
];

export default function CareerResourcesPage() {
  const [activeTab, setActiveTab] = useState('resumes');
  const [previewTemplate, setPreviewTemplate] = useState(null);
  const [bookmarks, setBookmarks] = useLocalStorage('ssk_career_bookmarks', []);
  const { showToast } = useToast();

  const toggleBookmark = (name) => {
    setBookmarks((prev) =>
      prev.includes(name) ? prev.filter((b) => b !== name) : [...prev, name]
    );
  };

  const handleDownloadTemplate = (template) => {
    const blob = new Blob([template.templateText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${template.id}_resume_template.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Resume template downloaded!', 'success');
  };

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Resume & Career Resources</h1>
          <p className="page-subtitle">
            ATS resume templates, top internship portals, LinkedIn optimization, and interview prep roadmap.
          </p>
        </div>
        <span className="badge badge-primary">Saved Bookmarks: {bookmarks.length}</span>
      </div>

      <Tabs tabs={CAREER_TABS} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === 'resumes' && (
        <div className="grid-2">
          {CAREER_RESOURCES.resumeTemplates.map((tpl) => (
            <article key={tpl.id} className="card stack-sm">
              <span className="badge badge-info" style={{ alignSelf: 'flex-start' }}>{tpl.focus}</span>
              <h2 style={{ fontSize: '1.15rem' }}>{tpl.title}</h2>
              <ul style={{ paddingLeft: '1.2rem', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                {tpl.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="row-wrap" style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                <Button size="sm" variant="secondary" onClick={() => setPreviewTemplate(tpl)}>
                  Preview Structure
                </Button>
                <Button size="sm" onClick={() => handleDownloadTemplate(tpl)}>
                  Download (.txt)
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}

      {activeTab === 'internships' && (
        <div className="grid-3">
          {CAREER_RESOURCES.internshipSites.map((site) => {
            const saved = bookmarks.includes(site.name);
            return (
              <article key={site.name} className="card card-hover stack-sm">
                <div className="row-between">
                  <h3 style={{ fontSize: '1.08rem' }}>{site.name}</h3>
                  <Button size="sm" variant="ghost" onClick={() => toggleBookmark(site.name)}>
                    {saved ? '★ Saved' : '☆ Save'}
                  </Button>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
                  {site.bestFor}
                </p>
                <a href={site.url} target="_blank" rel="noreferrer" style={{ marginTop: 'auto' }}>
                  <Button size="sm" variant="outline" fullWidth>Visit Portal ↗</Button>
                </a>
              </article>
            );
          })}
        </div>
      )}

      {activeTab === 'linkedin' && (
        <section className="card stack-sm">
          <h2 style={{ fontSize: '1.15rem' }}>LinkedIn Profile Checklist for B.Tech Students</h2>
          {CAREER_RESOURCES.linkedinTips.map((tip, idx) => (
            <div key={tip} style={{ padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
              <strong>Tip {idx + 1}:</strong> {tip}
            </div>
          ))}
        </section>
      )}

      {activeTab === 'interview' && (
        <div className="grid-2">
          {CAREER_RESOURCES.interviewTopics.map((item) => (
            <article key={item.topic} className="card stack-sm">
              <span className="badge badge-primary" style={{ alignSelf: 'flex-start' }}>{item.topic}</span>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem' }}>
                <strong>Must-Know Concepts:</strong> {item.questions}
              </p>
            </article>
          ))}
        </div>
      )}

      <Modal
        isOpen={Boolean(previewTemplate)}
        onClose={() => setPreviewTemplate(null)}
        title={previewTemplate?.title || 'Resume Preview'}
      >
        <pre
          style={{
            whiteSpace: 'pre-wrap',
            fontFamily: 'monospace',
            fontSize: '0.84rem',
            padding: '1rem',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--color-surface-alt)',
            border: '1px solid var(--color-border)',
          }}
        >
          {previewTemplate?.templateText}
        </pre>
      </Modal>
    </div>
  );
}
