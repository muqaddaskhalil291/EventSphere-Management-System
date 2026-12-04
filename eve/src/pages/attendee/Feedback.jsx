import { useState } from 'react';
import { Send, Star, HelpCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { useAttendee } from '../../context/AttendeeContext';
import { feedbackService } from '../../services/feedbackService';
import { Button } from '../../components/Button';
import './AttendeeShared.css';

export function AtFeedback() {
  const { showToast } = useAttendee();
  const [topic, setTopic] = useState('general');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim() || submitting) return;

    try {
      setSubmitting(true);
      await feedbackService.submitFeedback({
        type: topic === 'app' || topic === 'support' || topic === 'other' ? 'general' : topic,
        rating: Number(rating) || 5,
        comment: message.trim(),
        isPublic: true,
      });
      showToast('Feedback submitted successfully. Thank you!');
      setTopic('general');
      setRating(5);
      setMessage('');
    } catch (err) {
      console.error('Failed to submit feedback:', err);
      showToast(err.message || 'Failed to submit feedback. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="at-page">
      <div className="at-page-header">
        <div>
          <h1 className="at-page-title">Feedback & Support</h1>
          <p className="at-page-subtitle">Share your experience or get help from the EventSphere team</p>
        </div>
      </div>

      <div className="at-two-col">
        <form onSubmit={handleSubmit} className="at-card">
          <h2 className="at-card-title">Submit Feedback / Request Help</h2>
          
          <div className="at-form-grid" style={{ gridTemplateColumns: '1fr' }}>
            <div className="at-form-group">
              <label className="at-form-label">Topic</label>
              <select className="at-form-input" value={topic} onChange={e => setTopic(e.target.value)}>
                <option value="general">General Feedback</option>
                <option value="event">Event Experience</option>
                <option value="session">Session Feedback</option>
                <option value="exhibitor">Exhibitor Experience</option>
                <option value="app">App Experience</option>
                <option value="support">Technical Support</option>
              </select>
            </div>

            <div className="at-form-group">
              <label className="at-form-label">Rating (1 to 5 Stars)</label>
              <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                {[1, 2, 3, 4, 5].map(r => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRating(r)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: r <= rating ? '#fbbf24' : 'var(--color-border)',
                      transition: 'color 0.2s',
                    }}
                  >
                    <Star size={32} fill={r <= rating ? '#fbbf24' : 'none'} />
                  </button>
                ))}
              </div>
            </div>

            <div className="at-form-group">
              <label className="at-form-label">Message</label>
              <textarea
                className="at-form-input"
                rows="6"
                placeholder="Please describe your experience or issue..."
                value={message}
                onChange={e => setMessage(e.target.value)}
                required
              />
            </div>
          </div>
          
          <div className="at-form-actions">
            <Button type="submit" variant="primary" disabled={!message.trim() || submitting}>
              {submitting ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
              {submitting ? 'Submitting...' : 'Submit Feedback'}
            </Button>
          </div>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="at-card" style={{ display: 'flex', gap: 'var(--space-4)' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(96,165,250,0.15)', color: '#60a5fa', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <HelpCircle size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--color-text-primary)' }}>Help Center</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-2)', lineHeight: '1.5' }}>
                Browse our FAQs and knowledge base for quick answers about registration, ticketing, and event navigation.
              </p>
              <Button variant="outline" size="sm" style={{ marginTop: 'var(--space-3)' }}>Visit Help Center</Button>
            </div>
          </div>

          <div className="at-card" style={{ display: 'flex', gap: 'var(--space-4)' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(239,68,68,0.15)', color: '#f87171', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <AlertTriangle size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--color-text-primary)' }}>Report an Issue</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-2)', lineHeight: '1.5' }}>
                Experiencing a bug or technical issue? Let our support team know immediately.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AtFeedback;
