import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, Eye, CalendarDays, X } from 'lucide-react';
import { useAttendee } from '../../context/AttendeeContext';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { Button } from '../../components/Button';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import './AttendeeShared.css';

export function AtRegistrations() {
  const { registrations, cancelRegistration } = useAttendee();
  const [cancelId, setCancelId] = useState(null);

  return (
    <div className="at-page">
      <div className="at-page-header">
        <div>
          <h1 className="at-page-title">My Registrations</h1>
          <p className="at-page-subtitle">Track all your event registrations, IDs, and statuses</p>
        </div>
      </div>

      <div className="at-table-card">
        <div className="at-table-wrap">
          <table className="at-table">
            <thead>
              <tr><th>Event</th><th>Registration ID</th><th>Registered On</th><th>Event Date</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {registrations.map(reg => (
                <tr key={reg.id}>
                  <td><span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{reg.eventName}</span></td>
                  <td><code style={{ fontSize: 'var(--text-xs)', color: '#A78BFA', background: 'rgba(124,58,237,0.1)', padding: '2px 6px', borderRadius: '4px' }}>{reg.registrationCode || reg.id}</code></td>
                  <td>{new Date(reg.registrationDate).toLocaleDateString()}</td>
                  <td>{new Date(reg.eventDate).toLocaleDateString()}</td>
                  <td><StatusBadge status={reg.status}/></td>
                  <td>
                    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                      <Link to={`/attendee/events/${reg.eventId}`}><button className="at-icon-btn" title="View Event"><Eye size={14}/></button></Link>
                      {reg.status !== 'Cancelled' && (
                        <button className="at-icon-btn danger" title="Cancel" onClick={() => setCancelId(reg.id)}><X size={14}/></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {registrations.length === 0 && <tr><td colSpan="6" className="at-table-empty">No registrations yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal isOpen={!!cancelId} onClose={() => setCancelId(null)} onConfirm={() => { cancelRegistration(cancelId); setCancelId(null); }} title="Cancel Registration" message="Are you sure you want to cancel this registration?" confirmText="Cancel Registration" />
    </div>
  );
}
