import { Link } from 'react-router-dom';
import { CalendarDays, Compass, Building2, Clock, Bookmark, ClipboardList, Bell, Star } from 'lucide-react';
import { useAttendee } from '../../context/AttendeeContext';
import { Button } from '../../components/Button';
import { StatusBadge } from '../../components/admin/StatusBadge';
import './AttendeeShared.css';

export function AtDashboard() {
  const { profile, registrations, sessions, bookmarks, sessionRegistrations, notifications, unreadNotifCount } = useAttendee();

  const upcomingRegs = registrations.filter(r => r.status !== 'Cancelled').slice(0, 3);
  const bookmarkedSessions = sessions.filter(s => bookmarks.sessions.includes(s.id));
  const recommendedExhibitors = [
    { id: 'ex_001', companyName: 'NovaTech Systems', category: 'Technology', boothNumber: 'A-101', description: 'Enterprise AI and cloud infrastructure.' },
    { id: 'ex_003', companyName: 'CloudSphere Inc.', category: 'Cloud Services', boothNumber: 'A-102', description: 'Cloud migration and DevOps automation.' },
    { id: 'ex_004', companyName: 'DataMind Analytics', category: 'Data & AI', boothNumber: 'A-103', description: 'ML-powered business intelligence.' },
  ];
  const recentNotifs = notifications.slice(0, 3);

  const stats = [
    { icon: CalendarDays, label: 'Registered Events', value: registrations.filter(r => r.status !== 'Cancelled').length },
    { icon: Clock, label: 'Upcoming Sessions', value: sessionRegistrations.length },
    { icon: Bookmark, label: 'Bookmarked Sessions', value: bookmarks.sessions.length },
    { icon: ClipboardList, label: 'Registrations', value: registrations.length },
    { icon: Building2, label: 'Fav. Exhibitors', value: bookmarks.exhibitors.length },
    { icon: Bell, label: 'Unread Notifications', value: unreadNotifCount },
  ];

  return (
    <div className="at-page">
      {/* Welcome Banner */}
      <div className="at-card" style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(79,70,229,0.08))', borderColor: 'rgba(124,58,237,0.3)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
          <div>
            <p style={{ fontSize: 'var(--text-xs)', color: '#A78BFA', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Welcome Back</p>
            <h1 className="at-page-title" style={{ fontSize: 'var(--text-3xl)', marginTop: '4px' }}>Hello, {profile.firstName}! 👋</h1>
            <p className="at-page-subtitle">
              {profile.organization} · {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-2)' }}>
              You have <strong style={{ color: '#A78BFA' }}>{registrations.filter(r => r.status !== 'Cancelled').length} registered events</strong> and{' '}
              <strong style={{ color: '#A78BFA' }}>{sessionRegistrations.length} session registrations</strong>.
            </p>
          </div>
          <div className="at-page-actions">
            <Link to="/attendee/explore-events"><Button size="sm"><Compass size={15}/> Explore Events</Button></Link>
            <Link to="/attendee/schedule"><Button variant="outline" size="sm"><Clock size={15}/> View Schedule</Button></Link>
            <Link to="/attendee/exhibitors"><Button variant="ghost" size="sm">Discover Exhibitors</Button></Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="at-stats-grid">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="at-stat-card">
              <div className="at-stat-icon-wrap"><Icon size={20}/></div>
              <div className="at-stat-value">{s.value}</div>
              <div className="at-stat-label">{s.label}</div>
            </div>
          );
        })}
      </div>

      {/* Main Grid */}
      <div className="at-two-col">
        {/* Upcoming Events */}
        <div className="at-card">
          <div className="at-card-header">
            <h2 className="at-card-title" style={{ margin: 0 }}>My Upcoming Events</h2>
            <Link to="/attendee/events" className="at-card-link">View All</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {upcomingRegs.map(reg => (
              <div key={reg.id} style={{ display: 'flex', gap: 'var(--space-4)', padding: 'var(--space-3)', background: 'var(--color-bg-input)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', alignItems: 'center' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-lg)', background: 'rgba(124,58,237,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#A78BFA', flexShrink: 0 }}>
                  <CalendarDays size={20}/>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 600, color: 'var(--color-text-primary)', fontSize: 'var(--text-sm)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{reg.eventName}</p>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{new Date(reg.eventDate).toLocaleDateString()} · {reg.eventLocation}</p>
                </div>
                <StatusBadge status={reg.status}/>
              </div>
            ))}
            {upcomingRegs.length === 0 && <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', textAlign: 'center', padding: 'var(--space-6)' }}>No events registered yet.</p>}
          </div>
        </div>

        {/* Quick side column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {/* Bookmarked Sessions */}
          <div className="at-card">
            <div className="at-card-header">
              <h2 className="at-card-title" style={{ margin: 0 }}>Bookmarked Sessions</h2>
              <Link to="/attendee/bookmarks" className="at-card-link">All Bookmarks</Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {bookmarkedSessions.slice(0, 3).map(s => (
                <Link key={s.id} to={`/attendee/sessions/${s.id}`} style={{ textDecoration: 'none' }}>
                  <div style={{ padding: 'var(--space-3)', background: 'var(--color-bg-input)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', transition: 'border-color 0.15s' }}>
                    <p style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-text-primary)' }}>{s.title}</p>
                    <p style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>{s.startTime} · {s.location}</p>
                  </div>
                </Link>
              ))}
              {bookmarkedSessions.length === 0 && <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', textAlign: 'center', padding: 'var(--space-4)' }}>No bookmarks yet.</p>}
            </div>
          </div>

          {/* Recent Notifications */}
          <div className="at-card">
            <div className="at-card-header">
              <h2 className="at-card-title" style={{ margin: 0 }}>Recent Notifications</h2>
              <Link to="/attendee/notifications" className="at-card-link">View All</Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {recentNotifs.map(n => (
                <div key={n.id} style={{ fontSize: 'var(--text-xs)', color: n.read ? 'var(--color-text-muted)' : 'var(--color-text-secondary)', padding: 'var(--space-2)', borderLeft: n.read ? 'none' : '2px solid #A78BFA', paddingLeft: n.read ? 'var(--space-2)' : 'var(--space-3)' }}>
                  {n.message}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Exhibitors */}
      <div className="at-card">
        <div className="at-card-header">
          <h2 className="at-card-title" style={{ margin: 0 }}>Recommended Exhibitors</h2>
          <Link to="/attendee/exhibitors" className="at-card-link">View All Exhibitors</Link>
        </div>
        <div className="at-three-col">
          {recommendedExhibitors.map(ex => (
            <Link key={ex.id} to={`/attendee/exhibitors/${ex.id}`} style={{ textDecoration: 'none' }}>
              <div style={{ padding: 'var(--space-4)', background: 'var(--color-bg-input)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', transition: 'border-color 0.15s', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-md)', background: 'rgba(124,58,237,0.15)', color: '#A78BFA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>{ex.companyName[0]}</div>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)' }}>{ex.companyName}</p>
                    <p style={{ fontSize: '11px', color: '#A78BFA' }}>{ex.category} · Booth {ex.boothNumber}</p>
                  </div>
                </div>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{ex.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
