import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Globe, Mail, Phone, MapPin, Star, MessageSquare, Map } from 'lucide-react';
import { useAttendee } from '../../context/AttendeeContext';
import { exhibitors } from '../../data/index';
import { Button } from '../../components/Button';
import './AttendeeShared.css';

export function AtExhibitorProfile() {
  const { id } = useParams();
  const { isExhibitorFavorite, toggleExhibitorFavorite } = useAttendee();
  const ex = exhibitors.find(e => e.id === id) || exhibitors[0];
  const isFav = isExhibitorFavorite(ex.id);

  return (
    <div className="at-page">
      <Link to="/attendee/exhibitors" className="at-back-link"><ArrowLeft size={14}/> Back to Exhibitors</Link>

      {/* Profile Header */}
      <div className="at-card" style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(79,70,229,0.05))', borderColor: 'rgba(124,58,237,0.25)' }}>
        <div style={{ display: 'flex', gap: 'var(--space-6)', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-2xl)', background: 'rgba(124,58,237,0.2)', color: '#A78BFA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--text-4xl)', fontWeight: 800, flexShrink: 0 }}>{ex.logo}</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
              <div>
                <h1 className="at-page-title">{ex.companyName}</h1>
                <span style={{ background: 'rgba(124,58,237,0.15)', color: '#A78BFA', padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: 700 }}>{ex.category}</span>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <Button variant="outline" size="sm" onClick={() => toggleExhibitorFavorite(ex.id)}>
                  <Star size={15} fill={isFav ? '#A78BFA' : 'none'}/> {isFav ? 'Favorited' : 'Add to Favorites'}
                </Button>
                <Link to="/attendee/messages"><Button variant="ghost" size="sm"><MessageSquare size={15}/> Contact</Button></Link>
                <Link to="/attendee/floor-plan"><Button size="sm"><Map size={15}/> Locate Booth</Button></Link>
              </div>
            </div>
          </div>
        </div>

        {/* Meta info row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 'var(--space-4)', marginTop: 'var(--space-6)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)', fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><MapPin size={14} style={{ color: '#A78BFA' }}/><span>Booth {ex.boothNumber || 'Unassigned'} · {ex.zone || 'N/A'}</span></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Globe size={14} style={{ color: '#A78BFA' }}/><span>{ex.website}</span></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Mail size={14} style={{ color: '#A78BFA' }}/><span>{ex.email}</span></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Phone size={14} style={{ color: '#A78BFA' }}/><span>{ex.phone}</span></div>
        </div>
      </div>

      <div className="at-two-col">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="at-card">
            <h2 className="at-card-title">Company Overview</h2>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', lineHeight: '1.7' }}>{ex.description}</p>
          </div>

          <div className="at-card">
            <h2 className="at-card-title">Products & Services Showcased</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 'var(--space-3)' }}>
              {ex.products.map((p, i) => (
                <div key={i} style={{ padding: 'var(--space-3)', background: 'var(--color-bg-input)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', fontWeight: 600 }}>
                  {p}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="at-card">
          <h2 className="at-card-title">Event Participation</h2>
          <div style={{ fontSize: 'var(--text-sm)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            <div><span style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}>Event</span><p style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{ex.eventName}</p></div>
            <div><span style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}>Booth Number</span><p style={{ fontWeight: 700, fontSize: 'var(--text-xl)', color: '#A78BFA' }}>{ex.boothNumber || 'Unassigned'}</p></div>
            <div><span style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}>Zone / Hall</span><p style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{ex.zone || 'N/A'}</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
