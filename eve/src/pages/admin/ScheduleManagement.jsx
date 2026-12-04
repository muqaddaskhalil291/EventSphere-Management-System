import { useState, useEffect, useCallback } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { sessionService } from '../../services/sessionService';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Modal';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import { Plus, Edit2, Trash2, Clock, MapPin, User, AlertCircle } from 'lucide-react';
import './ScheduleManagement.css';

export function ScheduleManagement() {
  const { events } = useAdmin();
  const [selectedEventId, setSelectedEventId] = useState('');
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editingSession, setEditingSession] = useState(null);
  const [deletingSession, setDeletingSession] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  // Auto select first event when loaded
  useEffect(() => {
    if (events.length > 0 && !selectedEventId) {
      setSelectedEventId(String(events[0].id || events[0]._id));
    }
  }, [events, selectedEventId]);

  const loadSessions = useCallback(async (eventId) => {
    if (!eventId) return;
    setLoading(true);
    setError(null);
    try {
      const list = await sessionService.getSessionsByEvent(eventId);
      setSessions(list);
    } catch (err) {
      console.error('Failed to load sessions:', err);
      setError(err.message || 'Failed to load sessions for selected event.');
      setSessions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedEventId) {
      loadSessions(selectedEventId);
    }
  }, [selectedEventId, loadSessions]);

  const currentEvent = events.find((e) => String(e.id || e._id) === String(selectedEventId));

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    startTime: '10:00 AM',
    endTime: '11:00 AM',
    speaker: '',
    location: '',
    type: 'Keynote',
  });
  const [formErrors, setFormErrors] = useState({});

  const handleOpenCreate = () => {
    setEditingSession(null);
    setFormData({
      title: '',
      startTime: '10:00 AM',
      endTime: '11:00 AM',
      speaker: '',
      location: '',
      type: 'Keynote',
    });
    setFormErrors({});
    setIsFormOpen(true);
  };

  const handleOpenEdit = (session) => {
    setEditingSession(session);
    setFormData({
      title: session.title || '',
      startTime: session.startTime || '10:00 AM',
      endTime: session.endTime || '11:00 AM',
      speaker: session.speaker || '',
      location: session.location || '',
      type: session.type || 'Keynote',
    });
    setFormErrors({});
    setIsFormOpen(true);
  };

  const handleDeleteClick = (session) => {
    setDeletingSession(session);
    setIsDeleteOpen(true);
  };

  const validate = () => {
    const errs = {};
    if (!formData.title) errs.title = 'Session Title is required';
    if (!formData.startTime) errs.startTime = 'Start time is required';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setIsSaving(true);
    setError(null);

    const payload = {
      title: formData.title,
      startTime: formData.startTime,
      endTime: formData.endTime || '11:00 AM',
      speaker: formData.speaker,
      location: formData.location,
      type: formData.type || 'Other',
      date: currentEvent?.startDate || new Date().toISOString(),
    };

    try {
      if (editingSession) {
        await sessionService.updateSession(editingSession.id || editingSession._id, payload);
      } else {
        await sessionService.createSession(selectedEventId, payload);
      }
      setIsFormOpen(false);
      await loadSessions(selectedEventId);
    } catch (err) {
      console.error('Failed to save session:', err);
      setError(err.message || 'Failed to save session.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingSession) return;
    setIsSaving(true);
    try {
      await sessionService.deleteSession(deletingSession.id || deletingSession._id);
      setIsDeleteOpen(false);
      await loadSessions(selectedEventId);
    } catch (err) {
      console.error('Failed to delete session:', err);
      setError(err.message || 'Failed to delete session.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="admin-schedule-page">
      <div className="schedule-header">
        <div>
          <h1 className="admin-page-title">Schedule & Sessions</h1>
          <p className="admin-page-subtitle">Configure timelines and sessions for each event day.</p>
        </div>
        <div className="schedule-header-actions">
          <div className="event-selector-wrap">
            <select
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              className="event-select"
            >
              {events.map((e) => (
                <option key={e.id || e._id} value={e.id || e._id}>
                  {e.title}
                </option>
              ))}
            </select>
          </div>
          <Button onClick={handleOpenCreate} disabled={!selectedEventId}>
            <Plus size={16} /> Add Session
          </Button>
        </div>
      </div>

      {error && (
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
          <span>{error}</span>
        </div>
      )}

      <div className="schedule-container">
        <div className="sessions-list-card">
          {loading ? (
            <div style={{ padding: '30px', textAlign: 'center', color: '#94A3B8' }}>
              Loading sessions from database...
            </div>
          ) : sessions.length > 0 ? (
            <div className="sessions-list">
              {sessions.map((session) => (
                <div key={session.id} className="session-item-row">
                  <div className="session-time-col">
                    <Clock size={14} />
                    <span>{session.time}</span>
                  </div>
                  <div className="session-details-col">
                    <h3>{session.title}</h3>
                    <div className="session-meta">
                      {session.speaker && (
                        <span className="meta-item">
                          <User size={12} /> {session.speaker}
                        </span>
                      )}
                      {session.location && (
                        <span className="meta-item">
                          <MapPin size={12} /> {session.location}
                        </span>
                      )}
                      {session.type && (
                        <span className="meta-item" style={{ color: '#6366F1' }}>
                          [{session.type}]
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="session-actions-col">
                    <button className="icon-action-btn" onClick={() => handleOpenEdit(session)}>
                      <Edit2 size={12} />
                    </button>
                    <button className="icon-action-btn danger" onClick={() => handleDeleteClick(session)}>
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="sessions-empty" style={{ padding: '40px', textAlign: 'center' }}>
              No sessions scheduled for this event yet. Click "Add Session" to create one in MongoDB.
            </div>
          )}
        </div>
      </div>

      {/* Create / Edit Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => !isSaving && setIsFormOpen(false)}
        title={editingSession ? 'Edit Session' : 'Create Session'}
        footer={
          <div className="modal-actions">
            <Button variant="ghost" onClick={() => setIsFormOpen(false)} disabled={isSaving}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save Session'}
            </Button>
          </div>
        }
      >
        <div className="session-form">
          <div className="form-group">
            <label className="form-label">Session Title *</label>
            <input
              type="text"
              className={`form-input ${formErrors.title ? 'error' : ''}`}
              placeholder="e.g. Panel Discussion: Future of AI"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            {formErrors.title && <span className="field-error">{formErrors.title}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Start Time *</label>
            <input
              type="text"
              className={`form-input ${formErrors.startTime ? 'error' : ''}`}
              placeholder="e.g. 10:00 AM"
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
            />
            {formErrors.startTime && <span className="field-error">{formErrors.startTime}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">End Time</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. 11:30 AM"
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Speaker Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Dr. Jane Doe"
              value={formData.speaker}
              onChange={(e) => setFormData({ ...formData, speaker: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Hall / Location</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Hall A"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Session Type</label>
            <select
              className="form-input"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            >
              <option value="Keynote">Keynote</option>
              <option value="Workshop">Workshop</option>
              <option value="Panel">Panel</option>
              <option value="Networking">Networking</option>
              <option value="Competition">Competition</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
      </Modal>

      <ConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => !isSaving && setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Session"
        message="Are you sure you want to delete this session? This action cannot be undone."
        confirmText={isSaving ? 'Deleting...' : 'Delete'}
        type="danger"
      />
    </div>
  );
}
export { ScheduleManagement as default };
