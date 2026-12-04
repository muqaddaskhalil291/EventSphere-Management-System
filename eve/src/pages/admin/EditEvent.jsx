import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { eventService } from '../../services/eventService';
import { Button } from '../../components/Button';
import './EventForm.css';

export function EditEvent() {
  const { id } = useParams();
  const { updateEvent } = useAdmin();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(null);

  useEffect(() => {
    async function loadEvent() {
      setLoading(true);
      setApiError(null);
      try {
        const ev = await eventService.getEventById(id);
        if (ev) {
          setFormData({
            ...ev,
            date: ev.startDate ? ev.startDate.split('T')[0] : '',
            endDate: ev.endDate ? ev.endDate.split('T')[0] : '',
          });
        }
      } catch (err) {
        console.error('Failed to load event for editing:', err);
        setApiError(err.message || 'Failed to load event data.');
      } finally {
        setLoading(false);
      }
    }
    loadEvent();
  }, [id]);

  if (loading) {
    return <div className="admin-form-page" style={{ color: '#94A3B8' }}>Loading event data from database...</div>;
  }

  if (apiError && !formData) {
    return (
      <div className="admin-form-page">
        <div style={{ color: '#EF4444', marginBottom: '16px' }}>{apiError}</div>
        <Link to="/admin/events"><Button variant="primary">Back to Events</Button></Link>
      </div>
    );
  }

  const validate = () => {
    const newErrors = {};
    if (!formData.title) newErrors.title = 'Title is required';
    if (!formData.description) newErrors.description = 'Brief description is required';
    if (!formData.date) newErrors.date = 'Start date is required';
    if (!formData.city) newErrors.city = 'City is required';
    if (!formData.country) newErrors.country = 'Country is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setApiError(null);
    try {
      await updateEvent(formData);
      navigate('/admin/events');
    } catch (err) {
      console.error('Failed to update event:', err);
      setApiError(err.message || 'Failed to save changes.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  return (
    <div className="admin-form-page">
      <div className="form-header">
        <Link to="/admin/events" className="back-link">
          <ArrowLeft size={16} /> Back to Events
        </Link>
        <h1 className="admin-page-title">Edit Event</h1>
      </div>

      {apiError && (
        <div
          style={{
            padding: '16px',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            borderRadius: '8px',
            color: '#EF4444',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '16px',
          }}
        >
          <AlertCircle size={20} />
          <span>{apiError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="admin-form-card">
        <div className="form-grid">
          <div className="form-group col-span-2">
            <label className="form-label">Event Title *</label>
            <input 
              type="text" 
              name="title" 
              className={`form-input ${errors.title ? 'error' : ''}`}
              value={formData.title} 
              onChange={handleChange}
            />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </div>

          <div className="form-group col-span-2">
            <label className="form-label">Subtitle / Hook</label>
            <input 
              type="text" 
              name="subtitle" 
              className="form-input"
              value={formData.subtitle || ''} 
              onChange={handleChange}
            />
          </div>

          <div className="form-group col-span-2">
            <label className="form-label">Brief Description *</label>
            <textarea 
              name="description" 
              rows="2"
              className={`form-input ${errors.description ? 'error' : ''}`}
              value={formData.description} 
              onChange={handleChange}
            />
            {errors.description && <span className="field-error">{errors.description}</span>}
          </div>

          <div className="form-group col-span-2">
            <label className="form-label">Full Description</label>
            <textarea 
              name="fullDescription" 
              rows="4"
              className="form-input"
              value={formData.fullDescription || ''} 
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Start Date *</label>
            <input 
              type="date" 
              name="date" 
              className={`form-input ${errors.date ? 'error' : ''}`}
              value={formData.date} 
              onChange={handleChange}
            />
            {errors.date && <span className="field-error">{errors.date}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">End Date</label>
            <input 
              type="date" 
              name="endDate" 
              className="form-input"
              value={formData.endDate || ''} 
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Venue Location Name</label>
            <input 
              type="text" 
              name="location" 
              className="form-input"
              value={formData.location || ''} 
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">City *</label>
            <input 
              type="text" 
              name="city" 
              className={`form-input ${errors.city ? 'error' : ''}`}
              value={formData.city} 
              onChange={handleChange}
            />
            {errors.city && <span className="field-error">{errors.city}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Country *</label>
            <input 
              type="text" 
              name="country" 
              className={`form-input ${errors.country ? 'error' : ''}`}
              value={formData.country} 
              onChange={handleChange}
            />
            {errors.country && <span className="field-error">{errors.country}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Category</label>
            <select name="category" className="form-input" value={formData.category} onChange={handleChange}>
              <option value="Technology">Technology</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Sustainability">Sustainability</option>
              <option value="Finance">Finance</option>
              <option value="Education">Education</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Status</label>
            <select name="status" className="form-input" value={formData.status} onChange={handleChange}>
              <option value="Upcoming">Upcoming / Published</option>
              <option value="Active">Active</option>
              <option value="Draft">Draft</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input 
                type="checkbox" 
                name="registrationOpen" 
                checked={formData.registrationOpen}
                onChange={handleChange}
              />
              Open Registration Instantly
            </label>
          </div>
        </div>

        <div className="form-actions-bar">
          <Link to="/admin/events">
            <Button variant="ghost" type="button" disabled={isSubmitting}>Cancel</Button>
          </Link>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </form>
    </div>
  );
}
export { EditEvent as default };
