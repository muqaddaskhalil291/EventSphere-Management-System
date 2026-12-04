import { Menu, Bell } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import { useAttendee } from '../../context/AttendeeContext';
import './AttendeeHeader.css';

const crumbMap = {
  attendee: 'Dashboard', events: 'My Events', 'explore-events': 'Explore Events',
  exhibitors: 'Exhibitors', 'floor-plan': 'Floor Plan', schedule: 'Schedule',
  bookmarks: 'My Bookmarks', registrations: 'My Registrations', messages: 'Messages',
  notifications: 'Notifications', feedback: 'Feedback & Support', settings: 'Settings',
  sessions: 'Session Details', register: 'Register',
};

export function AttendeeHeader({ toggleSidebar }) {
  const location = useLocation();
  const { profile, unreadNotifCount } = useAttendee();
  const parts = location.pathname.split('/').filter(Boolean);
  const current = parts[parts.length - 1];
  const pageName = crumbMap[current] || 'Attendee Portal';

  return (
    <header className="at-header">
      <div className="at-header-left">
        <button className="at-header-menu-btn" onClick={toggleSidebar}><Menu size={20} /></button>
        <div className="at-header-breadcrumbs">
          <span className="at-breadcrumb-root">Attendee</span>
          <span className="at-breadcrumb-sep">/</span>
          <span className="at-breadcrumb-current">{pageName}</span>
        </div>
      </div>
      <div className="at-header-right">
        <Link to="/attendee/notifications" className="at-header-icon-btn">
          <Bell size={18} />
          {unreadNotifCount > 0 && <span className="at-header-badge">{unreadNotifCount}</span>}
        </Link>
        <div className="at-header-user">
          <div className="at-header-avatar">{profile.avatar}</div>
          <span className="at-header-name">{profile.fullName}</span>
        </div>
      </div>
    </header>
  );
}
