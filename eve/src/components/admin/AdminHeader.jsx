import { Menu, Search, Bell } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import './AdminHeader.css';

export function AdminHeader({ toggleSidebar }) {
  const location = useLocation();
  
  // Basic breadcrumb logic based on pathname
  const pathParts = location.pathname.split('/').filter(Boolean);
  const pageName = pathParts.length > 1 
    ? pathParts[1].charAt(0).toUpperCase() + pathParts[1].slice(1) 
    : 'Dashboard';

  return (
    <header className="admin-header">
      <div className="header-left">
        <button className="header-menu-btn" onClick={toggleSidebar}>
          <Menu size={20} />
        </button>
        <div className="header-breadcrumbs">
          <span className="breadcrumb-text">Admin</span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{pageName.replace('-', ' ')}</span>
        </div>
      </div>
      
      <div className="header-right">
        <div className="header-search">
          <Search size={16} className="header-search-icon" />
          <input type="text" placeholder="Search..." className="header-search-input" />
        </div>
        <button className="header-icon-btn">
          <Bell size={18} />
          <span className="header-notification-dot"></span>
        </button>
      </div>
    </header>
  );
}
