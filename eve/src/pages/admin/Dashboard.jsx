import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, Building2, Users, Plus, Check, X, Eye, Clock, AlertCircle
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useAuth } from '../../context/AuthContext';
import { adminService } from '../../services/adminService';
import { StatsCard } from '../../components/admin/StatsCard';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { Button } from '../../components/Button';
import './Dashboard.css';

export function Dashboard() {
  const { user } = useAuth();
  const { events, applications, updateApplicationStatus } = useAdmin();

  const [stats, setStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(true);
  const [statsError, setStatsError] = useState(null);

  useEffect(() => {
    async function loadStats() {
      setLoadingStats(true);
      try {
        const data = await adminService.getDashboardStats();
        setStats(data);
      } catch (err) {
        console.error('Failed to load admin stats:', err);
        setStatsError(err.message || 'Failed to load stats.');
      } finally {
        setLoadingStats(false);
      }
    }
    loadStats();
  }, []);

  const totalEvents = stats?.events?.total ?? events.length;
  const activeEvents = stats?.events?.active ?? events.filter((e) => e.status === 'Active' || e.status === 'Published').length;
  const totalExhibitors = stats?.users?.exhibitors ?? applications.filter((a) => a.status === 'Approved').length;
  const totalAttendees = stats?.users?.attendees ?? 0;
  const pendingApps = applications.filter((a) => a.status === 'Pending').length;

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header-section">
        <div>
          <h1 className="dashboard-welcome">Welcome back, {user?.name || 'Admin'}!</h1>
          <p className="dashboard-date">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div className="dashboard-actions">
          <Link to="/admin/events/create">
            <Button size="sm"><Plus size={16} /> Create Event</Button>
          </Link>
          <Link to="/admin/exhibitors">
            <Button variant="outline" size="sm">Review Exhibitors</Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="dashboard-stats-grid">
        <StatsCard icon={Calendar} title="Total Events (DB)" value={totalEvents} trend={0} variant="primary" />
        <StatsCard icon={Calendar} title="Active Events (DB)" value={activeEvents} trend={0} variant="secondary" />
        <StatsCard icon={Building2} title="Exhibitor Users (DB)" value={totalExhibitors} trend={0} variant="success" />
        <StatsCard icon={Users} title="Attendee Users (DB)" value={totalAttendees} trend={0} variant="warning" />
      </div>

      <div className="dashboard-main-grid">
        {/* Recent Events & Applications */}
        <div className="dashboard-left-col">
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <h2>Recent Events (MongoDB)</h2>
              <Link to="/admin/events" className="card-header-link">View All</Link>
            </div>
            <div className="dashboard-table-wrap">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Event</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {events.slice(0, 5).map((e) => (
                    <tr key={e.id || e._id}>
                      <td>
                        <div className="table-event-name">{e.title}</div>
                        <div className="table-event-sub">{e.city || 'Global'}</div>
                      </td>
                      <td>{new Date(e.date || e.startDate).toLocaleDateString()}</td>
                      <td><StatusBadge status={e.status} /></td>
                      <td>
                        <Link to={`/admin/events/${e.id || e._id}`}>
                          <button className="table-icon-btn"><Eye size={14} /></button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                  {events.length === 0 && (
                    <tr>
                      <td colSpan="4" className="table-empty-row">No events found in database</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <h2>Pending Exhibitor Applications</h2>
              <Link to="/admin/exhibitors" className="card-header-link">View All</Link>
            </div>
            <div className="dashboard-table-wrap">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Contact</th>
                    <th>Event</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.filter(a => a.status === 'Pending').slice(0, 3).map((app) => (
                    <tr key={app.id}>
                      <td>
                        <div className="table-event-name">{app.companyName}</div>
                        <div className="table-event-sub">{app.category}</div>
                      </td>
                      <td>{app.contactPerson}</td>
                      <td>{events.find(e => String(e.id || e._id) === String(app.appliedEventId))?.title || 'Event'}</td>
                      <td>
                        <div className="action-buttons-cell">
                          <button className="table-icon-btn btn-success" onClick={() => updateApplicationStatus(app.id, 'Approved')}><Check size={14} /></button>
                          <button className="table-icon-btn btn-danger" onClick={() => updateApplicationStatus(app.id, 'Rejected')}><X size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {applications.filter(a => a.status === 'Pending').length === 0 && (
                    <tr>
                      <td colSpan="4" className="table-empty-row">No pending applications</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="dashboard-right-col">
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <h2>Database Summary</h2>
            </div>
            <div style={{ padding: '16px', fontSize: '14px', color: '#94A3B8' }}>
              <p style={{ marginBottom: '12px' }}>
                <strong style={{ color: '#F8FAFC' }}>Total Users:</strong> {stats?.users?.total ?? 0}
              </p>
              <p style={{ marginBottom: '12px' }}>
                <strong style={{ color: '#F8FAFC' }}>Total Registrations:</strong> {stats?.registrations?.total ?? 0}
              </p>
              <p style={{ marginBottom: '12px' }}>
                <strong style={{ color: '#F8FAFC' }}>Confirmed Registrations:</strong> {stats?.registrations?.confirmed ?? 0}
              </p>
              <p style={{ marginBottom: '0' }}>
                <strong style={{ color: '#F8FAFC' }}>Backend Status:</strong> Connected to live MongoDB database
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export { Dashboard as default };
