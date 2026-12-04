import { useState } from 'react';
import { Settings, Bell, Shield, Moon, Save } from 'lucide-react';
import { useExhibitor } from '../../context/ExhibitorContext';
import { Button } from '../../components/Button';
import './ExhibitorShared.css';

export function ExSettings() {
  const { profile, showToast } = useExhibitor();

  const [notifPrefs, setNotifPrefs] = useState({
    appUpdates: true,
    boothUpdates: true,
    scheduleChanges: true,
    messages: true,
    reminders: false,
  });

  const [appearance, setAppearance] = useState({
    compactMode: false,
    darkGlass: true,
  });

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Preferences updated successfully!');
  };

  return (
    <div className="ex-page">
      <div className="ex-page-header">
        <div>
          <h1 className="ex-page-title">Exhibitor Settings</h1>
          <p className="ex-page-subtitle">Configure your portal notifications, layout appearance, and account preferences</p>
        </div>
      </div>

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        {/* Account Settings */}
        <div className="ex-card">
          <h2 className="ex-card-title">Account Info</h2>
          <div className="ex-form-grid">
            <div className="ex-form-group">
              <label className="ex-form-label">Primary Account Email</label>
              <input type="email" className="ex-form-input" value={profile.email} readOnly style={{ opacity: 0.8 }} />
            </div>
            <div className="ex-form-group">
              <label className="ex-form-label">Contact Person</label>
              <input type="text" className="ex-form-input" value={profile.contactPerson} readOnly style={{ opacity: 0.8 }} />
            </div>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="ex-card">
          <h2 className="ex-card-title">Notification Preferences</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {[
              { key: 'appUpdates', label: 'Application Status Updates', desc: 'Receive email alerts when your event applications are approved or reviewed.' },
              { key: 'boothUpdates', label: 'Booth Reservation & Space Changes', desc: 'Alerts when booths are assigned or floor plans change.' },
              { key: 'scheduleChanges', label: 'Event Schedule Modifications', desc: 'Updates on keynote times, setup hours, and floor schedules.' },
              { key: 'messages', label: 'Direct Messages from Organizers', desc: 'Instant notifications for new messages from event staff.' },
              { key: 'reminders', label: 'Event Countdown Reminders', desc: 'Daily countdown reminders as event dates approach.' },
            ].map(item => (
              <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-3)', background: 'var(--color-bg-input)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
                <div>
                  <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>{item.label}</h4>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{item.desc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifPrefs[item.key]}
                  onChange={e => setNotifPrefs({ ...notifPrefs, [item.key]: e.target.checked })}
                  style={{ width: '18px', height: '18px', accentColor: 'var(--color-accent)', cursor: 'pointer' }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="ex-card">
          <h2 className="ex-card-title">Appearance & Display</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-3)', background: 'var(--color-bg-input)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
              <div>
                <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>Compact Data Grid View</h4>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Reduce table padding for dense data presentation.</p>
              </div>
              <input
                type="checkbox"
                checked={appearance.compactMode}
                onChange={e => setAppearance({ ...appearance, compactMode: e.target.checked })}
                style={{ width: '18px', height: '18px', accentColor: 'var(--color-accent)', cursor: 'pointer' }}
              />
            </div>
          </div>
        </div>

        <div className="ex-form-actions">
          <Button type="submit" variant="primary"><Save size={16}/> Save Settings</Button>
        </div>
      </form>
    </div>
  );
}
