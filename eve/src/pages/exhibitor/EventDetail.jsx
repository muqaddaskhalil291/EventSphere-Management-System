import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Tag, Users, Map, CheckCircle2, ArrowRight } from 'lucide-react';
import { useExhibitor } from '../../context/ExhibitorContext';
import { events as initialEvents } from '../../data/events';
import { Button } from '../../components/Button';
import './ExhibitorShared.css';

export function ExEventDetail() {
  const { id } = useParams();
  const { applications } = useExhibitor();

  const event = initialEvents.find(e => String(e.id) === String(id)) || initialEvents[0];
  const existingApp = applications.find(a => a.eventId === String(event.id));

  return (
    <div className="ex-page">
      <Link to="/exhibitor/browse-events" className="ex-back-link">
        <ArrowLeft size={14} /> Back to Browse Events
      </Link>

      {/* Hero Banner */}
      <div className="ex-card" style={{ background: 'var(--gradient-card)', borderColor: 'rgba(6,182,212,0.3)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
          <div>
            <div style={{ display: 'inline-block', background: 'rgba(6,182,212,0.15)', color: 'var(--color-accent)', padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: 700, marginBottom: 'var(--space-3)' }}>
              {event.category || 'Tech Expo'}
            </div>
            <h1 className="ex-page-title" style={{ fontSize: 'var(--text-3xl)' }}>{event.title}</h1>
            <p className="ex-page-subtitle" style={{ fontSize: 'var(--text-base)', maxWidth: '600px', marginTop: 'var(--space-2)' }}>
              {event.description}
            </p>
          </div>

          <div>
            {existingApp ? (
              <div style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', padding: 'var(--space-3) var(--space-5)', borderRadius: 'var(--radius-xl)', color: '#34d399', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <CheckCircle2 size={18} />
                <span>Application Submitted ({existingApp.status})</span>
              </div>
            ) : (
              <Link to={`/exhibitor/events/${event.id}/apply`}>
                <Button size="lg">
                  Apply for This Event <ArrowRight size={18} />
                </Button>
              </Link>
            )}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)', marginTop: 'var(--space-6)', paddingTop: 'var(--space-6)', borderTop: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <div className="ex-stat-icon-wrap"><Calendar size={20} /></div>
            <div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Date</div>
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                {new Date(event.startDate || event.date).toLocaleDateString()}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <div className="ex-stat-icon-wrap"><MapPin size={20} /></div>
            <div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Location</div>
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                {event.location}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <div className="ex-stat-icon-wrap"><Map size={20} /></div>
            <div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Available Booths</div>
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                {event.boothsTotal ? (event.boothsTotal - (event.boothsBooked || 0)) : 12} Spaces Remaining
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {/* Highlights */}
          <div className="ex-card">
            <h2 className="ex-card-title">Expo Highlights & Benefits</h2>
            <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)', listStyle: 'none', padding: 0 }}>
              {[
                'Direct access to 5,000+ industry professionals',
                'Dedicated VIP exhibitor networking lounge',
                'Featured spot on digital event directory',
                'Lead capture mobile app integration',
                'Product presentation stage opportunities',
                '24/7 booth security & power setup included',
              ].map((item, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                  <CheckCircle2 size={16} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Schedule Preview */}
          <div className="ex-card">
            <h2 className="ex-card-title">Schedule Overview</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {[
                { time: 'Day 1 · 08:00 AM', title: 'Exhibitor Booth Setup & Badge Collection' },
                { time: 'Day 1 · 10:00 AM', title: 'Grand Opening & Floor Opens to Attendees' },
                { time: 'Day 1 · 02:00 PM', title: 'Keynote & Featured Product Demos' },
                { time: 'Day 2 · 10:00 AM', title: 'Networking Sessions & B2B Matchmaking' },
                { time: 'Day 2 · 05:00 PM', title: 'Closing Ceremony & Booth Dismantling' },
              ].map((s, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', padding: 'var(--space-3)', background: 'var(--color-bg-input)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
                  <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-accent)', minWidth: '130px' }}>{s.time}</span>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)' }}>{s.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="ex-card">
            <h2 className="ex-card-title">Organizer Info</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
              <div><strong>Organizer:</strong> Global Expo Management Ltd.</div>
              <div><strong>Contact Email:</strong> exhibitors@eventsphere.com</div>
              <div><strong>Support Hotline:</strong> +1 (800) 555-EXPO</div>
            </div>
          </div>

          <div className="ex-card">
            <h2 className="ex-card-title">Participating Exhibitors</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {['NovaTech Systems', 'CloudSphere Inc.', 'DataMind Analytics', 'Apex Robotics'].map((co, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--color-bg-input)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justify: 'center', fontSize: '11px', fontWeight: 700, color: 'var(--color-accent)' }}>
                    {co[0]}
                  </div>
                  <span>{co}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
