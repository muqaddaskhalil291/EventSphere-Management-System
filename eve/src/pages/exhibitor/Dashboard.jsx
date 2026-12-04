import { Link } from 'react-router-dom';
import {
  CalendarDays, Building2, Package, Users, Search, Map, Plus
} from 'lucide-react';
import { useExhibitor } from '../../context/ExhibitorContext';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { Button } from '../../components/Button';
import './ExhibitorShared.css';
import './Dashboard.css';

export function ExDashboard() {
  const { profile, applications, products, staff, booths } = useExhibitor();

  const approvedApps = applications.filter(a => a.status === 'Approved').length;
  const pendingApps  = applications.filter(a => a.status === 'Pending').length;
  const myBooths     = booths.filter(b => b.status === 'MyBooth').length;

  const stats = [
    { icon: CalendarDays, label: 'Registered Events',    value: applications.length },
    { icon: CalendarDays, label: 'Active Applications',  value: pendingApps },
    { icon: Building2,    label: 'Approved Applications',value: approvedApps },
    { icon: Map,          label: 'Assigned Booths',       value: myBooths },
    { icon: Package,      label: 'Products / Services',   value: products.length },
    { icon: Users,        label: 'Staff Members',          value: staff.length },
  ];

  return (
    <div className="ex-page">
      {/* Welcome */}
      <div className="ex-dash-welcome">
        <div>
          <h1 className="ex-page-title">Welcome back, {profile.contactPerson}!</h1>
          <p className="ex-page-subtitle">
            {profile.companyName} · {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
        <div className="ex-page-actions">
          <Link to="/exhibitor/browse-events"><Button size="sm"><Search size={15}/> Browse Events</Button></Link>
          <Link to="/exhibitor/booth"><Button variant="outline" size="sm"><Map size={15}/> My Booth</Button></Link>
          <Link to="/exhibitor/profile"><Button variant="ghost" size="sm">Update Profile</Button></Link>
        </div>
      </div>

      {/* Stats */}
      <div className="ex-stats-grid">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="ex-stat-card">
              <div className="ex-stat-card-header">
                <div className="ex-stat-icon-wrap"><Icon size={20}/></div>
              </div>
              <div className="ex-stat-value">{s.value}</div>
              <div className="ex-stat-label">{s.label}</div>
            </div>
          );
        })}
      </div>

      <div className="ex-dash-grid">
        {/* Upcoming Events */}
        <div className="ex-card">
          <div className="ex-card-header">
            <h2 className="ex-card-title" style={{margin:0}}>My Event Applications</h2>
            <Link to="/exhibitor/events" className="ex-card-link">View All</Link>
          </div>
          <div className="ex-table-wrap">
            <table className="ex-table">
              <thead><tr>
                <th>Event</th><th>Date</th><th>Status</th><th>Booth</th><th></th>
              </tr></thead>
              <tbody>
                {applications.slice(0, 4).map(app => (
                  <tr key={app.id}>
                    <td className="font-semibold" style={{color:'var(--color-text-primary)'}}>{app.eventName}</td>
                    <td>{new Date(app.eventDate).toLocaleDateString()}</td>
                    <td><StatusBadge status={app.status}/></td>
                    <td>{app.boothNumber || <span style={{color:'var(--color-text-muted)'}}>—</span>}</td>
                    <td>
                      <Link to={`/exhibitor/applications/${app.id}`}>
                        <button className="ex-icon-btn" title="Details" style={{fontSize:'var(--text-xs)',width:'auto',padding:'0 8px'}}>Details</button>
                      </Link>
                    </td>
                  </tr>
                ))}
                {applications.length === 0 && (
                  <tr><td colSpan="5" className="ex-table-empty">No applications yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="ex-card">
          <h2 className="ex-card-title">Quick Actions</h2>
          <div className="ex-quick-actions">
            {[
              { label: 'Apply for New Event', to: '/exhibitor/browse-events', icon: CalendarDays },
              { label: 'Manage Booth',        to: '/exhibitor/booth',          icon: Map },
              { label: 'Add Product',         to: '/exhibitor/products',       icon: Package },
              { label: 'Add Staff Member',    to: '/exhibitor/staff',          icon: Users },
              { label: 'Contact Organizer',   to: '/exhibitor/messages',       icon: Search },
            ].map((qa) => {
              const Icon = qa.icon;
              return (
                <Link key={qa.label} to={qa.to} className="ex-quick-action-item">
                  <div className="ex-qa-icon"><Icon size={18}/></div>
                  <span>{qa.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
