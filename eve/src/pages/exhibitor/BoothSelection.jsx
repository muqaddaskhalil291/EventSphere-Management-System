import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Search, Check, MapPin, Map as MapIcon, X } from 'lucide-react';
import { useExhibitor } from '../../context/ExhibitorContext';
import { Button } from '../../components/Button';
import './ExhibitorShared.css';

export function ExBoothSelection() {
  const navigate = useNavigate();
  const { booths, applications, reserveBooth, profile } = useExhibitor();

  const [selectedEventId, setSelectedEventId] = useState('1');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedBooth, setSelectedBooth] = useState(null);

  const eventBooths = booths.filter(b => b.eventId === selectedEventId);

  const filteredBooths = eventBooths.filter(b => {
    const matchesSearch = b.number.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = categoryFilter === 'All' || b.type === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const handleConfirmReservation = () => {
    if (selectedBooth) {
      reserveBooth(selectedBooth.id);
      setSelectedBooth(null);
      navigate('/exhibitor/booth');
    }
  };

  return (
    <div className="ex-page">
      <Link to="/exhibitor/booth" className="ex-back-link">
        <ArrowLeft size={14} /> Back to Booth Management
      </Link>

      <div className="ex-page-header">
        <div>
          <h1 className="ex-page-title">Reserve Your Booth</h1>
          <p className="ex-page-subtitle">Select an available booth from the Interactive Hall Floor Plan</p>
        </div>

        <select
          className="ex-select"
          value={selectedEventId}
          onChange={(e) => setSelectedEventId(e.target.value)}
        >
          {applications.map(app => (
            <option key={app.id} value={app.eventId}>{app.eventName}</option>
          ))}
        </select>
      </div>

      {/* Filters Bar */}
      <div className="ex-filters-bar">
        <div className="ex-search-wrap">
          <Search size={16} className="ex-search-icon" />
          <input
            type="text"
            placeholder="Search booth number (e.g. A-100)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="ex-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Booth Types</option>
          <option value="Standard">Standard (5x5m)</option>
          <option value="Premium">Premium (10x10m)</option>
          <option value="Corner">Corner (10x5m)</option>
        </select>
      </div>

      {/* Interactive Selection Map */}
      <div className="ex-card">
        <h2 className="ex-card-title">Select an Available Space</h2>
        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-4)' }}>
          Green booths are available for immediate reservation. Click on any green booth to open the reservation details.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 'var(--space-4)' }}>
          {filteredBooths.map(booth => {
            const isMine = booth.status === 'MyBooth';
            const isAvailable = booth.status === 'Available';

            let bgColor = 'rgba(239,68,68,0.1)';
            let borderColor = 'rgba(239,68,68,0.3)';
            let textColor = '#f87171';
            let label = 'Occupied';

            if (isMine) {
              bgColor = 'rgba(6,182,212,0.2)';
              borderColor = 'var(--color-accent)';
              textColor = 'var(--color-accent)';
              label = 'Your Space';
            } else if (isAvailable) {
              bgColor = 'rgba(16,185,129,0.12)';
              borderColor = 'rgba(16,185,129,0.4)';
              textColor = '#34d399';
              label = 'Available';
            }

            return (
              <div
                key={booth.id}
                onClick={() => isAvailable && setSelectedBooth(booth)}
                style={{
                  height: '100px',
                  borderRadius: 'var(--radius-xl)',
                  background: bgColor,
                  border: `2px solid ${borderColor}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  cursor: isAvailable ? 'pointer' : 'default',
                  transition: 'transform var(--transition-fast)',
                  boxShadow: isAvailable ? '0 2px 8px rgba(16,185,129,0.1)' : 'none'
                }}
              >
                <span style={{ fontSize: 'var(--text-base)', fontWeight: 800, color: textColor }}>{booth.number}</span>
                <span style={{ fontSize: '11px', color: 'var(--color-text-primary)', fontWeight: 600 }}>{booth.type}</span>
                <span style={{ fontSize: '10px', color: textColor, fontWeight: 700 }}>{label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Confirmation Modal */}
      {selectedBooth && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 'var(--space-4)' }}>
          <div className="ex-card" style={{ width: '100%', maxWidth: '440px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-2xl)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--color-text-primary)' }}>Confirm Booth Reservation</h3>
              <button className="ex-sidebar-close" onClick={() => setSelectedBooth(null)} style={{ display: 'block' }}>
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', background: 'var(--color-bg-input)', padding: 'var(--space-4)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', marginBottom: 'var(--space-5)', fontSize: 'var(--text-sm)' }}>
              <div><span style={{ color: 'var(--color-text-muted)' }}>Booth Number:</span> <strong style={{ color: 'var(--color-accent)' }}>{selectedBooth.number}</strong></div>
              <div><span style={{ color: 'var(--color-text-muted)' }}>Category / Type:</span> <strong style={{ color: 'var(--color-text-primary)' }}>{selectedBooth.type} ({selectedBooth.size}m)</strong></div>
              <div><span style={{ color: 'var(--color-text-muted)' }}>Zone / Hall:</span> <strong style={{ color: 'var(--color-text-primary)' }}>{selectedBooth.zone}</strong></div>
              <div><span style={{ color: 'var(--color-text-muted)' }}>Reserving Company:</span> <strong style={{ color: 'var(--color-text-primary)' }}>{profile.companyName}</strong></div>
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
              <Button variant="ghost" onClick={() => setSelectedBooth(null)}>Cancel</Button>
              <Button variant="primary" onClick={handleConfirmReservation}><Check size={16}/> Confirm Reservation</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
