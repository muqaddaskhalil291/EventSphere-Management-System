import { useState, useEffect, useCallback } from 'react';
import { Button } from '../../components/Button';
import { notificationService } from '../../services/notificationService';
import { Bell, Check, Trash2, ShieldAlert, Award, FileText, Loader2 } from 'lucide-react';
import './Notifications.css';

export function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  const loadNotifications = useCallback(async () => {
    try {
      setLoading(true);
      const res = await notificationService.getMyNotifications(1, 50);
      setNotifications(res.notifications || []);
    } catch (err) {
      console.error('Failed to load admin notifications:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const handleMarkAsRead = async (id) => {
    try {
      await notificationService.markAsRead(id);
      setNotifications(prev =>
        prev.map((n) => (n.id === id || n._id === id ? { ...n, read: true, isRead: true } : n))
      );
    } catch (err) {
      console.error('Failed to mark notification as read:', err);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await notificationService.markAllAsRead();
      setNotifications(prev => prev.map((n) => ({ ...n, read: true, isRead: true })));
    } catch (err) {
      console.error('Failed to mark all notifications as read:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await notificationService.deleteNotification(id);
      setNotifications(prev => prev.filter((n) => n.id !== id && n._id !== id));
    } catch (err) {
      console.error('Failed to delete notification:', err);
    }
  };

  const filtered = notifications.filter((n) => {
    if (filter === 'All') return true;
    if (filter === 'Unread') return !n.read && !n.isRead;
    return n.type === filter.toLowerCase();
  });

  const getIcon = (type) => {
    if (type === 'system') return ShieldAlert;
    if (type === 'event' || type === 'registration') return Award;
    return Bell;
  };

  return (
    <div className="admin-notifications-page">
      <div className="notifications-header">
        <div>
          <h1 className="admin-page-title">Notification Center</h1>
          <p className="admin-page-subtitle">Manage system announcements, applications alert, and milestones.</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleMarkAllRead}>
          <Check size={14} /> Mark all as read
        </Button>
      </div>

      <div className="notifications-container">
        <div className="notifications-sidebar">
          <button className={`filter-nav-btn ${filter === 'All' ? 'active' : ''}`} onClick={() => setFilter('All')}>
            All Notifications
          </button>
          <button className={`filter-nav-btn ${filter === 'Unread' ? 'active' : ''}`} onClick={() => setFilter('Unread')}>
            Unread
          </button>
          <button className={`filter-nav-btn ${filter === 'System' ? 'active' : ''}`} onClick={() => setFilter('System')}>
            System Alerts
          </button>
          <button className={`filter-nav-btn ${filter === 'Event' ? 'active' : ''}`} onClick={() => setFilter('Event')}>
            Event Updates
          </button>
        </div>

        <div className="notifications-list-card">
          <div className="notifications-list">
            {loading ? (
              <div style={{ padding: '30px', textAlign: 'center', color: '#94A3B8' }}>
                <Loader2 size={24} className="animate-spin" style={{ margin: '0 auto 8px' }} />
                Loading notifications...
              </div>
            ) : (
              <>
                {filtered.map((n) => {
                  const IconComp = getIcon(n.type);
                  const isRead = n.read || n.isRead;
                  return (
                    <div key={n.id || n._id} className={`notification-item ${isRead ? 'read' : 'unread'}`}>
                      <div className="notification-icon-wrap">
                        <IconComp size={16} />
                      </div>
                      <div className="notification-body">
                        {n.title && <p style={{ fontWeight: 600, color: 'var(--color-text-primary)', fontSize: 'var(--text-sm)', marginBottom: '2px' }}>{n.title}</p>}
                        <p className="notification-msg">{n.message}</p>
                        <span className="notification-time">{new Date(n.createdAt || n.date || Date.now()).toLocaleString()}</span>
                      </div>
                      <div className="notification-actions">
                        {!isRead && (
                          <button 
                            className="icon-action-btn" 
                            title="Mark as read"
                            onClick={() => handleMarkAsRead(n.id || n._id)}
                          >
                            <Check size={14} />
                          </button>
                        )}
                        <button 
                          className="icon-action-btn danger" 
                          title="Delete"
                          onClick={() => handleDelete(n.id || n._id)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
                {filtered.length === 0 && (
                  <div className="notifications-empty">No notifications found.</div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Notifications;
