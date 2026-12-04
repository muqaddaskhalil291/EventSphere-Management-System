import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { booths, exhibitors } from '../../data/index';
import { Button } from '../../components/Button';
import './AttendeeShared.css';

export function AtFloorPlan() {
  const [search, setSearch] = useState('');
  const [selectedBooth, setSelectedBooth] = useState(null);

  const filtered = booths.filter(b => {
    const matchSearch = b.number.toLowerCase().includes(search.toLowerCase()) ||
      (b.exhibitorName && b.exhibitorName.toLowerCase().includes(search.toLowerCase()));
    return matchSearch;
  });

  const getColors = (status) => {
    const s = String(status).toLowerCase();
    if (s === 'occupied' || s === 'mybooth') return { bg: 'rgba(124,58,237,0.15)', border: 'rgba(124,58,237,0.4)', text: '#A78BFA', label: 'Occupied' };
    if (s === 'reserved') return { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.4)', text: '#fbbf24', label: 'Reserved' };
    return { bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.3)', text: '#34d399', label: 'Available' };
  };

  return (
    <div className="at-page">
      <div className="at-page-header">
        <div>
          <h1 className="at-page-title">Interactive Floor Plan</h1>
          <p className="at-page-subtitle">Locate exhibitor booths and navigate the event venue</p>
        </div>
      </div>

      <div className="at-filters-bar">
        <div className="at-search-wrap"><Search size={16} className="at-search-icon"/><input type="text" placeholder="Search booth number or exhibitor name..." value={search} onChange={e => setSearch(e.target.value)}/></div>
        <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center', fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>
          {[{ color: '#A78BFA', label: 'Occupied' }, { color: '#34d399', label: 'Available' }, { color: '#fbbf24', label: 'Reserved' }].map(l => (
            <span key={l.label} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: l.color, opacity: 0.7 }}></span>{l.label}
            </span>
          ))}
        </div>
      </div>

      {/* You Are Here indicator */}
      <div className="at-card" style={{ background: 'rgba(16,185,129,0.06)', borderColor: 'rgba(16,185,129,0.3)', padding: 'var(--space-3) var(--space-5)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#34d399', animation: 'pulse 2s infinite' }}></div>
        <span style={{ fontSize: 'var(--text-sm)', color: '#34d399', fontWeight: 600 }}>📍 You Are Here — Main Entrance, Hall A</span>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginLeft: 'var(--space-2)' }}>(Simulated attendee location indicator)</span>
      </div>

      {/* Floor Plan Grid */}
      <div className="at-card">
        <h2 className="at-card-title">Venue Floor Map — TechExpo 2026</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 'var(--space-3)', background: 'var(--color-bg-input)', padding: 'var(--space-5)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)' }}>
          {filtered.map(booth => {
            const colors = getColors(booth.status);
            const isOccupied = booth.status.toLowerCase() === 'occupied' || booth.status.toLowerCase() === 'mybooth';
            return (
              <div
                key={booth.id}
                onClick={() => isOccupied && setSelectedBooth(booth)}
                style={{
                  height: '90px', borderRadius: 'var(--radius-lg)',
                  background: colors.bg, border: `2px solid ${colors.border}`,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  gap: '4px', cursor: isOccupied ? 'pointer' : 'default',
                  transition: 'transform 0.15s',
                  padding: 'var(--space-2)'
                }}
              >
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 800, color: colors.text }}>{booth.number}</span>
                {booth.exhibitorName
                  ? <span style={{ fontSize: '9px', color: 'var(--color-text-secondary)', textAlign: 'center', lineHeight: '1.2' }}>{booth.exhibitorName}</span>
                  : <span style={{ fontSize: '10px', color: colors.text, fontWeight: 600 }}>{colors.label}</span>
                }
                {booth.zone && <span style={{ fontSize: '9px', color: 'var(--color-text-muted)' }}>{booth.zone}</span>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Booth Info Panel (Modal) */}
      {selectedBooth && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 'var(--space-4)' }}>
          <div className="at-card" style={{ width: '100%', maxWidth: '420px', background: 'var(--color-bg-elevated)', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 'var(--radius-2xl)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--color-text-primary)' }}>Booth {selectedBooth.number}</h3>
              <button className="at-icon-btn" onClick={() => setSelectedBooth(null)}><X size={16}/></button>
            </div>
            {(() => {
              const ex = exhibitors.find(e => e.id === selectedBooth.exhibitorId || e.companyName === selectedBooth.exhibitorName);
              return ex ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', fontSize: 'var(--text-sm)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-lg)', background: 'rgba(124,58,237,0.15)', color: '#A78BFA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>{ex.logo}</div>
                    <div>
                      <p style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>{ex.companyName}</p>
                      <p style={{ fontSize: 'var(--text-xs)', color: '#A78BFA' }}>{ex.category} · {selectedBooth.zone}</p>
                    </div>
                  </div>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>{ex.description}</p>
                  <div style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
                    <Link to={`/attendee/exhibitors/${ex.id}`} style={{ flex: 1 }} onClick={() => setSelectedBooth(null)}><Button variant="primary" size="sm" style={{ width: '100%', fontSize: 'var(--text-xs)' }}>View Profile</Button></Link>
                    <Link to="/attendee/messages" style={{ flex: 1 }} onClick={() => setSelectedBooth(null)}><Button variant="outline" size="sm" style={{ width: '100%', fontSize: 'var(--text-xs)' }}>Contact</Button></Link>
                  </div>
                </div>
              ) : null;
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
