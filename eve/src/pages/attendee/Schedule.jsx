import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Bookmark, Clock, MapPin, Users, CheckCircle2 } from 'lucide-react';
import { useAttendee } from '../../context/AttendeeContext';
import { Button } from '../../components/Button';
import './AttendeeShared.css';

export function AtSchedule() {
  const { sessions, isSessionBookmarked, toggleSessionBookmark, isRegisteredForSession } = useAttendee();
  const [search, setSearch] = useState('');
  const [topicFilter, setTopicFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('All');

  const topics = ['All', ...new Set(sessions.map(s => s.topic))];
  const types = ['All', ...new Set(sessions.map(s => s.type))];
  const dates = ['All', ...new Set(sessions.map(s => s.date))];

  const filtered = sessions.filter(s => {
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) || s.speaker.toLowerCase().includes(search.toLowerCase());
    const matchTopic = topicFilter === 'All' || s.topic === topicFilter;
    const matchType = typeFilter === 'All' || s.type === typeFilter;
    const matchDate = dateFilter === 'All' || s.date === dateFilter;
    return matchSearch && matchTopic && matchType && matchDate;
  });

  return (
    <div className="at-page">
      <div className="at-page-header">
        <div>
          <h1 className="at-page-title">Event Schedule</h1>
          <p className="at-page-subtitle">Browse sessions, workshops, and keynotes across all events</p>
        </div>
      </div>

      <div className="at-filters-bar">
        <div className="at-search-wrap"><Search size={16} className="at-search-icon"/><input type="text" placeholder="Search sessions or speakers..." value={search} onChange={e => setSearch(e.target.value)}/></div>
        <select className="at-select" value={topicFilter} onChange={e => setTopicFilter(e.target.value)}>{topics.map(t => <option key={t}>{t}</option>)}</select>
        <select className="at-select" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>{types.map(t => <option key={t}>{t}</option>)}</select>
        <select className="at-select" value={dateFilter} onChange={e => setDateFilter(e.target.value)}>{dates.map(d => <option key={d} value={d}>{d === 'All' ? 'All Dates' : new Date(d).toLocaleDateString()}</option>)}</select>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {filtered.map(session => {
          const bookmarked = isSessionBookmarked(session.id);
          const registered = isRegisteredForSession(session.id);
          return (
            <div key={session.id} className="at-card" style={{ display: 'flex', gap: 'var(--space-5)', alignItems: 'flex-start' }}>
              {/* Time Column */}
              <div style={{ minWidth: '100px', flexShrink: 0, textAlign: 'center', background: 'rgba(124,58,237,0.08)', padding: 'var(--space-3)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(124,58,237,0.2)' }}>
                <p style={{ fontSize: 'var(--text-xs)', fontWeight: 800, color: '#A78BFA' }}>{session.startTime}</p>
                <p style={{ fontSize: '10px', color: 'var(--color-text-muted)' }}>to {session.endTime}</p>
                <p style={{ fontSize: '10px', color: 'var(--color-text-muted)', marginTop: '4px' }}>{new Date(session.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
              </div>

              {/* Session Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
                  <div>
                    <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-1)' }}>
                      <span style={{ fontSize: '10px', background: 'rgba(124,58,237,0.1)', color: '#A78BFA', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontWeight: 700 }}>{session.type}</span>
                      <span style={{ fontSize: '10px', background: 'var(--color-bg-input)', color: 'var(--color-text-muted)', padding: '2px 8px', borderRadius: 'var(--radius-full)' }}>{session.topic}</span>
                    </div>
                    <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>{session.title}</h3>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-2)' }}>Speaker: <strong>{session.speaker}</strong></p>
                    <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                      <span><MapPin size={11} style={{ display: 'inline', marginRight: '3px' }}/>{session.location}</span>
                      <span><Users size={11} style={{ display: 'inline', marginRight: '3px' }}/>{session.registered}/{session.capacity}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 'var(--space-2)', flexShrink: 0, alignItems: 'center' }}>
                    <button className={`at-bookmark-btn ${bookmarked ? 'active' : ''}`} onClick={() => toggleSessionBookmark(session.id)} title="Bookmark">
                      <Bookmark size={18} fill={bookmarked ? '#A78BFA' : 'none'}/>
                    </button>
                    <Link to={`/attendee/sessions/${session.id}`}><Button variant="outline" size="sm" style={{ fontSize: 'var(--text-xs)' }}>Details</Button></Link>
                    {registered
                      ? <span style={{ fontSize: '11px', color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}><CheckCircle2 size={14}/> Registered</span>
                      : <Link to={`/attendee/sessions/${session.id}`}><Button size="sm" style={{ fontSize: 'var(--text-xs)' }}>Register</Button></Link>
                    }
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="at-empty-state">
          <div className="at-empty-icon"><Clock size={32}/></div>
          <h3>No sessions found</h3>
          <p>Try adjusting your filters.</p>
        </div>
      )}
    </div>
  );
}
