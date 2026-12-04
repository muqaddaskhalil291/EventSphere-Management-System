import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, CalendarDays, Search, Map, Building2,
  Package, Users, MessageSquare, Bell, Settings,
  LogOut, Zap, X
} from 'lucide-react';
import { useExhibitor } from '../../context/ExhibitorContext';
import { useAuth } from '../../context/AuthContext';
import './ExhibitorSidebar.css';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard',         to: '/exhibitor',                end: true },
  { icon: CalendarDays,   label: 'My Events',          to: '/exhibitor/events' },
  { icon: Search,         label: 'Browse Events',      to: '/exhibitor/browse-events' },
  { icon: Map,            label: 'My Booth',           to: '/exhibitor/booth' },
  { icon: Building2,      label: 'Company Profile',    to: '/exhibitor/profile' },
  { icon: Package,        label: 'Products & Services',to: '/exhibitor/products' },
  { icon: Users,          label: 'Staff Management',   to: '/exhibitor/staff' },
  { icon: MessageSquare,  label: 'Messages',           to: '/exhibitor/messages' },
  { icon: Bell,           label: 'Notifications',      to: '/exhibitor/notifications' },
  { icon: Settings,       label: 'Settings',           to: '/exhibitor/settings' },
];

export function ExhibitorSidebar({ isOpen, setIsOpen }) {
  const { profile, notifications } = useExhibitor();
  const { logout } = useAuth();
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      {isOpen && <div className="ex-sidebar-overlay" onClick={() => setIsOpen(false)} />}

      <aside className={`ex-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="ex-sidebar-header">
          <Link to="/exhibitor" className="ex-sidebar-logo">
            <div className="ex-sidebar-logo-icon"><Zap size={18} /></div>
            <span>Event<span className="logo-accent">Sphere</span></span>
          </Link>
          <button className="ex-sidebar-close" onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="ex-sidebar-role-chip">
          <Building2 size={12} />
          <span>Exhibitor Portal</span>
        </div>

        <nav className="ex-sidebar-nav">
          <ul className="ex-sidebar-nav-list">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => `ex-sidebar-link ${isActive ? 'active' : ''}`}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                    {item.label === 'Notifications' && unreadCount > 0 && (
                      <span className="ex-nav-badge">{unreadCount}</span>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ex-sidebar-footer">
          <div className="ex-sidebar-user">
            <div className="ex-sidebar-avatar">{profile.logo}</div>
            <div className="ex-sidebar-user-info">
              <p className="ex-sidebar-user-name">{profile.contactPerson}</p>
              <p className="ex-sidebar-user-company">{profile.companyName}</p>
            </div>
          </div>
          <button type="button" onClick={() => { logout(); setIsOpen(false); }} className="ex-sidebar-logout" style={{ background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left' }}>
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
