import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, CheckCircle2, MessageSquare, Info, Map as MapIcon, ArrowRight } from 'lucide-react';
import { useExhibitor } from '../../context/ExhibitorContext';
import { nearbyExhibitors } from '../../data/exhibitorData';
import { Button } from '../../components/Button';
import './ExhibitorShared.css';

export function ExBoothManagement() {
  const { booths, applications, profile } = useExhibitor();
  const [selectedEventId, setSelectedEventId] = useState('1');

  const currentApp = applications.find(a => a.eventId === selectedEventId) || applications[0];
  const myBooth = booths.find(b => b.eventId === selectedEventId && b.status === 'MyBooth');
  const eventBooths = booths.filter(b => b.eventId === selectedEventId);

  return (
    <div className="ex-page">
      <div className="ex-page-header">
        <div>
          <h1 className="ex-page-title">Booth Management</h1>
          <p className="ex-page-subtitle">View your booth allocation, floor plan position, and neighboring exhibitors</p>
        </div>

        {/* Event Selector */}
        <select
          className="ex-select"
          value={selectedEventId}
          onChange={(e) => setSelectedEventId(e.target.value)}
          style={{ minWidth: '220px' }}
        >
          {applications.map(app => (
            <option key={app.id} value={app.eventId}>{app.eventName}</option>
          ))}
        </select>
      </div>

      {/* Booth Assignment Banner / Card */}
      <div className="ex-card" style={{ background: myBooth ? 'rgba(6,182,212,0.06)' : 'var(--color-bg-card)', borderColor: myBooth ? 'rgba(6,182,212,0.3)' : 'var(--color-border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
          <div>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Current Event Space Status
            </span>
            {myBooth ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginTop: 'var(--space-1)' }}>
                <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, color: 'var(--color-accent)' }}>
                  Booth {myBooth.number}
                </h2>
                <span style={{ background: 'rgba(6,182,212,0.15)', color: 'var(--color-accent)', padding: '2px 10px', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: 700 }}>
                  {myBooth.type} ({myBooth.size}m)
                </span>
              </div>
            ) : (
              <div style={{ marginTop: 'var(--space-1)' }}>
                <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                  No Booth Reserved Yet
                </h2>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                  {currentApp?.status === 'Approved'
                    ? 'Your application is approved. Choose a booth from the available floor plan spaces.'
                    : 'Your application status must be Approved before reserving a booth.'}
                </p>
              </div>
            )}
          </div>

          <div>
            {!myBooth && currentApp?.status === 'Approved' && (
              <Link to="/exhibitor/booth/select">
                <Button size="lg">
                  <MapIcon size={18} /> Select Your Booth <ArrowRight size={16} />
                </Button>
              </Link>
            )}
            {myBooth && (
              <Link to="/exhibitor/booth/select">
                <Button variant="outline" size="sm">
                  Change Booth Selection
                </Button>
              </Link>
            )}
          </div>
        </div>

        {myBooth && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 'var(--space-4)', marginTop: 'var(--space-6)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)', fontSize: 'var(--text-xs)' }}>
            <div>
              <span style={{ color: 'var(--color-text-muted)' }}>Zone / Hall:</span>
              <p style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{myBooth.zone}</p>
            </div>
            <div>
              <span style={{ color: 'var(--color-text-muted)' }}>Booth Dimensions:</span>
              <p style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{myBooth.size} Meters</p>
            </div>
            <div>
              <span style={{ color: 'var(--color-text-muted)' }}>Assigned Company:</span>
              <p style={{ fontWeight: 600, color: 'var(--color-accent)' }}>{profile.companyName}</p>
            </div>
            <div>
              <span style={{ color: 'var(--color-text-muted)' }}>Setup Status:</span>
              <p style={{ fontWeight: 600, color: '#34d399' }}>Reserved & Verified</p>
            </div>
          </div>
        )}
      </div>

      {/* Visual Floor Plan Grid */}
      <div className="ex-card">
        <div className="ex-card-header">
          <div>
            <h2 className="ex-card-title" style={{ margin: 0 }}>Interactive Floor Plan</h2>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: '2px' }}>
              Visual map of available, reserved, and assigned booths for this venue
            </p>
          </div>

          {/* Legend */}
          <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: 'var(--text-xs)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-text-secondary)' }}>
              <span style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'rgba(6,182,212,0.3)', border: '1px solid var(--color-accent)' }}></span> My Booth
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-text-secondary)' }}>
              <span style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'rgba(16,185,129,0.2)', border: '1px solid rgba(16,185,129,0.4)' }}></span> Available
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-text-secondary)' }}>
              <span style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'rgba(239,68,68,0.2)', border: '1px solid rgba(239,68,68,0.4)' }}></span> Occupied
            </span>
          </div>
        </div>

        {/* Booth Map Display */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: 'var(--space-3)', padding: 'var(--space-4)', background: 'var(--color-bg-input)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)' }}>
          {eventBooths.map(booth => {
            const isMine = booth.status === 'MyBooth';
            const isAvailable = booth.status === 'Available';

            let bgColor = 'rgba(239,68,68,0.1)';
            let borderColor = 'rgba(239,68,68,0.3)';
            let textColor = '#f87171';

            if (isMine) {
              bgColor = 'rgba(6,182,212,0.25)';
              borderColor = 'var(--color-accent)';
              textColor = 'var(--color-accent)';
            } else if (isAvailable) {
              bgColor = 'rgba(16,185,129,0.15)';
              borderColor = 'rgba(16,185,129,0.4)';
              textColor = '#34d399';
            }

            return (
              <div
                key={booth.id}
                style={{
                  height: '80px',
                  borderRadius: 'var(--radius-lg)',
                  background: bgColor,
                  border: `1px solid ${borderColor}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '2px',
                  position: 'relative'
                }}
              >
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 800, color: textColor }}>{booth.number}</span>
                <span style={{ fontSize: '10px', color: 'var(--color-text-muted)' }}>{booth.type}</span>
                {isMine && <span style={{ position: 'absolute', top: '4px', right: '4px', fontSize: '9px', background: 'var(--color-accent)', color: '#fff', padding: '1px 4px', borderRadius: '3px', fontWeight: 700 }}>YOU</span>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Neighboring Exhibitors Section */}
      <div className="ex-card">
        <h2 className="ex-card-title">Nearby Exhibitors (Zone A)</h2>
        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-4)' }}>
          Exhibitors positioned in adjacent booths for networking and collaboration:
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-4)' }}>
          {nearbyExhibitors.map(ex => (
            <div key={ex.id} style={{ background: 'var(--color-bg-input)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 'var(--space-3)' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--color-text-primary)' }}>{ex.companyName}</h3>
                  <span style={{ background: 'rgba(6,182,212,0.1)', color: 'var(--color-accent)', padding: '2px 8px', borderRadius: 'var(--radius-md)', fontSize: '11px', fontWeight: 700 }}>
                    Booth {ex.boothNumber}
                  </span>
                </div>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{ex.category} · Contact: {ex.contact}</span>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-2)' }}>{ex.description}</p>
              </div>

              <Link to="/exhibitor/messages">
                <Button variant="outline" size="sm" style={{ width: '100%', fontSize: 'var(--text-xs)' }}>
                  <MessageSquare size={13} /> Send Direct Message
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
