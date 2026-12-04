import { useState, useEffect, useMemo } from 'react';
import { Calendar, Globe, Building2, AlertCircle } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { EventCard } from '../components/EventCard';
import { SearchFilter } from '../components/SearchFilter';
import { eventService } from '../services/eventService';
import './EventsPage.css';

export function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [location, setLocation] = useState('All');

  const fetchEvents = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await eventService.getAllEvents();
      setEvents(data.events || []);
    } catch (err) {
      console.error('Failed to load public events:', err);
      setError(err.message || 'Failed to load events. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const filtered = useMemo(() => {
    return events.filter((ev) => {
      const matchSearch =
        !search ||
        ev.title.toLowerCase().includes(search.toLowerCase()) ||
        ev.description.toLowerCase().includes(search.toLowerCase()) ||
        ev.location.toLowerCase().includes(search.toLowerCase()) ||
        ev.theme.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === 'All' || ev.category === category;
      const matchLocation = location === 'All' || ev.city === location;
      return matchSearch && matchCategory && matchLocation;
    });
  }, [events, search, category, location]);

  const handleReset = () => {
    setSearch('');
    setCategory('All');
    setLocation('All');
  };

  return (
    <div className="events-page">
      {/* Page Hero */}
      <div className="events-page-hero">
        <div className="events-page-hero-bg" />
        <div className="container">
          <div className="events-page-hero-content">
            <div className="events-page-badge">
              <Calendar size={14} />
              <span>Upcoming Events 2026 – 2027</span>
            </div>
            <h1 className="events-page-title">
              Discover World-Class
              <span className="text-gradient"> Events & Expos</span>
            </h1>
            <p className="events-page-desc">
              Browse our curated selection of global expos, trade shows, summits, and conferences across every industry.
            </p>
            <div className="events-page-meta">
              <div className="events-meta-item">
                <Globe size={16} />
                <span>6 Countries</span>
              </div>
              <div className="events-meta-item">
                <Building2 size={16} />
                <span>{events.length} Upcoming Events</span>
              </div>
              <div className="events-meta-item">
                <Calendar size={16} />
                <span>2026 – 2027 Season</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Events Grid */}
      <div className="container events-page-body">
        <SearchFilter
          search={search}
          onSearch={setSearch}
          category={category}
          onCategory={setCategory}
          location={location}
          onLocation={setLocation}
          onReset={handleReset}
        />

        {/* Results Header */}
        <div className="events-results-header">
          <p className="events-results-count">
            Showing <strong>{filtered.length}</strong> of <strong>{events.length}</strong> events
          </p>
        </div>

        {/* Error State */}
        {error && (
          <div
            style={{
              padding: '24px',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '12px',
              color: '#EF4444',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '24px',
            }}
          >
            <AlertCircle size={24} />
            <div>
              <h4 style={{ margin: 0, fontWeight: 600 }}>Error Loading Events</h4>
              <p style={{ margin: '4px 0 0 0', fontSize: '14px' }}>{error}</p>
              <button
                className="btn btn-outline btn-sm"
                onClick={fetchEvents}
                style={{ marginTop: '8px' }}
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div
            style={{
              padding: '60px 0',
              textAlign: 'center',
              color: '#94A3B8',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                border: '3px solid rgba(99, 102, 241, 0.2)',
                borderTopColor: '#6366F1',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 16px auto',
              }}
            />
            <p>Loading events from database...</p>
            <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
          </div>
        ) : filtered.length > 0 ? (
          <div className="events-page-grid">
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="events-empty">
            <div className="events-empty-icon">
              <Calendar size={40} />
            </div>
            <h3>No Events Found</h3>
            <p>Try adjusting your search or filters to find events.</p>
            <button className="btn btn-outline btn-md" onClick={handleReset}>
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
