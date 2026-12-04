import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Eye, Edit2, Trash2, AlertCircle } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import { Button } from '../../components/Button';
import './Events.css';

export function Events() {
  const { events, deleteEvent, loading, error } = useAdmin();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [actionError, setActionError] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const filteredEvents = events.filter((e) => {
    const matchesSearch =
      e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (e.city && e.city.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'All' || e.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleDeleteClick = (id) => {
    setSelectedEventId(id);
    setActionError(null);
    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (selectedEventId) {
      setIsDeleting(true);
      setActionError(null);
      try {
        await deleteEvent(selectedEventId);
        setIsDeleteOpen(false);
      } catch (err) {
        console.error('Failed to delete event:', err);
        setActionError(err.message || 'Failed to delete event.');
      } finally {
        setIsDeleting(false);
      }
    }
  };

  return (
    <div className="admin-events-page">
      <div className="events-header">
        <div>
          <h1 className="admin-page-title">Event Management</h1>
          <p className="admin-page-subtitle">Create, edit, and manage all public expo events.</p>
        </div>
        <Link to="/admin/events/create">
          <Button><Plus size={18} /> Add Event</Button>
        </Link>
      </div>

      {(error || actionError) && (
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
          <span>{actionError || error}</span>
        </div>
      )}

      <div className="events-filters-bar">
        <div className="search-input-wrapper">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search events by title or city..."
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
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Published">Published</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Draft">Draft</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="events-table-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Event Title</th>
                <th>Date</th>
                <th>Location</th>
                <th>Category</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="table-empty">Loading events from database...</td>
                </tr>
              ) : filteredEvents.map((event) => (
                <tr key={event.id}>
                  <td className="event-title-cell">
                    <span className="event-title-text">{event.title}</span>
                  </td>
                  <td>{new Date(event.date).toLocaleDateString()}</td>
                  <td>{event.city || 'Global'}, {event.country || 'USA'}</td>
                  <td>{event.category}</td>
                  <td><StatusBadge status={event.status} /></td>
                  <td className="actions-cell">
                    <div className="action-buttons-group">
                      <Link to={`/admin/events/${event.id}`}>
                        <button className="icon-action-btn" title="View"><Eye size={14} /></button>
                      </Link>
                      <Link to={`/admin/events/${event.id}/edit`}>
                        <button className="icon-action-btn" title="Edit"><Edit2 size={14} /></button>
                      </Link>
                      <button 
                        className="icon-action-btn danger" 
                        title="Delete"
                        onClick={() => handleDeleteClick(event.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!loading && filteredEvents.length === 0 && (
                <tr>
                  <td colSpan="6" className="table-empty">No events found matching your search.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => !isDeleting && setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Event"
        message="Are you sure you want to delete this event? This action cannot be undone."
        confirmText={isDeleting ? 'Deleting...' : 'Delete'}
        type="danger"
      />
    </div>
  );
}
export { Events as default };
