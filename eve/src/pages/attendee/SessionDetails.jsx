import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Users, Bookmark, CheckCircle2 } from 'lucide-react';
import { useAttendee } from '../../context/AttendeeContext';
import { Button } from '../../components/Button';
import './AttendeeShared.css';

export function AtSessionDetails() {
  const { id } = useParams();
  const { sessions, isSessionBookmarked, toggleSessionBookmark, isRegisteredForSession, registerForSession } = useAttendee();
  const session = sessions.find(s => s.id === id) || sessions[0];
  const bookmarked = isSessionBookmarked(session.id);
  const registered = isRegisteredForSession(session.id);
  const capacityPct = Math.round((session.registered / session.capacity) * 100);

  return (
    <div className="at-page">
      <Link to="/attendee/schedule" className="at-back-link"><ArrowLeft size={14}/> Back to Schedule</Link>

      <div className="at-page-header">
        <div>
          <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
            <span style={{ fontSize: '11px', background: 'rgba(124,58,237,0.15)', color: '#A78BFA', padding: '3px 10px', borderRadius: 'var(--radius-full)', fontWeight: 700 }}>{session.type}</span>
            <span style={{ fontSize: '11px', background: 'var(--color-bg-input)', color: 'var(--color-text-muted)', padding: '3px 10px', borderRadius: 'var(--radius-full)' }}>{session.topic}</span>
          </div>
          <h1 className="at-page-title">{session.title}</h1>
          <p className="at-page-subtitle">{session.eventName}</p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <Button variant="outline" size="sm" onClick={() => toggleSessionBookmark(session.id)}>
            <Bookmark size={15} fill={bookmarked ? '#A78BFA' : 'none'}/> {bookmarked ? 'Bookmarked' : 'Bookmark'}
          </Button>
          {registered ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', padding: 'var(--space-2) var(--space-4)', borderRadius: 'var(--radius-xl)', color: '#34d399', fontWeight: 600, fontSize: 'var(--text-sm)' }}>
              <CheckCircle2 size={16}/> Registered
            </div>
          ) : (
            <Button variant="primary" size="sm" onClick={() => registerForSession(session.id)}>Register for Session</Button>
          )}
        </div>
      </div>

      <div className="at-two-col">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="at-card">
            <h2 className="at-card-title">Session Overview</h2>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', lineHeight: '1.7' }}>{session.description}</p>
          </div>

          <div className="at-card">
            <h2 className="at-card-title">Speaker</h2>
            <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'flex-start' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(124,58,237,0.15)', color: '#A78BFA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>{session.speaker[0]}</div>
              <div>
                <p style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>{session.speaker}</p>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', lineHeight: '1.5', marginTop: 'var(--space-1)' }}>{session.speakerBio}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="at-card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <h2 className="at-card-title">Session Details</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', fontSize: 'var(--text-sm)' }}>
            {[
              { label: 'Date', val: new Date(session.date).toLocaleDateString() },
              { label: 'Time', val: `${session.startTime} — ${session.endTime}` },
              { label: 'Venue', val: session.location },
            ].map(({ label, val }) => (
              <div key={label}><span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{label}</span><p style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginTop: '2px' }}>{val}</p></div>
            ))}

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                <span>Registrations</span><span>{session.registered}/{session.capacity}</span>
              </div>
              <div style={{ height: '6px', borderRadius: 'var(--radius-full)', background: 'var(--color-bg-input)', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${capacityPct}%`, background: capacityPct > 80 ? '#f87171' : 'linear-gradient(90deg, #7C3AED, #A78BFA)', borderRadius: 'var(--radius-full)' }}/>
              </div>
              {capacityPct > 80 && <p style={{ fontSize: '10px', color: '#f87171', marginTop: '4px' }}>Almost full — register now!</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
