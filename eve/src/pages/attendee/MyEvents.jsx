import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, CalendarDays, MapPin, Eye, ClipboardList, Clock, Trash2 } from 'lucide-react';
import { useAttendee } from '../../context/AttendeeContext';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { Button } from '../../components/Button';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import './AttendeeShared.css';

export function AtMyEvents() {
  const { registrations, cancelRegistration } = useAttendee();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [cancelId, setCancelId] = useState(null);

  const filtered = registrations.filter(r => {
    const matchSearch = r.eventName.toLowerCase().includes(search.toLowerCase()) || r.eventLocation.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || r.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="at-page">
      <div className="at-page-header">
        <div>
          <h1 className="at-page-title">My Events</h1>
          <p className="at-page-subtitle">All events you are registered for</p>
        </div>
        <Link to="/attendee/explore-events"><Button size="sm"><Search size={15}/> Explore More Events</Button></Link>
      </div>

      <div className="at-filters-bar">
        <div className="at-search-wrap"><Search size={16} className="at-search-icon" /><input type="text" placeholder="Search events..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <select className="at-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="All">All Statuses</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Pending">Pending</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      <div className="at-cards-grid">
        {filtered.map(reg => (
          <div key={reg.id} className="at-card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div className="at-event-img-placeholder">
              <span className="at-cat-badge">Expo</span>
              <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 800, color: 'var(--color-text-primary)', textAlign: 'center' }}>{reg.eventName}</h3>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Reg ID: {reg.registrationCode || reg.id}</span>
              <StatusBadge status={reg.status} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>
              <span><CalendarDays size={12} style={{ display: 'inline', marginRight: '4px' }}/>{new Date(reg.eventDate).toLocaleDateString()}</span>
              <span><MapPin size={12} style={{ display: 'inline', marginRight: '4px' }}/>{reg.eventLocation}</span>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-2)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--color-border)', flexWrap: 'wrap' }}>
              <Link to={`/attendee/events/${reg.eventId}`} style={{ flex: 1 }}><Button variant="outline" size="sm" style={{ width: '100%', fontSize: 'var(--text-xs)' }}><Eye size={12}/> View Event</Button></Link>
              <Link to="/attendee/schedule" style={{ flex: 1 }}><Button variant="ghost" size="sm" style={{ width: '100%', fontSize: 'var(--text-xs)' }}><Clock size={12}/> Schedule</Button></Link>
              {reg.status !== 'Cancelled' && (
                <button className="at-icon-btn danger" title="Cancel Registration" onClick={() => setCancelId(reg.id)} style={{ flexShrink: 0 }}><Trash2 size={14}/></button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="at-empty-state">
          <div className="at-empty-icon"><CalendarDays size={32}/></div>
          <h3>No events found</h3>
          <p>Register for upcoming expos and events to see them here.</p>
          <Link to="/attendee/explore-events"><Button size="sm">Explore Events</Button></Link>
        </div>
      )}

      <ConfirmModal isOpen={!!cancelId} onClose={() => setCancelId(null)} onConfirm={() => { cancelRegistration(cancelId); setCancelId(null); }} title="Cancel Registration" message="Are you sure you want to cancel your registration for this event?" confirmText="Yes, Cancel Registration" />
    </div>
  );
}
