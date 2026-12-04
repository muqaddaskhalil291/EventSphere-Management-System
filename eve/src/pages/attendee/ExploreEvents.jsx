import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, MapPin, Tag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAttendee } from '../../context/AttendeeContext';
import { events } from '../../data/events';
import { Button } from '../../components/Button';
import './AttendeeShared.css';

export function AtExploreEvents() {
  const { isRegisteredForEvent } = useAttendee();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [sortBy, setSortBy] = useState('date');

  const categories = ['All', ...new Set(events.map(e => e.category))];
  const locations = ['All', ...new Set(events.map(e => e.city || e.location.split(',')[0].trim()))];

  const filtered = events
    .filter(e => {
      const matchSearch = e.title.toLowerCase().includes(search.toLowerCase()) || e.description.toLowerCase().includes(search.toLowerCase());
      const matchCat = categoryFilter === 'All' || e.category === categoryFilter;
      const matchLoc = locationFilter === 'All' || (e.city || e.location).includes(locationFilter);
      return matchSearch && matchCat && matchLoc;
    })
    .sort((a, b) => sortBy === 'date' ? new Date(a.date) - new Date(b.date) : a.title.localeCompare(b.title));

  return (
    <div className="at-page">
      <div className="at-page-header">
        <div>
          <h1 className="at-page-title">Explore Events</h1>
          <p className="at-page-subtitle">Discover and register for upcoming expos, trade shows, and conferences</p>
        </div>
      </div>

      <div className="at-filters-bar">
        <div className="at-search-wrap"><Search size={16} className="at-search-icon" /><input type="text" placeholder="Search events..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <select className="at-select" value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>{categories.map(c => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}</select>
        <select className="at-select" value={locationFilter} onChange={e => setLocationFilter(e.target.value)}>{locations.map(l => <option key={l} value={l}>{l === 'All' ? 'All Locations' : l}</option>)}</select>
        <select className="at-select" value={sortBy} onChange={e => setSortBy(e.target.value)}><option value="date">Sort: Date</option><option value="title">Sort: Title</option></select>
      </div>

      <div className="at-cards-grid">
        {filtered.map(event => {
          const alreadyReg = isRegisteredForEvent(event.id);
          return (
            <div key={event.id} className="at-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div className="at-event-img-placeholder">
                  <span className="at-cat-badge">{event.category}</span>
                  <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 800, color: 'var(--color-text-primary)', textAlign: 'center' }}>{event.title}</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-3)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Calendar size={13} style={{ color: '#A78BFA' }}/><span>{new Date(event.date).toLocaleDateString()}</span></div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><MapPin size={13} style={{ color: '#A78BFA' }}/><span>{event.location}</span></div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Tag size={13} style={{ color: '#A78BFA' }}/><span>{event.theme || event.category}</span></div>
                </div>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', lineHeight: '1.5', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: 'var(--space-4)' }}>{event.description}</p>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-2)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--color-border)' }}>
                <Link to={`/attendee/events/${event.id}`} style={{ flex: 1 }}><Button variant="outline" size="sm" style={{ width: '100%', fontSize: 'var(--text-xs)' }}>Details</Button></Link>
                {alreadyReg ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--text-xs)', color: 'var(--color-success)', fontWeight: 600, padding: '0 8px' }}><CheckCircle2 size={14}/>Registered</div>
                ) : (
                  <Link to={`/attendee/events/${event.id}/register`} style={{ flex: 1 }}><Button variant="primary" size="sm" style={{ width: '100%', fontSize: 'var(--text-xs)' }}>Register <ArrowRight size={12}/></Button></Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="at-empty-state">
          <div className="at-empty-icon"><Search size={32}/></div>
          <h3>No events match your criteria</h3>
          <p>Try adjusting the search filters.</p>
        </div>
      )}
    </div>
  );
}
