import { Link } from 'react-router-dom';
import { Bell, Calendar, MessageSquare, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAttendee } from '../../context/AttendeeContext';
import { Button } from '../../components/Button';
import './AttendeeShared.css';

export function AtNotifications() {
  const { notifications, markRead, markAllRead } = useAttendee();

  const getIcon = (type) => {
    switch(type) {
      case 'registration': return <CheckCircle2 size={18} style={{ color: '#34d399' }}/>;
      case 'reminder': return <Calendar size={18} style={{ color: '#fbbf24' }}/>;
      case 'message': return <MessageSquare size={18} style={{ color: '#60a5fa' }}/>;
      case 'session': return <Bell size={18} style={{ color: '#A78BFA' }}/>;
      default: return <AlertCircle size={18} style={{ color: 'var(--color-text-secondary)' }}/>;
    }
  };

  const getBg = (type) => {
    switch(type) {
      case 'registration': return 'rgba(16,185,129,0.15)';
      case 'reminder': return 'rgba(245,158,11,0.15)';
      case 'message': return 'rgba(96,165,250,0.15)';
      case 'session': return 'rgba(124,58,237,0.15)';
      default: return 'var(--color-bg-input)';
    }
  };

  return (
    <div className="at-page">
      <div className="at-page-header">
        <div>
          <h1 className="at-page-title">Notifications</h1>
          <p className="at-page-subtitle">Stay updated on your registrations, schedules, and messages</p>
        </div>
        {notifications.some(n => !n.read) && (
          <Button variant="outline" size="sm" onClick={markAllRead}>Mark All as Read</Button>
        )}
      </div>

      <div className="at-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {notifications.map(n => (
            <div key={n.id} onClick={() => !n.read && markRead(n.id)} style={{ display: 'flex', gap: 'var(--space-4)', padding: 'var(--space-5)', borderBottom: '1px solid var(--color-border)', background: n.read ? 'transparent' : 'rgba(124,58,237,0.03)', cursor: n.read ? 'default' : 'pointer', transition: 'background 0.15s' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: getBg(n.type), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {getIcon(n.type)}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 'var(--text-sm)', color: n.read ? 'var(--color-text-secondary)' : 'var(--color-text-primary)', fontWeight: n.read ? 400 : 600, lineHeight: '1.5' }}>{n.message}</p>
                <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: 'var(--space-1)' }}>{new Date(n.date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</p>
              </div>
              {!n.read && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#A78BFA', marginTop: 'var(--space-2)' }}/>}
            </div>
          ))}
          {notifications.length === 0 && (
            <div className="at-empty-state" style={{ border: 'none' }}>
              <div className="at-empty-icon"><Bell size={32}/></div>
              <h3>No Notifications</h3>
              <p>You're all caught up!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
