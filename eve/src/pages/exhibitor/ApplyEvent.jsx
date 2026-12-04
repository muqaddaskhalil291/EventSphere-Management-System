import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Send, Save, Upload, FileText, CheckCircle2 } from 'lucide-react';
import { useExhibitor } from '../../context/ExhibitorContext';
import { events as initialEvents } from '../../data/events';
import { Button } from '../../components/Button';
import './ExhibitorShared.css';

export function ExApplyEvent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { profile, products, addApplication, showToast } = useExhibitor();

  const event = initialEvents.find(e => String(e.id) === String(id)) || initialEvents[0];

  const [formData, setFormData] = useState({
    companyName: profile.companyName,
    category: profile.industry,
    contactPerson: profile.contactPerson,
    email: profile.email,
    phone: profile.phone,
    description: profile.description,
    specialRequirements: '',
    selectedProducts: products.map(p => p.name),
    documentsUploaded: ['Company_Registration_2026.pdf'],
  });

  const [errors, setErrors] = useState({});

  const handleProductToggle = (prodName) => {
    setFormData(prev => ({
      ...prev,
      selectedProducts: prev.selectedProducts.includes(prodName)
        ? prev.selectedProducts.filter(p => p !== prodName)
        : [...prev.selectedProducts, prodName]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description.trim()) {
      setErrors({ description: 'Company description is required.' });
      return;
    }

    addApplication({
      eventId: String(event.id),
      eventName: event.title,
      eventDate: event.startDate || event.date || '2026-10-15',
      eventLocation: event.location,
      category: formData.category,
      specialRequirements: formData.specialRequirements,
      adminNote: null,
    });

    navigate('/exhibitor/events');
  };

  const handleSaveDraft = () => {
    showToast('Application draft saved locally.', 'info');
  };

  return (
    <div className="ex-page">
      <Link to={`/exhibitor/events/${event.id}`} className="ex-back-link">
        <ArrowLeft size={14} /> Back to Event Details
      </Link>

      <div className="ex-page-header">
        <div>
          <h1 className="ex-page-title">Exhibitor Application</h1>
          <p className="ex-page-subtitle">Applying for: <strong style={{ color: 'var(--color-text-primary)' }}>{event.title}</strong></p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="ex-card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        {/* Section 1: Company Information */}
        <div>
          <h2 className="ex-card-title">1. Company Information</h2>
          <div className="ex-form-grid">
            <div className="ex-form-group">
              <label className="ex-form-label">Company Name</label>
              <input type="text" className="ex-form-input" value={formData.companyName} readOnly style={{ opacity: 0.8 }} />
            </div>

            <div className="ex-form-group">
              <label className="ex-form-label">Industry / Category</label>
              <input type="text" className="ex-form-input" value={formData.category} readOnly style={{ opacity: 0.8 }} />
            </div>

            <div className="ex-form-group">
              <label className="ex-form-label">Contact Person</label>
              <input type="text" className="ex-form-input" value={formData.contactPerson} readOnly style={{ opacity: 0.8 }} />
            </div>

            <div className="ex-form-group">
              <label className="ex-form-label">Contact Email</label>
              <input type="email" className="ex-form-input" value={formData.email} readOnly style={{ opacity: 0.8 }} />
            </div>
          </div>
        </div>

        {/* Section 2: Products to Showcase */}
        <div style={{ paddingTop: 'var(--space-5)', borderTop: '1px solid var(--color-border)' }}>
          <h2 className="ex-card-title">2. Products & Services to Showcase</h2>
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-4)' }}>
            Select products/services from your showcase catalog for this event:
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 'var(--space-3)' }}>
            {products.map(p => {
              const isSelected = formData.selectedProducts.includes(p.name);
              return (
                <div
                  key={p.id}
                  onClick={() => handleProductToggle(p.name)}
                  style={{
                    padding: 'var(--space-3) var(--space-4)',
                    borderRadius: 'var(--radius-lg)',
                    border: isSelected ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
                    background: isSelected ? 'rgba(6,182,212,0.08)' : 'var(--color-bg-input)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: 'var(--text-sm)',
                    color: isSelected ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                    fontWeight: 500
                  }}
                >
                  <span>{p.name}</span>
                  {isSelected && <CheckCircle2 size={16} />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 3: Company Description */}
        <div style={{ paddingTop: 'var(--space-5)', borderTop: '1px solid var(--color-border)' }}>
          <h2 className="ex-card-title">3. Showcase Description</h2>
          <div className="ex-form-group">
            <label className="ex-form-label">Describe what you will exhibit *</label>
            <textarea
              rows={4}
              className={`ex-form-input ${errors.description ? 'error' : ''}`}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Detail your booth goals, target attendees, and key demonstrations..."
            />
            {errors.description && <span className="ex-field-error">{errors.description}</span>}
          </div>
        </div>

        {/* Section 4: Special Requirements */}
        <div style={{ paddingTop: 'var(--space-5)', borderTop: '1px solid var(--color-border)' }}>
          <h2 className="ex-card-title">4. Special Requirements</h2>
          <div className="ex-form-group">
            <label className="ex-form-label">Electricity, extra space, heavy equipment, internet...</label>
            <textarea
              rows={3}
              className="ex-form-input"
              value={formData.specialRequirements}
              onChange={(e) => setFormData({ ...formData, specialRequirements: e.target.value })}
              placeholder="Specify power requirements (e.g. 16A), internet bandwidth, AV equipment, or booth position preferences..."
            />
          </div>
        </div>

        {/* Section 5: Documents */}
        <div style={{ paddingTop: 'var(--space-5)', borderTop: '1px solid var(--color-border)' }}>
          <h2 className="ex-card-title">5. Required Documents</h2>
          <div style={{ border: '2px dashed var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-3)' }}>
            <Upload size={32} style={{ color: 'var(--color-accent)' }} />
            <div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', fontWeight: 600 }}>Company Registration & Insurance PDF</p>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Simulated file upload placeholder</p>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={() => showToast('Simulated document attached.', 'info')}>
              <FileText size={14} /> Attach File
            </Button>
          </div>
        </div>

        {/* Actions */}
        <div className="ex-form-actions">
          <Button type="button" variant="ghost" onClick={() => navigate('/exhibitor/browse-events')}>Cancel</Button>
          <Button type="button" variant="outline" onClick={handleSaveDraft}><Save size={15}/> Save Draft</Button>
          <Button type="submit" variant="primary"><Send size={15}/> Submit Application</Button>
        </div>
      </form>
    </div>
  );
}
