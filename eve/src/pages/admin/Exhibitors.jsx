import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye, Check, X, MapPin } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import './Exhibitors.css';

export function Exhibitors() {
  const { applications, updateApplicationStatus, events } = useAdmin();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedAppId, setSelectedAppId] = useState(null);
  const [modalAction, setModalAction] = useState(''); // 'approve' or 'reject'
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredApps = applications.filter((app) => {
    const matchesSearch = app.companyName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          app.contactPerson.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleActionClick = (id, action) => {
    setSelectedAppId(id);
    setModalAction(action);
    setIsModalOpen(true);
  };

  const handleConfirmAction = () => {
    if (selectedAppId && modalAction) {
      const status = modalAction === 'approve' ? 'Approved' : 'Rejected';
      updateApplicationStatus(selectedAppId, status);
    }
  };

  return (
    <div className="admin-exhibitors-page">
      <div>
        <h1 className="admin-page-title">Exhibitor Management</h1>
        <p className="admin-page-subtitle">Review, approve, and reject exhibitor booth applications.</p>
      </div>

      <div className="exhibitors-filters-bar">
        <div className="search-input-wrapper">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search by company or contact name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-dropdown-wrapper">
          <label>Status:</label>
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Applications</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      <div className="exhibitors-table-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Company Name</th>
                <th>Contact Person</th>
                <th>Category</th>
                <th>Applied Event</th>
                <th>App Date</th>
                <th>Booth</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredApps.map((app) => {
                const event = events.find((e) => e.id === app.appliedEventId);
                return (
                  <tr key={app.id}>
                    <td className="company-cell">
                      <div className="company-logo-placeholder">{app.companyName.charAt(0)}</div>
                      <div>
                        <div className="company-name">{app.companyName}</div>
                        <div className="company-email">{app.email}</div>
                      </div>
                    </td>
                    <td>{app.contactPerson}</td>
                    <td>{app.category}</td>
                    <td className="event-cell" title={event?.title || 'Unknown Event'}>
                      {event?.title || 'Unknown Event'}
                    </td>
                    <td>{new Date(app.applicationDate).toLocaleDateString()}</td>
                    <td>
                      {app.assignedBooth ? (
                        <span className="booth-badge"><MapPin size={10} /> {app.assignedBooth}</span>
                      ) : (
                        <span className="booth-empty">—</span>
                      )}
                    </td>
                    <td><StatusBadge status={app.status} /></td>
                    <td className="actions-cell">
                      <div className="action-buttons-group">
                        <Link to={`/admin/exhibitors/${app.id}`}>
                          <button className="icon-action-btn" title="View details"><Eye size={14} /></button>
                        </Link>
                        {app.status === 'Pending' && (
                          <>
                            <button 
                              className="icon-action-btn btn-success" 
                              title="Approve"
                              onClick={() => handleActionClick(app.id, 'approve')}
                            >
                              <Check size={14} />
                            </button>
                            <button 
                              className="icon-action-btn btn-danger" 
                              title="Reject"
                              onClick={() => handleActionClick(app.id, 'reject')}
                            >
                              <X size={14} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredApps.length === 0 && (
                <tr>
                  <td colSpan="8" className="table-empty">No exhibitor applications found matching your criteria.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmAction}
        title={modalAction === 'approve' ? 'Approve Application' : 'Reject Application'}
        message={`Are you sure you want to ${modalAction} this exhibitor application?`}
        confirmText={modalAction === 'approve' ? 'Approve' : 'Reject'}
        type={modalAction === 'approve' ? 'warning' : 'danger'}
      />
    </div>
  );
}
export { Exhibitors as default };
