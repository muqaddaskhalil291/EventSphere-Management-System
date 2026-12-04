import { Settings, Building2, Users } from 'lucide-react';
import './RoleSelector.css';

const roles = [
  {
    id: 'admin',
    label: 'Admin / Organizer',
    icon: Settings,
    description: 'Create and manage events, exhibitors, and booths',
    color: '#4F46E5',
  },
  {
    id: 'exhibitor',
    label: 'Exhibitor',
    icon: Building2,
    description: 'Register your company and reserve a booth',
    color: '#7C3AED',
  },
  {
    id: 'attendee',
    label: 'Attendee',
    icon: Users,
    description: 'Browse events, discover exhibitors, attend sessions',
    color: '#06B6D4',
  },
];

export function RoleSelector({ selected, onChange, hideAdmin = false }) {
  const filteredRoles = hideAdmin ? roles.filter((r) => r.id !== 'admin') : roles;

  return (
    <div className="role-selector">
      {filteredRoles.map((role) => {
        const Icon = role.icon;
        const isSelected = selected === role.id;
        return (
          <button
            key={role.id}
            type="button"
            className={`role-option ${isSelected ? 'role-option-selected' : ''}`}
            onClick={() => onChange(role.id)}
            style={{ '--role-color': role.color }}
          >
            <div className="role-icon-wrap">
              <Icon size={20} />
            </div>
            <div className="role-text">
              <span className="role-label">{role.label}</span>
              <span className="role-desc">{role.description}</span>
            </div>
            <div className="role-check">
              {isSelected && (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7L5.5 10.5L12 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
