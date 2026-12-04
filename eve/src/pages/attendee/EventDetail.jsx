import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Tag, Users, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAttendee } from '../../context/AttendeeContext';
import { events } from '../../data/events';
import { attendeeExhibitors } from '../../data/attendeeData';
import { Button } from '../../components/Button';
import './AttendeeShared.css';

export function AtEventDetail() {
  const { id } = useParams();
  const { isRegisteredForEvent } = useAttendee();
  const event = events.find(e => String(e.id) === String(id)) || events[0];
  const alreadyReg = isRegisteredForEvent(event.id);
  const eventExhibitors = attendeeExhibitors.filter(ex => ex.eventId === String(event.id));

  return (
    <div className="at-page">
      <Link to="/attendee/explore-events" className="at-back-link"><ArrowLeft size={14}/> Back to Explore Events</Link>

      {/* Banner */}
      <div className="at-card" style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(79,70,229,0.08))', borderColor: 'rgba(124,58,237,0.3)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-5)' }}>
          <div>
            <div style={{ display: 'inline-block', background: 'rgba(124,58,237,0.15)', color: '#A78BFA', padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: 700, marginBottom: 'var(--space-3)' }}>{event.category}</div>
            <h1 className="at-page-title" style={{ fontSize: 'var(--text-3xl)' }}>{event.title}</h1>
            <p className="at-page-subtitle" style={{ fontSize: 'var(--text-base)', marginTop: 'var(--space-2)', maxWidth: '600px' }}>{event.subtitle || event.description}</p>
          </div>
          {alreadyReg ? (
            <div style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', padding: 'var(--space-3) var(--space-5)', borderRadius: 'var(--radius-xl)', color: '#34d399', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <CheckCircle2 size={18}/> You are registered for this event
            </div>
          ) : (
            <Link to={`/attendee/events/${event.id}/register`}><Button size="lg">Register for Event <ArrowRight size={18}/></Button></Link>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 'var(--space-4)', marginTop: 'var(--space-6)', paddingTop: 'var(--space-5)', borderTop: '1px solid var(--color-border)' }}>
          {[
            { icon: Calendar, label: 'Date', val: `${new Date(event.date).toLocaleDateString()} — ${new Date(event.endDate || event.date).toLocaleDateString()}` },
            { icon: MapPin, label: 'Venue', val: event.location },
            { icon: Tag, label: 'Theme', val: event.theme || event.category },
            { icon: Users, label: 'Capacity', val: `${event.capacity || '5,000'} attendees` },
          ].map(({ icon: Icon, label, val }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <div className="at-stat-icon-wrap"><Icon size={20}/></div>
              <div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{label}</div>
                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>{val}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="at-two-col">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {/* Description */}
          <div className="at-card">
            <h2 className="at-card-title">About This Event</h2>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', lineHeight: '1.7' }}>{event.fullDescription || event.description}</p>
          </div>
          {/* Highlights */}
          {event.highlights && (
            <div className="at-card">
              <h2 className="at-card-title">Event Highlights</h2>
              <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 'var(--space-3)', listStyle: 'none', padding: 0 }}>
                {event.highlights.map((h, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                    <CheckCircle2 size={15} style={{ color: '#A78BFA', flexShrink: 0 }}/>{h}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {/* Participating Exhibitors */}
          {eventExhibitors.length > 0 && (
            <div className="at-card">
              <h2 className="at-card-title">Participating Exhibitors</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 'var(--space-3)' }}>
                {eventExhibitors.map(ex => (
                  <Link key={ex.id} to={`/attendee/exhibitors/${ex.id}`} style={{ textDecoration: 'none' }}>
                    <div style={{ padding: 'var(--space-3)', background: 'var(--color-bg-input)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: 'var(--radius-md)', background: 'rgba(124,58,237,0.15)', color: '#A78BFA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, flexShrink: 0 }}>{ex.logo}</div>
                      <div>
                        <p style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-text-primary)' }}>{ex.companyName}</p>
                        <p style={{ fontSize: '10px', color: 'var(--color-text-muted)' }}>Booth {ex.boothNumber}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="at-card">
            <h2 className="at-card-title">Quick Actions</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {[
                { label: 'View Full Schedule', to: '/attendee/schedule' },
                { label: 'View Exhibitors', to: '/attendee/exhibitors' },
                { label: 'Explore Floor Plan', to: '/attendee/floor-plan' },
              ].map(({ label, to }) => (
                <Link key={label} to={to}><Button variant="outline" size="sm" style={{ width: '100%', fontSize: 'var(--text-xs)' }}>{label}</Button></Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
