import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, X, MapPin, Globe, Phone, Mail, Award } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { Button } from '../../components/Button';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import './ExhibitorDetails.css';

export function ExhibitorDetails() {
  const { id } = useParams();
  const { applications, updateApplicationStatus, events, booths, assignBooth } = useAdmin();
  const exhibitor = applications.find((app) => app.id === id);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState('');
  const [selectedBoothId, setSelectedBoothId] = useState('');

  if (!exhibitor) {
    return (
      <div className="admin-ex-details-page">
        <Link to="/admin/exhibitors" className="back-link"><ArrowLeft size={16} /> Back to Exhibitors</Link>
        <p>Exhibitor not found.</p>
      </div>
    );
  }

  const event = events.find((e) => e.id === exhibitor.appliedEventId);
  const availableBoothsForEvent = booths.filter((b) => b.eventId === exhibitor.appliedEventId && b.status === 'Available');

  const handleActionClick = (action) => {
    setModalAction(action);
    setIsModalOpen(true);
  };

  const handleConfirmAction = () => {
    if (modalAction === 'approve') {
      updateApplicationStatus(exhibitor.id, 'Approved');
    } else if (modalAction === 'reject') {
      updateApplicationStatus(exhibitor.id, 'Rejected');
    } else if (modalAction === 'assign' && selectedBoothId) {
      assignBooth(selectedBoothId, exhibitor.id);
    }
  };

  return (
    <div className="admin-ex-details-page">
      <div className="details-header">
        <div>
          <Link to="/admin/exhibitors" className="back-link">
            <ArrowLeft size={16} /> Back to Exhibitors
          </Link>
          <div className="title-row">
            <div className="big-avatar">{exhibitor.companyName.charAt(0)}</div>
            <div>
              <h1 className="admin-page-title">{exhibitor.companyName}</h1>
              <div className="status-row">
                <StatusBadge status={exhibitor.status} />
                <span className="category-tag">{exhibitor.category}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="details-actions">
          {exhibitor.status === 'Pending' && (
            <>
              <Button variant="outline" size="sm" onClick={() => handleActionClick('approve')}>
                <Check size={14} /> Approve
              </Button>
              <Button variant="ghost" size="sm" onClick={() => handleActionClick('reject')}>
                <X size={14} /> Reject
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="details-grid">
        <div className="details-main-col">
          <div className="details-card">
            <h2>About the Company</h2>
            <p className="exhibitor-desc">{exhibitor.description}</p>
          </div>

          {exhibitor.status === 'Approved' && (
            <div className="details-card">
              <h2>Booth Allocation</h2>
              {exhibitor.assignedBooth ? (
                <div className="assigned-booth-alert">
                  <MapPin size={20} />
                  <div>
                    <h3>Assigned Booth: {exhibitor.assignedBooth}</h3>
                    <p>This exhibitor has successfully reserved a spot on the floor plan.</p>
                  </div>
                </div>
              ) : (
                <div className="assign-booth-form">
                  <p className="form-info">Select an available booth to allocate for this exhibitor.</p>
                  <div className="assign-controls">
                    <select 
                      value={selectedBoothId} 
                      onChange={(e) => setSelectedBoothId(e.target.value)}
                      className="booth-select"
                    >
                      <option value="">Choose a booth...</option>
                      {availableBoothsForEvent.map((b) => (
                        <option key={b.id} value={b.id}>{b.number} ({b.type} — {b.size})</option>
                      ))}
                    </select>
                    <Button 
                      size="sm" 
                      onClick={() => handleActionClick('assign')}
                      disabled={!selectedBoothId}
                    >
                      Assign Booth
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="details-sidebar-col">
          <div className="details-card">
            <h2>Contact Information</h2>
            <div className="contact-list">
              <div className="contact-item">
                <Award size={16} />
                <div>
                  <span className="contact-label">Representative</span>
                  <span className="contact-val">{exhibitor.contactPerson}</span>
                </div>
              </div>
              <div className="contact-item">
                <Mail size={16} />
                <div>
                  <span className="contact-label">Email</span>
                  <span className="contact-val">{exhibitor.email}</span>
                </div>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <div>
                  <span className="contact-label">Phone</span>
                  <span className="contact-val">{exhibitor.phone}</span>
                </div>
              </div>
              <div className="contact-item">
                <Globe size={16} />
                <div>
                  <span className="contact-label">Website</span>
                  <a href={exhibitor.website} target="_blank" rel="noreferrer" className="contact-val link">{exhibitor.website}</a>
                </div>
              </div>
            </div>
          </div>

          <div className="details-card">
            <h2>Application Details</h2>
            <div className="sidebar-info-list">
              <div className="sidebar-info-item">
                <span className="info-label">Applied Event:</span>
                <span className="info-value">{event?.title || 'Unknown Event'}</span>
              </div>
              <div className="sidebar-info-item">
                <span className="info-label">Applied Date:</span>
                <span className="info-value">{new Date(exhibitor.applicationDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmAction}
        title={
          modalAction === 'approve' 
            ? 'Approve Application' 
            : modalAction === 'reject' 
            ? 'Reject Application' 
            : 'Assign Booth'
        }
        message={
          modalAction === 'assign' 
            ? `Are you sure you want to assign booth to this exhibitor?` 
            : `Are you sure you want to change the application status to ${modalAction === 'approve' ? 'Approved' : 'Rejected'}?`
        }
        confirmText={modalAction === 'approve' ? 'Approve' : modalAction === 'reject' ? 'Reject' : 'Assign'}
        type={modalAction === 'reject' ? 'danger' : 'warning'}
      />
    </div>
  );
}
export { ExhibitorDetails as default };
