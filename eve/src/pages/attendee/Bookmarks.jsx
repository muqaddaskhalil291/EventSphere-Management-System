import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Search, Clock, MapPin, Building2, Eye, MessageSquare } from 'lucide-react';
import { useAttendee } from '../../context/AttendeeContext';
import { attendeeExhibitors } from '../../data/attendeeData';
import { Button } from '../../components/Button';
import './AttendeeShared.css';

export function AtBookmarks() {
  const { sessions, bookmarks, toggleSessionBookmark, toggleExhibitorFavorite } = useAttendee();
  const [activeTab, setActiveTab] = useState('sessions'); // 'sessions' or 'exhibitors'
  const [search, setSearch] = useState('');

  const bookmarkedSessions = sessions.filter(s => bookmarks.sessions.includes(s.id));
  const favoriteExhibitors = attendeeExhibitors.filter(ex => bookmarks.exhibitors.includes(ex.id));

  const filteredSessions = bookmarkedSessions.filter(s => s.title.toLowerCase().includes(search.toLowerCase()));
  const filteredExhibitors = favoriteExhibitors.filter(ex => ex.companyName.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="at-page">
      <div className="at-page-header">
        <div>
          <h1 className="at-page-title">My Bookmarks</h1>
          <p className="at-page-subtitle">Your saved sessions and favorite exhibitors</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-2)', borderBottom: '1px solid var(--color-border)', marginBottom: 'var(--space-2)' }}>
        <button
          onClick={() => setActiveTab('sessions')}
          style={{ padding: 'var(--space-3) var(--space-4)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 'var(--text-sm)', fontWeight: 600, color: activeTab === 'sessions' ? '#A78BFA' : 'var(--color-text-secondary)', borderBottom: activeTab === 'sessions' ? '2px solid #A78BFA' : '2px solid transparent', transition: 'all 0.2s' }}
        >
          Bookmarked Sessions ({bookmarkedSessions.length})
        </button>
        <button
          onClick={() => setActiveTab('exhibitors')}
          style={{ padding: 'var(--space-3) var(--space-4)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 'var(--text-sm)', fontWeight: 600, color: activeTab === 'exhibitors' ? '#A78BFA' : 'var(--color-text-secondary)', borderBottom: activeTab === 'exhibitors' ? '2px solid #A78BFA' : '2px solid transparent', transition: 'all 0.2s' }}
        >
          Favorite Exhibitors ({favoriteExhibitors.length})
        </button>
      </div>

      <div className="at-filters-bar">
        <div className="at-search-wrap"><Search size={16} className="at-search-icon"/><input type="text" placeholder={`Search ${activeTab}...`} value={search} onChange={e => setSearch(e.target.value)}/></div>
      </div>

      {activeTab === 'sessions' && (
        <div className="at-cards-grid">
          {filteredSessions.map(session => (
            <div key={session.id} className="at-card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '10px', background: 'var(--color-bg-input)', color: 'var(--color-text-muted)', padding: '2px 8px', borderRadius: 'var(--radius-full)' }}>{session.type}</span>
                <button className="at-bookmark-btn active" onClick={() => toggleSessionBookmark(session.id)} title="Remove Bookmark"><Bookmark size={18} fill="#A78BFA"/></button>
              </div>
              <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--color-text-primary)' }}>{session.title}</h3>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12}/> {session.startTime} — {session.endTime}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={12}/> {session.location}</span>
              </div>
              <div style={{ marginTop: 'auto', paddingTop: 'var(--space-4)' }}>
                <Link to={`/attendee/sessions/${session.id}`}><Button variant="outline" size="sm" style={{ width: '100%' }}><Eye size={12}/> View Session</Button></Link>
              </div>
            </div>
          ))}
          {filteredSessions.length === 0 && (
            <div className="at-empty-state at-col-span-2">
              <div className="at-empty-icon"><Bookmark size={32}/></div>
              <h3>No bookmarked sessions</h3>
              <p>Explore the schedule to save sessions you're interested in.</p>
              <Link to="/attendee/schedule"><Button size="sm">View Schedule</Button></Link>
            </div>
          )}
        </div>
      )}

      {activeTab === 'exhibitors' && (
        <div className="at-cards-grid">
          {filteredExhibitors.map(ex => (
            <div key={ex.id} className="at-card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-md)', background: 'rgba(124,58,237,0.15)', color: '#A78BFA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>{ex.logo}</div>
                  <div>
                    <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-text-primary)' }}>{ex.companyName}</h3>
                    <span style={{ fontSize: '11px', color: '#A78BFA' }}>Booth {ex.boothNumber}</span>
                  </div>
                </div>
                <button className="at-bookmark-btn active" onClick={() => toggleExhibitorFavorite(ex.id)} title="Remove Favorite"><Bookmark size={18} fill="#A78BFA"/></button>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <Link to={`/attendee/exhibitors/${ex.id}`} style={{ flex: 1 }}><Button variant="outline" size="sm" style={{ width: '100%', fontSize: 'var(--text-xs)' }}>Profile</Button></Link>
                <Link to="/attendee/messages"><button className="at-icon-btn" title="Message"><MessageSquare size={14}/></button></Link>
              </div>
            </div>
          ))}
          {filteredExhibitors.length === 0 && (
            <div className="at-empty-state at-col-span-2">
              <div className="at-empty-icon"><Building2 size={32}/></div>
              <h3>No favorite exhibitors</h3>
              <p>Find and save exhibitors to easily connect with them later.</p>
              <Link to="/attendee/exhibitors"><Button size="sm">Explore Exhibitors</Button></Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
