import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Send } from 'lucide-react';
import { useAttendee } from '../../context/AttendeeContext';
import { events } from '../../data/events';
import { Button } from '../../components/Button';
import './AttendeeShared.css';

export function AtEventRegistration() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { profile, isRegisteredForEvent, registerForEvent } = useAttendee();
  const event = events.find(e => String(e.id) === String(id)) || events[0];
  const alreadyReg = isRegisteredForEvent(event.id);

  const [formData, setFormData] = useState({
    fullName: profile.fullName,
    email: profile.email,
    phone: profile.phone,
    organization: profile.organization,
    jobTitle: profile.jobTitle,
    industry: profile.industry,
    interests: profile.interests.join(', '),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await registerForEvent({ eventId: String(event.id || event._id), eventName: event.title, eventDate: event.date || event.startDate, eventLocation: event.location });
    navigate('/attendee/events');
  };

  if (alreadyReg) return (
    <div className="at-page">
      <Link to={`/attendee/events/${event.id}`} className="at-back-link"><ArrowLeft size={14}/> Back</Link>
      <div className="at-card" style={{ textAlign: 'center', padding: 'var(--space-16)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-4)' }}>
        <CheckCircle2 size={64} style={{ color: '#34d399' }}/>
        <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--color-text-primary)' }}>You're Already Registered!</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>You have already registered for <strong>{event.title}</strong>.</p>
        <Link to="/attendee/events"><Button variant="primary">View My Events</Button></Link>
      </div>
    </div>
  );

  return (
    <div className="at-page">
      <Link to={`/attendee/events/${event.id}`} className="at-back-link"><ArrowLeft size={14}/> Back to Event Details</Link>

      <div className="at-page-header">
        <div>
          <h1 className="at-page-title">Event Registration</h1>
          <p className="at-page-subtitle">Registering for: <strong style={{ color: 'var(--color-text-primary)' }}>{event.title}</strong></p>
        </div>
      </div>

      {/* Event Confirmation Summary */}
      <div className="at-card" style={{ background: 'rgba(124,58,237,0.06)', borderColor: 'rgba(124,58,237,0.3)' }}>
        <h2 className="at-card-title">Registration Summary</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)', fontSize: 'var(--text-sm)' }}>
          <div><span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Event</span><p style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginTop: '2px' }}>{event.title}</p></div>
          <div><span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Date</span><p style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginTop: '2px' }}>{new Date(event.date).toLocaleDateString()}</p></div>
          <div><span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Location</span><p style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginTop: '2px' }}>{event.location}</p></div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="at-card">
        <h2 className="at-card-title">Attendee Information</h2>
        <div className="at-form-grid">
          <div className="at-form-group"><label className="at-form-label">Full Name *</label><input type="text" className="at-form-input" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} required /></div>
          <div className="at-form-group"><label className="at-form-label">Email *</label><input type="email" className="at-form-input" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required /></div>
          <div className="at-form-group"><label className="at-form-label">Phone</label><input type="text" className="at-form-input" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} /></div>
          <div className="at-form-group"><label className="at-form-label">Organization / Company</label><input type="text" className="at-form-input" value={formData.organization} onChange={e => setFormData({...formData, organization: e.target.value})} /></div>
          <div className="at-form-group"><label className="at-form-label">Job Title</label><input type="text" className="at-form-input" value={formData.jobTitle} onChange={e => setFormData({...formData, jobTitle: e.target.value})} /></div>
          <div className="at-form-group"><label className="at-form-label">Industry</label><input type="text" className="at-form-input" value={formData.industry} onChange={e => setFormData({...formData, industry: e.target.value})} /></div>
          <div className="at-form-group at-col-span-2"><label className="at-form-label">Areas of Interest</label><input type="text" className="at-form-input" value={formData.interests} onChange={e => setFormData({...formData, interests: e.target.value})} placeholder="e.g. AI, Cloud Computing, Digital Transformation" /></div>
        </div>
        <div className="at-form-actions">
          <Button type="button" variant="ghost" onClick={() => navigate(`/attendee/events/${event.id}`)}>Cancel</Button>
          <Button type="submit" variant="primary"><Send size={15}/> Confirm Registration</Button>
        </div>
      </form>
    </div>
  );
}
