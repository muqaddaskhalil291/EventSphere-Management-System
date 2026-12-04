import { NavLink, Link } from 'react-router-dom';
import { 
  LayoutDashboard, CalendarDays, Building2, Map, 
  Clock, BarChart3, FileText, Bell, Settings, 
  LogOut, Zap, X
} from 'lucide-react';
import { adminUser } from '../../data/adminData';
import { useAuth } from '../../context/AuthContext';
import './AdminSidebar.css';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', to: '/admin', end: true },
  { icon: CalendarDays, label: 'Event Management', to: '/admin/events' },
  { icon: Building2, label: 'Exhibitors', to: '/admin/exhibitors' },
  { icon: Map, label: 'Booth Management', to: '/admin/booths' },
  { icon: Clock, label: 'Schedule', to: '/admin/schedule' },
  { icon: BarChart3, label: 'Analytics', to: '/admin/analytics' },
  { icon: FileText, label: 'Reports', to: '/admin/reports' },
  { icon: Bell, label: 'Notifications', to: '/admin/notifications' },
  { icon: Settings, label: 'Settings', to: '/admin/settings' },
];

export function AdminSidebar({ isOpen, setIsOpen }) {
  const { logout, user } = useAuth();
  const displayUser = user || adminUser;

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="admin-sidebar-overlay" 
          onClick={() => setIsOpen(false)}
        />
      )}
      
      <aside className={`admin-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <Link to="/admin" className="sidebar-logo">
            <div className="sidebar-logo-icon">
              <Zap size={18} />
            </div>
            <span className="sidebar-logo-text">
              Event<span className="logo-accent">Sphere</span>
            </span>
          </Link>
          <button className="sidebar-close" onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <ul className="sidebar-nav-list">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => 
                      `sidebar-link ${isActive ? 'active' : ''}`
                    }
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-user-avatar">
              {displayUser.avatar || displayUser.name?.charAt(0) || 'A'}
            </div>
            <div className="sidebar-user-info">
              <p className="sidebar-user-name">{displayUser.name}</p>
              <p className="sidebar-user-role">{displayUser.role || 'Admin'}</p>
            </div>
          </div>
          <button type="button" onClick={handleLogout} className="sidebar-logout" style={{ background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left' }}>
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
