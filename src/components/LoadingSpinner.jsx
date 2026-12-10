export default function LoadingSpinner({ text = 'Loading...', fullPage = false }) {
  return (
    <div className={`spinner-wrapper ${fullPage ? 'full-page' : ''}`} role="status" aria-live="polite">
      <div className="spinner" />
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>{text}</p>
    </div>
  );
}
