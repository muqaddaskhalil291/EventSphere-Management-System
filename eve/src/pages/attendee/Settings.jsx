import { useState } from 'react';
import { Save, User, Bell, Shield, Smartphone } from 'lucide-react';
import { useAttendee } from '../../context/AttendeeContext';
import { Button } from '../../components/Button';
import './AttendeeShared.css';

export function AtSettings() {
  const { profile, updateProfile } = useAttendee();
  const [formData, setFormData] = useState({ ...profile });
  const [activeTab, setActiveTab] = useState('profile');

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
  };

  const tabs = [
    { id: 'profile', icon: User, label: 'Profile Information' },
    { id: 'notifications', icon: Bell, label: 'Notification Preferences' },
    { id: 'privacy', icon: Shield, label: 'Privacy & Security' },
    { id: 'devices', icon: Smartphone, label: 'Linked Devices' },
  ];

  return (
    <div className="at-page">
      <div className="at-page-header">
        <div>
          <h1 className="at-page-title">Settings</h1>
          <p className="at-page-subtitle">Manage your profile, preferences, and security</p>
        </div>
      </div>

      <div className="at-two-col" style={{ gridTemplateColumns: '250px 1fr' }}>
        {/* Settings Navigation */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                  padding: 'var(--space-3) var(--space-4)',
                  background: activeTab === tab.id ? 'rgba(124,58,237,0.1)' : 'transparent',
                  border: 'none', borderRadius: 'var(--radius-lg)',
                  color: activeTab === tab.id ? '#A78BFA' : 'var(--color-text-secondary)',
                  fontWeight: activeTab === tab.id ? 600 : 500,
                  fontSize: 'var(--text-sm)', textAlign: 'left', cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
              >
                <Icon size={18} /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* Settings Content */}
        <div className="at-card">
          {activeTab === 'profile' && (
            <form onSubmit={handleSubmit}>
              <h2 className="at-card-title">Profile Information</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, #7C3AED, #A78BFA)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 'var(--text-3xl)', fontWeight: 800 }}>{formData.avatar}</div>
                <div>
                  <Button variant="outline" size="sm">Change Avatar</Button>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 'var(--space-2)' }}>Recommended size 256x256px.</p>
                </div>
              </div>
              
              <div className="at-form-grid">
                <div className="at-form-group"><label className="at-form-label">First Name</label><input type="text" className="at-form-input" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} required/></div>
                <div className="at-form-group"><label className="at-form-label">Last Name</label><input type="text" className="at-form-input" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} required/></div>
                <div className="at-form-group"><label className="at-form-label">Email Address</label><input type="email" className="at-form-input" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required/></div>
                <div className="at-form-group"><label className="at-form-label">Phone Number</label><input type="text" className="at-form-input" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}/></div>
                <div className="at-form-group"><label className="at-form-label">Organization</label><input type="text" className="at-form-input" value={formData.organization} onChange={e => setFormData({...formData, organization: e.target.value})}/></div>
                <div className="at-form-group"><label className="at-form-label">Job Title</label><input type="text" className="at-form-input" value={formData.jobTitle} onChange={e => setFormData({...formData, jobTitle: e.target.value})}/></div>
                <div className="at-form-group at-col-span-2"><label className="at-form-label">Areas of Interest (Comma separated)</label><input type="text" className="at-form-input" value={formData.interests.join(', ')} onChange={e => setFormData({...formData, interests: e.target.value.split(',').map(s=>s.trim())})}/></div>
              </div>
              <div className="at-form-actions">
                <Button type="submit" variant="primary"><Save size={16}/> Save Changes</Button>
              </div>
            </form>
          )}

          {activeTab === 'notifications' && (
            <div>
              <h2 className="at-card-title">Notification Preferences</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                {[
                  { title: 'Event Reminders', desc: 'Get notified before your registered events start' },
                  { title: 'Session Updates', desc: 'Alerts for schedule changes or cancellations' },
                  { title: 'New Messages', desc: 'Notifications when an exhibitor or organizer messages you' },
                  { title: 'Marketing Emails', desc: 'Promotions for upcoming EventSphere expos' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border)' }}>
                    <div>
                      <p style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{item.title}</p>
                      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{item.desc}</p>
                    </div>
                    <label style={{ position: 'relative', display: 'inline-block', width: '40px', height: '20px' }}>
                      <input type="checkbox" defaultChecked={i !== 3} style={{ opacity: 0, width: 0, height: 0 }} />
                      <span style={{ position: 'absolute', cursor: 'pointer', inset: 0, background: i !== 3 ? '#A78BFA' : 'var(--color-bg-input)', borderRadius: '20px', transition: '0.4s' }}></span>
                    </label>
                  </div>
                ))}
              </div>
              <div className="at-form-actions">
                <Button variant="primary">Save Preferences</Button>
              </div>
            </div>
          )}

          {(activeTab === 'privacy' || activeTab === 'devices') && (
            <div className="at-empty-state" style={{ border: 'none' }}>
              <div className="at-empty-icon"><Shield size={32}/></div>
              <h3>Under Construction</h3>
              <p>This settings section is currently being developed.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
