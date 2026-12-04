import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, MapPin, Tag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useExhibitor } from '../../context/ExhibitorContext';
import { events as initialEvents } from '../../data/events';
import { Button } from '../../components/Button';
import './ExhibitorShared.css';

export function ExBrowseEvents() {
  const { applications } = useExhibitor();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');

  // Categories & Locations
  const categories = ['All', ...new Set(initialEvents.map(e => e.category))];
  const locations = ['All', ...new Set(initialEvents.map(e => e.location.split(',')[0].trim()))];

  const filteredEvents = initialEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = categoryFilter === 'All' || event.category === categoryFilter;
    const matchesLoc = locationFilter === 'All' || event.location.includes(locationFilter);
    return matchesSearch && matchesCat && matchesLoc;
  });

  const getApplicationStatus = (eventId) => {
    const app = applications.find(a => a.eventId === String(eventId));
    return app ? app.status : null;
  };

  return (
    <div className="ex-page">
      <div className="ex-page-header">
        <div>
          <h1 className="ex-page-title">Browse Expos & Events</h1>
          <p className="ex-page-subtitle">Discover upcoming trade shows, tech expos, and conferences to showcase your products</p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="ex-filters-bar">
        <div className="ex-search-wrap">
          <Search size={16} className="ex-search-icon" />
          <input
            type="text"
            placeholder="Search events by title or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="ex-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          {categories.map(c => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
        </select>

        <select
          className="ex-select"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        >
          {locations.map(l => <option key={l} value={l}>{l === 'All' ? 'All Locations' : l}</option>)}
        </select>
      </div>

      {/* Events Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 'var(--space-6)' }}>
        {filteredEvents.map(event => {
          const appStatus = getApplicationStatus(event.id);
          const availableBooths = event.boothsTotal ? (event.boothsTotal - (event.boothsBooked || 0)) : 12;

          return (
            <div key={event.id} className="ex-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{
                  height: '140px',
                  borderRadius: 'var(--radius-lg)',
                  background: 'var(--gradient-card)',
                  border: '1px solid var(--color-border)',
                  marginBottom: 'var(--space-4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 'var(--space-4)',
                  textAlign: 'center',
                  position: 'relative'
                }}>
                  <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(6,182,212,0.15)', color: 'var(--color-accent)', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 700 }}>
                    {event.category}
                  </div>
                  <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 800, color: 'var(--color-text-primary)' }}>{event.title}</h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <Calendar size={14} style={{ color: 'var(--color-accent)' }} />
                    <span>{new Date(event.startDate || event.date).toLocaleDateString()} — {new Date(event.endDate || event.date).toLocaleDateString()}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <MapPin size={14} style={{ color: 'var(--color-accent)' }} />
                    <span>{event.location}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <Tag size={14} style={{ color: 'var(--color-accent)' }} />
                    <span>Booths Available: <strong style={{ color: 'var(--color-text-primary)' }}>{availableBooths}</strong></span>
                  </div>
                </div>

                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', lineHeight: '1.5', marginBottom: 'var(--space-5)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {event.description}
                </p>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-3)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--color-border)' }}>
                <Link to={`/exhibitor/events/${event.id}`} style={{ flex: 1 }}>
                  <Button variant="outline" size="sm" style={{ width: '100%', fontSize: 'var(--text-xs)' }}>
                    View Details
                  </Button>
                </Link>

                {appStatus ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-success)', padding: '0 8px' }}>
                    <CheckCircle2 size={14} /> Applied ({appStatus})
                  </div>
                ) : (
                  <Link to={`/exhibitor/events/${event.id}/apply`} style={{ flex: 1 }}>
                    <Button variant="primary" size="sm" style={{ width: '100%', fontSize: 'var(--text-xs)' }}>
                      Apply Now <ArrowRight size={13} />
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredEvents.length === 0 && (
        <div className="ex-empty-state">
          <div className="ex-empty-icon"><Search size={32} /></div>
          <h3>No events match your criteria</h3>
          <p>Try resetting search filters or keywords.</p>
        </div>
      )}
    </div>
  );
}
