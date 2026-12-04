import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Edit2, Map, Clock, Eye, Users, Building2, LayoutGrid } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { eventService } from '../../services/eventService';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { Button } from '../../components/Button';
import './EventDetails.css';

export function EventDetails() {
  const { id } = useParams();
  const { applications, booths } = useAdmin();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadEvent() {
      setLoading(true);
      setError(null);
      try {
        const ev = await eventService.getEventById(id);
        setEvent(ev);
      } catch (err) {
        console.error('Failed to load event details for admin:', err);
        setError(err.message || 'Event not found.');
      } finally {
        setLoading(false);
      }
    }
    loadEvent();
  }, [id]);

  if (loading) {
    return (
      <div className="admin-details-page" style={{ color: '#94A3B8' }}>
        <p>Loading event details from database...</p>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="admin-details-page">
        <Link to="/admin/events" className="back-link"><ArrowLeft size={16} /> Back to Events</Link>
        <p style={{ color: '#EF4444', marginTop: '16px' }}>{error || 'Event not found.'}</p>
      </div>
    );
  }

  // Calculate detailed stats
  const eventExhibitorsCount = applications.filter((app) => String(app.appliedEventId) === String(id) && app.status === 'Approved').length;
  const eventBooths = booths.filter((b) => String(b.eventId) === String(id));
  const totalBooths = eventBooths.length;
  const occupiedBooths = eventBooths.filter((b) => b.status === 'Occupied' || b.status === 'occupied').length;
  const occupancyRate = totalBooths > 0 ? Math.round((occupiedBooths / totalBooths) * 100) : 0;

  return (
    <div className="admin-details-page">
      <div className="details-header">
        <div>
          <Link to="/admin/events" className="back-link">
            <ArrowLeft size={16} /> Back to Events
          </Link>
          <div className="title-row">
            <h1 className="admin-page-title">{event.title}</h1>
            <StatusBadge status={event.status} />
          </div>
          <p className="admin-page-subtitle">{event.subtitle || event.description}</p>
        </div>
        <div className="details-actions">
          <Link to={`/admin/events/${event.id}/edit`}>
            <Button variant="outline" size="sm"><Edit2 size={14} /> Edit Event</Button>
          </Link>
          <Link to={`/events/${event.id}`} target="_blank">
            <Button variant="outline" size="sm"><Eye size={14} /> View Public Page</Button>
          </Link>
        </div>
      </div>

      <div className="details-stats-grid">
        <div className="details-stat-card">
          <Users className="stat-icon" size={24} />
          <div>
            <p className="stat-label">Expected Attendees</p>
            <p className="stat-value">{event.attendees?.toLocaleString() || 0}</p>
          </div>
        </div>
        <div className="details-stat-card">
          <Building2 className="stat-icon" size={24} />
          <div>
            <p className="stat-label">Approved Exhibitors</p>
            <p className="stat-value">{eventExhibitorsCount}</p>
          </div>
        </div>
        <div className="details-stat-card">
          <LayoutGrid className="stat-icon" size={24} />
          <div>
            <p className="stat-label">Booth Occupancy</p>
            <p className="stat-value">{occupiedBooths}/{totalBooths} ({occupancyRate}%)</p>
          </div>
        </div>
      </div>

      <div className="details-grid">
        <div className="details-main-col">
          <div className="details-card">
            <h2>About this Event</h2>
            <p className="event-full-desc">{event.fullDescription || event.description}</p>
          </div>

          <div className="details-card">
            <h2>Quick Actions</h2>
            <div className="quick-actions-grid">
              <Link to="/admin/booths" className="quick-action-button-card">
                <Map size={24} />
                <div>
                  <h3>Manage Booths</h3>
                  <p>Assign and view floor plan</p>
                </div>
              </Link>
              <Link to="/admin/schedule" className="quick-action-button-card">
                <Clock size={24} />
                <div>
                  <h3>Manage Schedule</h3>
                  <p>Configure event timeline</p>
                </div>
              </Link>
            </div>
          </div>
        </div>

        <div className="details-sidebar-col">
          <div className="details-card">
            <h2>Location & Timing</h2>
            <div className="sidebar-info-list">
              <div className="sidebar-info-item">
                <span className="info-label">Start Date:</span>
                <span className="info-value">{new Date(event.date).toLocaleDateString()}</span>
              </div>
              <div className="sidebar-info-item">
                <span className="info-label">End Date:</span>
                <span className="info-value">{event.endDate ? new Date(event.endDate).toLocaleDateString() : 'N/A'}</span>
              </div>
              <div className="sidebar-info-item">
                <span className="info-label">Opening Time:</span>
                <span className="info-value">{event.time || 'N/A'}</span>
              </div>
              <div className="sidebar-info-item">
                <span className="info-label">Venue:</span>
                <span className="info-value">{event.venue || event.location}</span>
              </div>
              <div className="sidebar-info-item">
                <span className="info-label">City:</span>
                <span className="info-value">{event.city || 'Global'}, {event.country || 'USA'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export { EventDetails as default };
