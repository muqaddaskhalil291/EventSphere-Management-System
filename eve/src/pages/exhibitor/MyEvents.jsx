import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Calendar, MapPin, Eye, FileText, Map, Trash2 } from 'lucide-react';
import { useExhibitor } from '../../context/ExhibitorContext';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { Button } from '../../components/Button';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import './ExhibitorShared.css';

export function ExMyEvents() {
  const { applications, withdrawApplication } = useExhibitor();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [withdrawId, setWithdrawId] = useState(null);

  const filteredApps = applications.filter(app => {
    const matchesSearch = app.eventName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          app.eventLocation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || app.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="ex-page">
      <div className="ex-page-header">
        <div>
          <h1 className="ex-page-title">My Events</h1>
          <p className="ex-page-subtitle">Manage your event applications, participation, and booth details</p>
        </div>
        <Link to="/exhibitor/browse-events">
          <Button size="sm"><Search size={15}/> Browse New Events</Button>
        </Link>
      </div>

      {/* Filters Bar */}
      <div className="ex-filters-bar">
        <div className="ex-search-wrap">
          <Search size={16} className="ex-search-icon" />
          <input
            type="text"
            placeholder="Search my events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="ex-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Approved">Approved</option>
          <option value="Pending">Pending</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Events Grid / List */}
      <div className="ex-events-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 'var(--space-5)' }}>
        {filteredApps.map(app => (
          <div key={app.id} className="ex-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-accent)', fontWeight: 600, textTransform: 'uppercase' }}>
                  {app.category || 'Expo'}
                </span>
                <StatusBadge status={app.status} />
              </div>

              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
                {app.eventName}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', margin: 'var(--space-3) 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <Calendar size={14} style={{ color: 'var(--color-text-muted)' }} />
                  <span>{new Date(app.eventDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <MapPin size={14} style={{ color: 'var(--color-text-muted)' }} />
                  <span>{app.eventLocation}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <Map size={14} style={{ color: 'var(--color-text-muted)' }} />
                  <span>Booth: <strong>{app.boothNumber || 'Not Assigned'}</strong></span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-2)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--color-border)', flexWrap: 'wrap' }}>
              <Link to={`/exhibitor/events/${app.eventId}`} style={{ flex: 1 }}>
                <Button variant="outline" size="sm" style={{ width: '100%', fontSize: 'var(--text-xs)' }}>
                  <Eye size={13}/> Event
                </Button>
              </Link>
              <Link to={`/exhibitor/applications/${app.id}`} style={{ flex: 1 }}>
                <Button variant="outline" size="sm" style={{ width: '100%', fontSize: 'var(--text-xs)' }}>
                  <FileText size={13}/> Application
                </Button>
              </Link>
              {app.status === 'Approved' && (
                <Link to="/exhibitor/booth" style={{ flex: 1 }}>
                  <Button variant="primary" size="sm" style={{ width: '100%', fontSize: 'var(--text-xs)' }}>
                    <Map size={13}/> Booth
                  </Button>
                </Link>
              )}
              {app.status === 'Pending' && (
                <button
                  className="ex-icon-btn danger"
                  title="Withdraw Application"
                  onClick={() => setWithdrawId(app.id)}
                  style={{ width: '32px', height: '32px' }}
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredApps.length === 0 && (
        <div className="ex-empty-state">
          <div className="ex-empty-icon"><Calendar size={32} /></div>
          <h3>No events found</h3>
          <p>You haven't registered for any events matching your filters.</p>
          <Link to="/exhibitor/browse-events">
            <Button size="sm"><Search size={15}/> Browse Expos</Button>
          </Link>
        </div>
      )}

      {/* Confirm Modal for Withdrawal */}
      <ConfirmModal
        isOpen={!!withdrawId}
        onClose={() => setWithdrawId(null)}
        onConfirm={() => {
          if (withdrawId) withdrawApplication(withdrawId);
          setWithdrawId(null);
        }}
        title="Withdraw Application"
        message="Are you sure you want to withdraw this application? You can re-apply later if registration remains open."
        confirmText="Withdraw Application"
      />
    </div>
  );
}
