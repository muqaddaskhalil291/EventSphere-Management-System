import { useState } from 'react';
import { Bell, Check, CheckCheck, Filter, Calendar, MapPin, MessageSquare, AlertCircle } from 'lucide-react';
import { useExhibitor } from '../../context/ExhibitorContext';
import { Button } from '../../components/Button';
import './ExhibitorShared.css';

export function ExNotifications() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useExhibitor();
  const [filterType, setFilterType] = useState('All');

  const filteredNotifs = notifications.filter(n =>
    filterType === 'All' || n.type.toLowerCase() === filterType.toLowerCase()
  );

  const getIcon = (type) => {
    switch (type) {
      case 'approved': return <Check size={16} style={{ color: '#34d399' }} />;
      case 'rejected': return <AlertCircle size={16} style={{ color: '#f87171' }} />;
      case 'booth': return <MapPin size={16} style={{ color: 'var(--color-accent)' }} />;
      case 'message': return <MessageSquare size={16} style={{ color: '#818cf8' }} />;
      default: return <Bell size={16} style={{ color: 'var(--color-text-muted)' }} />;
    }
  };

  return (
    <div className="ex-page">
      <div className="ex-page-header">
        <div>
          <h1 className="ex-page-title">Notification Center</h1>
          <p className="ex-page-subtitle">Stay updated on your application reviews, booth assignments, and organizer updates</p>
        </div>
        <Button variant="outline" size="sm" onClick={markAllNotificationsRead}>
          <CheckCheck size={16} /> Mark All as Read
        </Button>
      </div>

      <div className="ex-filters-bar">
        <select
          className="ex-select"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="All">All Notifications</option>
          <option value="approved">Approved Applications</option>
          <option value="rejected">Rejected Applications</option>
          <option value="booth">Booth Updates</option>
          <option value="message">Messages</option>
          <option value="reminder">Reminders</option>
        </select>
      </div>

      <div className="ex-card" style={{ padding: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {filteredNotifs.map(n => (
            <div
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              style={{
                padding: 'var(--space-4) var(--space-6)',
                borderBottom: '1px solid var(--color-border)',
                background: n.read ? 'transparent' : 'rgba(6,182,212,0.04)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 'var(--space-4)',
                cursor: 'pointer',
                transition: 'background var(--transition-fast)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--color-bg-input)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyCenter: 'center', flexShrink: 0 }}>
                  {getIcon(n.type)}
                </div>
                <div>
                  <p style={{ fontSize: 'var(--text-sm)', color: n.read ? 'var(--color-text-secondary)' : 'var(--color-text-primary)', fontWeight: n.read ? 400 : 600 }}>
                    {n.message}
                  </p>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: '2px', display: 'block' }}>
                    {new Date(n.date).toLocaleString()}
                  </span>
                </div>
              </div>

              {!n.read && (
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-accent)', flexShrink: 0 }} />
              )}
            </div>
          ))}

          {filteredNotifs.length === 0 && (
            <div className="ex-table-empty">No notifications matching filter.</div>
          )}
        </div>
      </div>
    </div>
  );
}
