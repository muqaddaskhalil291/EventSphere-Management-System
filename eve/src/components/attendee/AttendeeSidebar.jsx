import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, CalendarDays, Compass, Building2, Map,
  Clock, Bookmark, ClipboardList, MessageSquare, Bell,
  Star, Settings, LogOut, Zap, X
} from 'lucide-react';
import { useAttendee } from '../../context/AttendeeContext';
import { useAuth } from '../../context/AuthContext';
import './AttendeeSidebar.css';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard',        to: '/attendee',                 end: true },
  { icon: CalendarDays,   label: 'My Events',         to: '/attendee/events' },
  { icon: Compass,        label: 'Explore Events',    to: '/attendee/explore-events' },
  { icon: Building2,      label: 'Exhibitors',        to: '/attendee/exhibitors' },
  { icon: Map,            label: 'Floor Plan',        to: '/attendee/floor-plan' },
  { icon: Clock,          label: 'Schedule',          to: '/attendee/schedule' },
  { icon: Bookmark,       label: 'My Bookmarks',      to: '/attendee/bookmarks' },
  { icon: ClipboardList,  label: 'My Registrations',  to: '/attendee/registrations' },
  { icon: MessageSquare,  label: 'Messages',          to: '/attendee/messages' },
  { icon: Bell,           label: 'Notifications',     to: '/attendee/notifications' },
  { icon: Star,           label: 'Feedback & Support',to: '/attendee/feedback' },
  { icon: Settings,       label: 'Settings',          to: '/attendee/settings' },
];

export function AttendeeSidebar({ isOpen, setIsOpen }) {
  const { profile, unreadNotifCount } = useAttendee();
  const { logout } = useAuth();

  return (
    <>
      {isOpen && <div className="at-sidebar-overlay" onClick={() => setIsOpen(false)} />}
      <aside className={`at-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="at-sidebar-header">
          <Link to="/attendee" className="at-sidebar-logo">
            <div className="at-sidebar-logo-icon"><Zap size={18} /></div>
            <span>Event<span className="at-logo-accent">Sphere</span></span>
          </Link>
          <button className="at-sidebar-close" onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="at-sidebar-role-chip">
          <Star size={12} />
          <span>Attendee Portal</span>
        </div>

        <nav className="at-sidebar-nav">
          <ul className="at-sidebar-nav-list">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => `at-sidebar-link ${isActive ? 'active' : ''}`}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                    {item.label === 'Notifications' && unreadNotifCount > 0 && (
                      <span className="at-nav-badge">{unreadNotifCount}</span>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="at-sidebar-footer">
          <div className="at-sidebar-user">
            <div className="at-sidebar-avatar">{profile.avatar}</div>
            <div className="at-sidebar-user-info">
              <p className="at-sidebar-user-name">{profile.fullName}</p>
              <p className="at-sidebar-user-org">{profile.organization}</p>
            </div>
          </div>
          <button type="button" onClick={() => { logout(); setIsOpen(false); }} className="at-sidebar-logout" style={{ background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left' }}>
            <LogOut size={16} /><span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
