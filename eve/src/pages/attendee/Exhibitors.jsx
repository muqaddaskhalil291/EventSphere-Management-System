import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Building2, Star, MapPin, MessageSquare } from 'lucide-react';
import { useAttendee } from '../../context/AttendeeContext';
import { exhibitors } from '../../data/index';
import { Button } from '../../components/Button';
import './AttendeeShared.css';

export function AtExhibitors() {
  const { isExhibitorFavorite, toggleExhibitorFavorite } = useAttendee();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const categories = ['All', ...new Set(exhibitors.map(ex => ex.category))];

  const filtered = exhibitors.filter(ex => {
    const matchSearch = ex.companyName.toLowerCase().includes(search.toLowerCase()) ||
      ex.products.some(p => p.toLowerCase().includes(search.toLowerCase())) ||
      ex.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === 'All' || ex.category === categoryFilter;
    return matchSearch && matchCat;
  });

  return (
    <div className="at-page">
      <div className="at-page-header">
        <div>
          <h1 className="at-page-title">Exhibitor Directory</h1>
          <p className="at-page-subtitle">Discover, connect, and learn about companies showcasing at EventSphere expos</p>
        </div>
      </div>

      <div className="at-filters-bar">
        <div className="at-search-wrap"><Search size={16} className="at-search-icon"/><input type="text" placeholder="Search company name or product..." value={search} onChange={e => setSearch(e.target.value)}/></div>
        <select className="at-select" value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>{categories.map(c => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}</select>
      </div>

      <div className="at-cards-grid">
        {filtered.map(ex => {
          const isFav = isExhibitorFavorite(ex.id);
          return (
            <div key={ex.id} className="at-card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-lg)', background: 'rgba(124,58,237,0.15)', color: '#A78BFA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 'var(--text-lg)', flexShrink: 0 }}>{ex.logo}</div>
                  <div>
                    <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--color-text-primary)' }}>{ex.companyName}</h3>
                    <span style={{ fontSize: '11px', color: '#A78BFA' }}>{ex.category}</span>
                  </div>
                </div>
                <button className={`at-bookmark-btn ${isFav ? 'active' : ''}`} onClick={() => toggleExhibitorFavorite(ex.id)} title={isFav ? 'Remove Favorite' : 'Add to Favorites'}>
                  <Star size={18} fill={isFav ? '#A78BFA' : 'none'}/>
                </button>
              </div>

              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', lineHeight: '1.5' }}>{ex.description}</p>

              <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                {ex.products.slice(0, 3).map(p => (
                  <span key={p} style={{ fontSize: '10px', background: 'rgba(124,58,237,0.08)', color: '#A78BFA', padding: '2px 6px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(124,58,237,0.2)' }}>{p}</span>
                ))}
              </div>

              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', display: 'flex', gap: 'var(--space-4)' }}>
                <span><MapPin size={12} style={{ display: 'inline', marginRight: '4px' }}/>Booth {ex.boothNumber || 'Unassigned'}</span>
                <span>{ex.eventName}</span>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-2)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--color-border)' }}>
                <Link to={`/attendee/exhibitors/${ex.id}`} style={{ flex: 1 }}><Button variant="primary" size="sm" style={{ width: '100%', fontSize: 'var(--text-xs)' }}>View Profile</Button></Link>
                <Link to="/attendee/floor-plan" style={{ flex: 1 }}><Button variant="outline" size="sm" style={{ width: '100%', fontSize: 'var(--text-xs)' }}>Locate Booth</Button></Link>
                <Link to="/attendee/messages"><button className="at-icon-btn" title="Message"><MessageSquare size={14}/></button></Link>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="at-empty-state">
          <div className="at-empty-icon"><Building2 size={32}/></div>
          <h3>No exhibitors found</h3>
          <p>Try different search terms or category filters.</p>
        </div>
      )}
    </div>
  );
}
