import { Menu, Bell } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import { useExhibitor } from '../../context/ExhibitorContext';
import './ExhibitorHeader.css';

const crumbMap = {
  'exhibitor': 'Dashboard',
  'events': 'My Events',
  'browse-events': 'Browse Events',
  'booth': 'My Booth',
  'select': 'Select Booth',
  'profile': 'Company Profile',
  'products': 'Products & Services',
  'staff': 'Staff Management',
  'messages': 'Messages',
  'notifications': 'Notifications',
  'settings': 'Settings',
  'applications': 'Application Details',
  'apply': 'Apply for Event',
};

export function ExhibitorHeader({ toggleSidebar }) {
  const location = useLocation();
  const { notifications, profile } = useExhibitor();
  const unread = notifications.filter(n => !n.read).length;

  const parts = location.pathname.split('/').filter(Boolean);
  const current = parts[parts.length - 1];
  const pageName = crumbMap[current] || 'Exhibitor Portal';

  return (
    <header className="ex-header">
      <div className="ex-header-left">
        <button className="ex-header-menu-btn" onClick={toggleSidebar}>
          <Menu size={20} />
        </button>
        <div className="ex-header-breadcrumbs">
          <span className="ex-breadcrumb-root">Exhibitor</span>
          <span className="ex-breadcrumb-sep">/</span>
          <span className="ex-breadcrumb-current">{pageName}</span>
        </div>
      </div>

      <div className="ex-header-right">
        <Link to="/exhibitor/notifications" className="ex-header-icon-btn">
          <Bell size={18} />
          {unread > 0 && <span className="ex-header-notif-dot">{unread}</span>}
        </Link>
        <div className="ex-header-user">
          <div className="ex-header-avatar">{profile.logo}</div>
          <span className="ex-header-company">{profile.companyName}</span>
        </div>
      </div>
    </header>
  );
}
