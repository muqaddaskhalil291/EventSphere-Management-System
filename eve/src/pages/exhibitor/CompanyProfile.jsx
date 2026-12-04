import { useState } from 'react';
import { Building2, Mail, Phone, Globe, MapPin, Edit3, Save, X, Upload } from 'lucide-react';
import { useExhibitor } from '../../context/ExhibitorContext';
import { Button } from '../../components/Button';
import './ExhibitorShared.css';

export function ExCompanyProfile() {
  const { profile, updateProfile } = useExhibitor();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...profile });

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({ ...profile });
    setIsEditing(false);
  };

  return (
    <div className="ex-page">
      <div className="ex-page-header">
        <div>
          <h1 className="ex-page-title">Company Profile</h1>
          <p className="ex-page-subtitle">Manage your exhibitor public brand, logo, and contact details</p>
        </div>
        {!isEditing ? (
          <Button size="sm" onClick={() => setIsEditing(true)}>
            <Edit3 size={15} /> Edit Profile
          </Button>
        ) : (
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <Button variant="ghost" size="sm" onClick={handleCancel}>
              <X size={15} /> Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleSave}>
              <Save size={15} /> Save Changes
            </Button>
          </div>
        )}
      </div>

      {!isEditing ? (
        /* View Mode */
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 'var(--space-6)' }}>
          {/* Logo & Quick Info */}
          <div className="ex-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 'var(--space-4)' }}>
            <div style={{ width: '96px', height: '96px', borderRadius: 'var(--radius-2xl)', background: 'var(--gradient-accent)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#fff', fontSize: 'var(--text-4xl)', fontWeight: 800 }}>
              {profile.logo}
            </div>

            <div>
              <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 800, color: 'var(--color-text-primary)' }}>{profile.companyName}</h2>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-accent)', background: 'rgba(6,182,212,0.1)', padding: '2px 10px', borderRadius: 'var(--radius-full)', fontWeight: 600 }}>
                {profile.industry}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', width: '100%', textAlign: 'left', marginTop: 'var(--space-2)', fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <Globe size={14} style={{ color: 'var(--color-accent)' }} />
                <a href={profile.website} target="_blank" rel="noreferrer" style={{ color: 'var(--color-accent)', textDecoration: 'none' }}>{profile.website}</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <Mail size={14} style={{ color: 'var(--color-accent)' }} />
                <span>{profile.email}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <Phone size={14} style={{ color: 'var(--color-accent)' }} />
                <span>{profile.phone}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
                <MapPin size={14} style={{ color: 'var(--color-accent)', marginTop: '2px' }} />
                <span>{profile.address}</span>
              </div>
            </div>
          </div>

          {/* Detailed Overview */}
          <div className="ex-card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
            <div>
              <h3 style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--space-2)' }}>About Company</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>{profile.description}</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)', fontSize: 'var(--text-sm)' }}>
              <div>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Contact Person</span>
                <p style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginTop: '2px' }}>{profile.contactPerson}</p>
              </div>
              <div>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Company Size</span>
                <p style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginTop: '2px' }}>{profile.employees} employees</p>
              </div>
              <div>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Founded</span>
                <p style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginTop: '2px' }}>{profile.founded}</p>
              </div>
              <div>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Exhibitor ID</span>
                <p style={{ fontWeight: 600, color: 'var(--color-accent)', marginTop: '2px' }}>{profile.id}</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Edit Mode Form */
        <form onSubmit={handleSave} className="ex-card">
          <h2 className="ex-card-title">Edit Company Details</h2>
          <div className="ex-form-grid">
            <div className="ex-form-group">
              <label className="ex-form-label">Company Name</label>
              <input type="text" className="ex-form-input" value={formData.companyName} onChange={e => setFormData({ ...formData, companyName: e.target.value })} required />
            </div>

            <div className="ex-form-group">
              <label className="ex-form-label">Industry / Category</label>
              <input type="text" className="ex-form-input" value={formData.industry} onChange={e => setFormData({ ...formData, industry: e.target.value })} required />
            </div>

            <div className="ex-form-group">
              <label className="ex-form-label">Contact Person</label>
              <input type="text" className="ex-form-input" value={formData.contactPerson} onChange={e => setFormData({ ...formData, contactPerson: e.target.value })} required />
            </div>

            <div className="ex-form-group">
              <label className="ex-form-label">Email</label>
              <input type="email" className="ex-form-input" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
            </div>

            <div className="ex-form-group">
              <label className="ex-form-label">Phone</label>
              <input type="text" className="ex-form-input" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
            </div>

            <div className="ex-form-group">
              <label className="ex-form-label">Website</label>
              <input type="text" className="ex-form-input" value={formData.website} onChange={e => setFormData({ ...formData, website: e.target.value })} />
            </div>

            <div className="ex-form-group ex-col-span-2">
              <label className="ex-form-label">Office Address</label>
              <input type="text" className="ex-form-input" value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} />
            </div>

            <div className="ex-form-group ex-col-span-2">
              <label className="ex-form-label">Company Overview / Description</label>
              <textarea rows={4} className="ex-form-input" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
            </div>
          </div>

          <div className="ex-form-actions">
            <Button type="button" variant="ghost" onClick={handleCancel}>Cancel</Button>
            <Button type="submit" variant="primary"><Save size={15}/> Save Changes</Button>
          </div>
        </form>
      )}
    </div>
  );
}
