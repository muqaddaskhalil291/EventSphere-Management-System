import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from './Badge';
import './EventCard.css';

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

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function EventCard({ event, featured = false }) {
  const badgeVariant = categoryColorMap[event.category] || 'primary';
  const gradient = categoryGradients[event.category] || 'linear-gradient(135deg, #4F46E5, #7C3AED)';

  return (
    <div className={`event-card ${featured ? 'event-card-featured' : ''}`}>
      {/* Card Visual */}
      <div className="event-card-visual" style={{ background: gradient }}>
        <div className="event-card-overlay" />
        <div className="event-card-pattern" />
        <div className="event-card-meta-top">
          <Badge variant={badgeVariant}>{event.category}</Badge>
          {event.registrationOpen && (
            <span className="event-card-open-badge">
              <span className="event-card-dot" />
              Registration Open
            </span>
          )}
        </div>
        <div className="event-card-stats">
          <span className="event-stat">
            <Users size={12} />
            {event.attendees?.toLocaleString()}+ attendees
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="event-card-content">
        <h3 className="event-card-title">{event.title}</h3>
        <p className="event-card-description">{event.description}</p>

        <div className="event-card-details">
          <div className="event-detail-row">
            <Calendar size={14} />
            <span>{formatDate(event.date)}{event.endDate && ` — ${formatDate(event.endDate)}`}</span>
          </div>
          <div className="event-detail-row">
            <MapPin size={14} />
            <span>{event.location}, {event.country}</span>
          </div>
        </div>

        <Link to={`/events/${event.id}`} className="event-card-cta">
          <span>View Details</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
