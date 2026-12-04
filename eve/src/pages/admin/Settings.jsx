import { useState } from 'react';
import { adminUser } from '../../data/adminData';
import { Button } from '../../components/Button';
import { Save, User, Bell, Sliders } from 'lucide-react';
import './Settings.css';

export function Settings() {
  const [profile, setProfile] = useState({
    name: adminUser.name,
    email: adminUser.email,
    phone: '+1 555-0199',
  });

  const [notifications, setNotifications] = useState({
    applications: true,
    registrations: true,
    schedules: false,
    system: true,
  });

  const [compactMode, setCompactMode] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    setSavedMessage('Settings successfully saved!');
    setTimeout(() => setSavedMessage(''), 3000);
  };

  return (
    <div className="admin-settings-page">
      <div>
        <h1 className="admin-page-title">Settings</h1>
        <p className="admin-page-subtitle">Configure personal profile information and application preferences.</p>
      </div>

      {savedMessage && (
        <div className="settings-saved-alert">
          <span>{savedMessage}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="settings-grid">
        <div className="settings-main-col">
          {/* Profile Section */}
          <div className="settings-card">
            <div className="card-header-icon-title">
              <User size={18} className="card-header-icon" />
              <h2>Profile Settings</h2>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input 
                  type="email" 
                  className="form-input" 
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                />
              </div>
              <div className="form-group col-span-2">
                <label className="form-label">Contact Phone</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Preferences Section */}
          <div className="settings-card">
            <div className="card-header-icon-title">
              <Sliders size={18} className="card-header-icon" />
              <h2>Appearance & Layout</h2>
            </div>
            <div className="preferences-list">
              <div className="preference-item">
                <div>
                  <span className="pref-title">Compact Mode</span>
                  <span className="pref-desc">Reduces padding to show more information on tables.</span>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={compactMode}
                    onChange={(e) => setCompactMode(e.target.checked)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="settings-sidebar-col">
          {/* Notification Preferences */}
          <div className="settings-card">
            <div className="card-header-icon-title">
              <Bell size={18} className="card-header-icon" />
              <h2>Notification Preferences</h2>
            </div>
            <div className="preferences-list">
              <div className="preference-item">
                <div>
                  <span className="pref-title">Exhibitor Applications</span>
                  <span className="pref-desc">Notify when a new booth request is made.</span>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={notifications.applications}
                    onChange={(e) => setNotifications({ ...notifications, applications: e.target.checked })}
                  />
                  <span className="slider round"></span>
                </label>
              </div>
              <div className="preference-item">
                <div>
                  <span className="pref-title">Event Registrations</span>
                  <span className="pref-desc">Notify on milestones or attendee signups.</span>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={notifications.registrations}
                    onChange={(e) => setNotifications({ ...notifications, registrations: e.target.checked })}
                  />
                  <span className="slider round"></span>
                </label>
              </div>
              <div className="preference-item">
                <div>
                  <span className="pref-title">Schedule Updates</span>
                  <span className="pref-desc">Alerts when session speakers change.</span>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={notifications.schedules}
                    onChange={(e) => setNotifications({ ...notifications, schedules: e.target.checked })}
                  />
                  <span className="slider round"></span>
                </label>
              </div>
              <div className="preference-item">
                <div>
                  <span className="pref-title">System Alerts</span>
                  <span className="pref-desc">Security and platform configurations.</span>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={notifications.system}
                    onChange={(e) => setNotifications({ ...notifications, system: e.target.checked })}
                  />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          </div>

          <div className="settings-actions-card">
            <Button type="submit" fullWidth><Save size={16} /> Save Settings</Button>
          </div>
        </div>
      </form>
    </div>
  );
}
export { Settings as default };
