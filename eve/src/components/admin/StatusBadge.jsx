import './StatusBadge.css';

export function StatusBadge({ status }) {
  if (!status) return null;
  const normalized = String(status).toLowerCase();

  let variant = 'neutral';
  let label = status;

  if (['upcoming', 'active', 'approved', 'confirmed', 'available', 'published', 'read'].includes(normalized)) {
    variant = 'success';
  } else if (['pending', 'draft', 'reserved', 'withdrawn', 'unread'].includes(normalized)) {
    variant = 'warning';
  } else if (['occupied', 'mybooth', 'completed', 'info'].includes(normalized)) {
    variant = 'info';
  } else if (['rejected', 'cancelled', 'canceled'].includes(normalized)) {
    variant = 'danger';
  }

  // Capitalize nicely if string is lowercase key
  if (label === label.toLowerCase()) {
    label = label.charAt(0).toUpperCase() + label.slice(1);
  }

  return (
    <span className={`status-badge badge-${variant}`}>
      <span className="status-badge-dot" />
      {label}
    </span>
  );
}
