import { useState } from 'react';
import { Plus, Edit2, Trash2, Users, Search, Mail, Phone, Calendar, X, Check } from 'lucide-react';
import { useExhibitor } from '../../context/ExhibitorContext';
import { Button } from '../../components/Button';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import { StatusBadge } from '../../components/admin/StatusBadge';
import './ExhibitorShared.css';

export function ExStaffManagement() {
  const { staff, addStaff, updateStaff, removeStaff } = useExhibitor();
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const [formData, setFormData] = useState({
    name: '', role: '', email: '', phone: '', assignedEvent: 'TechExpo Global 2026', status: 'Active'
  });

  const filteredStaff = staff.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAddModal = () => {
    setEditingMember(null);
    setFormData({ name: '', role: '', email: '', phone: '', assignedEvent: 'TechExpo Global 2026', status: 'Active' });
    setModalOpen(true);
  };

  const openEditModal = (member) => {
    setEditingMember(member);
    setFormData({ name: member.name, role: member.role, email: member.email, phone: member.phone, assignedEvent: member.assignedEvent, status: member.status });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingMember) {
      updateStaff({ ...editingMember, ...formData });
    } else {
      addStaff(formData);
    }
    setModalOpen(false);
  };

  return (
    <div className="ex-page">
      <div className="ex-page-header">
        <div>
          <h1 className="ex-page-title">Staff Management</h1>
          <p className="ex-page-subtitle">Assign and manage team members attending the expo booths</p>
        </div>
        <Button size="sm" onClick={openAddModal}><Plus size={15}/> Add Staff Member</Button>
      </div>

      <div className="ex-filters-bar">
        <div className="ex-search-wrap">
          <Search size={16} className="ex-search-icon" />
          <input
            type="text"
            placeholder="Search staff members..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Staff Table */}
      <div className="ex-table-card">
        <div className="ex-table-wrap">
          <table className="ex-table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Role</th>
                <th>Contact</th>
                <th>Assigned Event</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStaff.map(member => (
                <tr key={member.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--gradient-accent)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#fff', fontWeight: 700, fontSize: 'var(--text-xs)' }}>
                        {member.name[0]}
                      </div>
                      <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{member.name}</span>
                    </div>
                  </td>
                  <td>{member.role}</td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', fontSize: 'var(--text-xs)' }}>
                      <span>{member.email}</span>
                      <span style={{ color: 'var(--color-text-muted)' }}>{member.phone}</span>
                    </div>
                  </td>
                  <td>{member.assignedEvent}</td>
                  <td><StatusBadge status={member.status} /></td>
                  <td>
                    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                      <button className="ex-icon-btn" title="Edit" onClick={() => openEditModal(member)}>
                        <Edit2 size={14} />
                      </button>
                      <button className="ex-icon-btn danger" title="Remove" onClick={() => setDeleteId(member.id)}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredStaff.length === 0 && (
                <tr><td colSpan="6" className="ex-table-empty">No staff members found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 'var(--space-4)' }}>
          <form onSubmit={handleSubmit} className="ex-card" style={{ width: '100%', maxWidth: '480px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-2xl)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                {editingMember ? 'Edit Staff Member' : 'Add Staff Member'}
              </h3>
              <button type="button" className="ex-sidebar-close" onClick={() => setModalOpen(false)} style={{ display: 'block' }}>
                <X size={20} />
              </button>
            </div>

            <div className="ex-form-group" style={{ marginBottom: 'var(--space-3)' }}>
              <label className="ex-form-label">Full Name *</label>
              <input type="text" className="ex-form-input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
            </div>

            <div className="ex-form-group" style={{ marginBottom: 'var(--space-3)' }}>
              <label className="ex-form-label">Job Role / Position *</label>
              <input type="text" className="ex-form-input" value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })} required />
            </div>

            <div className="ex-form-group" style={{ marginBottom: 'var(--space-3)' }}>
              <label className="ex-form-label">Email *</label>
              <input type="email" className="ex-form-input" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
            </div>

            <div className="ex-form-group" style={{ marginBottom: 'var(--space-3)' }}>
              <label className="ex-form-label">Phone</label>
              <input type="text" className="ex-form-input" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
            </div>

            <div className="ex-form-group" style={{ marginBottom: 'var(--space-4)' }}>
              <label className="ex-form-label">Assigned Event</label>
              <input type="text" className="ex-form-input" value={formData.assignedEvent} onChange={e => setFormData({ ...formData, assignedEvent: e.target.value })} />
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
              <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button type="submit" variant="primary"><Check size={16}/> Save Staff Member</Button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) removeStaff(deleteId);
          setDeleteId(null);
        }}
        title="Remove Staff Member"
        message="Are you sure you want to remove this staff member from your exhibitor team?"
        confirmText="Remove Member"
      />
    </div>
  );
}
