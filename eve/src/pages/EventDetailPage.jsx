import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Calendar, MapPin, Users, Building2, Clock, Tag, Globe,
  ArrowLeft, CheckCircle, ChevronDown, ChevronUp, Map,
  AlertCircle, Ticket
} from 'lucide-react';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Modal } from '../components/Modal';
import { EventCard } from '../components/EventCard';
import { eventService } from '../services/eventService';
import './EventDetailPage.css';

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  });
}

const categoryColorMap = {
  Technology: 'primary',
  Healthcare: 'accent',
  Sustainability: 'success',
  Finance: 'warning',
  Creative: 'secondary',
  'Urban Tech': 'neutral',
};

const categoryGradients = {
  Technology: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
  Healthcare: 'linear-gradient(135deg, #0891B2 0%, #06B6D4 100%)',
  Sustainability: 'linear-gradient(135deg, #059669 0%, #10B981 100%)',
  Finance: 'linear-gradient(135deg, #D97706 0%, #F59E0B 100%)',
  Creative: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)',
  'Urban Tech': 'linear-gradient(135deg, #0F766E 0%, #14B8A6 100%)',
};

export function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [openDay, setOpenDay] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [registered, setRegistered] = useState(false);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      setError(null);
      try {
        // Fetch single event
        const foundEvent = await eventService.getEventById(id);
        setEvent(foundEvent);

        // Fetch all events to pick related
        const allRes = await eventService.getAllEvents();
        const allEvents = allRes.events || [];
        const relatedList = allEvents
          .filter((e) => e.id !== foundEvent.id && e.category === foundEvent.category)
          .slice(0, 3);
        setRelated(relatedList);
      } catch (err) {
        console.error('Failed to load event details:', err);
        setError(err.message || 'Event not found or failed to load.');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [id]);

  if (loading) {
    return (
      <div
        style={{
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#94A3B8',
        }}
      >
        <div
          style={{
            width: '40px',
            height: '40px',
            border: '3px solid rgba(99, 102, 241, 0.2)',
            borderTopColor: '#6366F1',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            marginBottom: '16px',
          }}
        />
        <p>Loading event details...</p>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="event-not-found">
        <div className="container">
          <h2>Event Not Found</h2>
          <p>{error || "The event you're looking for doesn't exist or has been removed."}</p>
          <Link to="/events">
            <Button variant="primary">Browse All Events</Button>
          </Link>
        </div>
      </div>
    );
  }

  const gradient = categoryGradients[event.category] || 'linear-gradient(135deg, #4F46E5, #7C3AED)';
  const badgeVariant = categoryColorMap[event.category] || 'primary';

  const handleRegister = () => {
    setRegistered(true);
    setShowModal(false);
  };

  return (
    <div className="event-detail-page">
      {/* Hero Banner */}
      <div className="event-detail-hero" style={{ background: gradient }}>
        <div className="event-detail-hero-overlay" />
        <div className="event-detail-hero-pattern" />
        <div className="container event-detail-hero-content">
          <Link to="/events" className="event-detail-back">
            <ArrowLeft size={16} />
            All Events
          </Link>
          <div className="event-detail-hero-body">
            <div className="event-detail-badges">
              <Badge variant={badgeVariant}>{event.category}</Badge>
              <Badge variant="neutral">{event.theme}</Badge>
              {event.registrationOpen && (
                <span className="event-open-chip">
                  <span className="event-detail-dot" />
                  Registration Open
                </span>
              )}
            </div>
            <h1 className="event-detail-title">{event.title}</h1>
            <p className="event-detail-subtitle">{event.subtitle}</p>
            <div className="event-detail-quick-info">
              <div className="event-quick-item">
                <Calendar size={16} />
                <span>{formatDate(event.date)}{event.endDate && ` — ${formatDate(event.endDate)}`}</span>
              </div>
              <div className="event-quick-item">
                <MapPin size={16} />
                <span>{event.location}, {event.country}</span>
              </div>
              <div className="event-quick-item">
                <Users size={16} />
                <span>{event.attendees?.toLocaleString()}+ expected attendees</span>
              </div>
              <div className="event-quick-item">
                <Building2 size={16} />
                <span>{event.exhibitors || 0}+ exhibitors</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="container event-detail-body">
        <div className="event-detail-grid">
          {/* Main Column */}
          <div className="event-detail-main">
            {/* About */}
            <section className="event-detail-section">
              <h2 className="event-section-title">About This Event</h2>
              <p className="event-section-text">{event.fullDescription}</p>
            </section>

            {/* Highlights */}
            {event.highlights?.length > 0 && (
              <section className="event-detail-section">
                <h2 className="event-section-title">Event Highlights</h2>
                <div className="event-highlights-grid">
                  {event.highlights.map((h, i) => (
                    <div key={i} className="event-highlight-item">
                      <CheckCircle size={16} />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Floor Plan Placeholder */}
            <section className="event-detail-section">
              <h2 className="event-section-title">Floor Plan</h2>
              <div className="floor-plan-placeholder">
                <Map size={40} />
                <p className="floor-plan-title">Interactive Floor Plan</p>
                <p className="floor-plan-desc">
                  The interactive floor plan will be available once the event configuration is finalized. Exhibitors can view booth locations and attendees can plan their visit.
                </p>
                <Button variant="outline" size="sm" disabled>
                  Floor Plan Coming Soon
                </Button>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="event-detail-sidebar">
            <div className="event-sidebar-card">
              <div className="event-sidebar-visual" style={{ background: gradient }}>
                <div className="sidebar-visual-overlay" />
                <p className="sidebar-visual-title">{event.title}</p>
              </div>

              <div className="event-sidebar-info">
                <div className="sidebar-info-row">
                  <Calendar size={15} />
                  <div>
                    <p className="sidebar-info-label">Date</p>
                    <p className="sidebar-info-value">
                      {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      {event.endDate && ` – ${new Date(event.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`}
                    </p>
                  </div>
                </div>
                <div className="sidebar-info-row">
                  <Clock size={15} />
                  <div>
                    <p className="sidebar-info-label">Opens At</p>
                    <p className="sidebar-info-value">{event.time}</p>
                  </div>
                </div>
                <div className="sidebar-info-row">
                  <MapPin size={15} />
                  <div>
                    <p className="sidebar-info-label">Venue</p>
                    <p className="sidebar-info-value">{event.venue}</p>
                    <p className="sidebar-info-sub">{event.city}, {event.country}</p>
                  </div>
                </div>
                <div className="sidebar-info-row">
                  <Tag size={15} />
                  <div>
                    <p className="sidebar-info-label">Theme</p>
                    <p className="sidebar-info-value">{event.theme}</p>
                  </div>
                </div>
                <div className="sidebar-info-row">
                  <Users size={15} />
                  <div>
                    <p className="sidebar-info-label">Expected Attendees</p>
                    <p className="sidebar-info-value">{event.attendees?.toLocaleString()}+</p>
                  </div>
                </div>
              </div>

              {registered ? (
                <div className="sidebar-registered">
                  <CheckCircle size={20} />
                  <div>
                    <p className="sidebar-reg-title">Successfully Registered!</p>
                    <p className="sidebar-reg-desc">Confirmation details will appear here after backend integration.</p>
                  </div>
                </div>
              ) : (
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={() => setShowModal(true)}
                  disabled={!event.registrationOpen}
                >
                  <Ticket size={18} />
                  {event.registrationOpen ? 'Register for Event' : 'Registration Coming Soon'}
                </Button>
              )}

              {!event.registrationOpen && (
                <p className="sidebar-soon-note">
                  Registration for this event will open soon. Check back later.
                </p>
              )}
            </div>
          </aside>
        </div>

        {/* Related Events */}
        {related.length > 0 && (
          <section className="event-related-section">
            <div className="event-related-header">
              <h2 className="event-section-title">Similar Events</h2>
              <Link to="/events" className="event-related-link">View All Events</Link>
            </div>
            <div className="event-related-grid">
              {related.map((ev) => (
                <EventCard key={ev.id} event={ev} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Registration Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Register for Event"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleRegister}>
              Confirm Registration
            </Button>
          </>
        }
      >
        <div className="reg-modal-body">
          <div className="reg-modal-event">
            <div className="reg-modal-dot" style={{ background: gradient }} />
            <div>
              <p className="reg-modal-name">{event.title}</p>
              <p className="reg-modal-date">
                {new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
          </div>
          <p className="reg-modal-note">
            This is a <strong>frontend-only demo</strong>. In the full system, this will create an attendee registration in the database and send a confirmation email.
          </p>
        </div>
      </Modal>
    </div>
  );
}
