import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Map, FileText, CheckCircle2, Clock, XCircle, ArrowRight } from 'lucide-react';
import { useExhibitor } from '../../context/ExhibitorContext';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { Button } from '../../components/Button';
import './ExhibitorShared.css';

export function ExApplicationDetails() {
  const { id } = useParams();
  const { applications, profile } = useExhibitor();

  const app = applications.find(a => a.id === id) || applications[0];

  return (
    <div className="ex-page">
      <Link to="/exhibitor/events" className="ex-back-link">
        <ArrowLeft size={14} /> Back to My Events
      </Link>

      <div className="ex-page-header">
        <div>
          <h1 className="ex-page-title">Application Details</h1>
          <p className="ex-page-subtitle">Application Reference ID: <strong style={{ color: 'var(--color-text-primary)' }}>{app.id}</strong></p>
        </div>
        <StatusBadge status={app.status} />
      </div>

      {/* Banner Banner / Quick Callout based on Status */}
      {app.status === 'Approved' && (
        <div className="ex-card" style={{ background: 'rgba(16,185,129,0.08)', borderColor: 'rgba(16,185,129,0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <CheckCircle2 size={24} style={{ color: '#34d399' }} />
            <div>
              <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: '#34d399' }}>Congratulations! Your application has been approved.</h3>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                You can now proceed to reserve your booth or configure your assigned space.
              </p>
            </div>
          </div>
          <Link to="/exhibitor/booth">
            <Button variant="primary" size="sm">
              <Map size={15} /> Manage Booth <ArrowRight size={14} />
            </Button>
          </Link>
        </div>
      )}

      {app.status === 'Pending' && (
        <div className="ex-card" style={{ background: 'rgba(245,158,11,0.08)', borderColor: 'rgba(245,158,11,0.3)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <Clock size={24} style={{ color: '#fbbf24' }} />
          <div>
            <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: '#fbbf24' }}>Application is currently under review.</h3>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
              The event organizer will review your company details and space requirements shortly.
            </p>
          </div>
        </div>
      )}

      {app.status === 'Rejected' && (
        <div className="ex-card" style={{ background: 'rgba(239,68,68,0.08)', borderColor: 'rgba(239,68,68,0.3)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <XCircle size={24} style={{ color: '#f87171' }} />
          <div>
            <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: '#f87171' }}>Application Not Approved</h3>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
              Reason: <strong>{app.adminNote || 'Event category or space availability restrictions.'}</strong>
            </p>
          </div>
        </div>
      )}

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {/* Event Info Card */}
          <div className="ex-card">
            <h2 className="ex-card-title">Event Information</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)', fontSize: 'var(--text-sm)' }}>
              <div>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Event Title</span>
                <p style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginTop: '2px' }}>{app.eventName}</p>
              </div>
              <div>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Event Date</span>
                <p style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginTop: '2px' }}>{new Date(app.eventDate).toLocaleDateString()}</p>
              </div>
              <div>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Location</span>
                <p style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginTop: '2px' }}>{app.eventLocation}</p>
              </div>
              <div>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Application Date</span>
                <p style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginTop: '2px' }}>{new Date(app.applicationDate).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {/* Submitted Information */}
          <div className="ex-card">
            <h2 className="ex-card-title">Submitted Application Details</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', fontSize: 'var(--text-sm)' }}>
              <div>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Company Name</span>
                <p style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginTop: '2px' }}>{profile.companyName}</p>
              </div>

              <div>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Special Requirements</span>
                <p style={{ color: 'var(--color-text-secondary)', marginTop: '2px', background: 'var(--color-bg-input)', padding: 'var(--space-3)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
                  {app.specialRequirements || 'No special requirements requested.'}
                </p>
              </div>

              {app.adminNote && (
                <div>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Organizer Notes</span>
                  <p style={{ color: 'var(--color-text-primary)', fontWeight: 500, marginTop: '2px', background: 'rgba(79,70,229,0.08)', padding: 'var(--space-3)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(79,70,229,0.2)' }}>
                    {app.adminNote}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Status Summary */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="ex-card">
            <h2 className="ex-card-title">Booth Status</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Assigned Booth</div>
              <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, color: app.boothNumber ? 'var(--color-accent)' : 'var(--color-text-muted)' }}>
                {app.boothNumber || 'Unassigned'}
              </div>
              {app.status === 'Approved' && !app.boothNumber && (
                <Link to="/exhibitor/booth/select">
                  <Button variant="outline" size="sm" style={{ width: '100%', marginTop: 'var(--space-2)' }}>
                    Select Booth Space
                  </Button>
                </Link>
              )}
            </div>
          </div>

          <div className="ex-card">
            <h2 className="ex-card-title">Need Assistance?</h2>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-4)' }}>
              Have questions regarding your application or booth setup?
            </p>
            <Link to="/exhibitor/messages">
              <Button variant="ghost" size="sm" style={{ width: '100%' }}>
                Contact Event Support
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
