import { useState, useEffect, useCallback } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { boothService } from '../../services/boothService';
import { Button } from '../../components/Button';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { Modal } from '../../components/Modal';
import { AlertCircle } from 'lucide-react';
import './BoothManagement.css';

export function BoothManagement() {
  const { events, applications } = useAdmin();
  const [selectedEventId, setSelectedEventId] = useState('');
  const [booths, setBooths] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [selectedBooth, setSelectedBooth] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedExhibitorId, setSelectedExhibitorId] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  // Auto select first event when loaded
  useEffect(() => {
    if (events.length > 0 && !selectedEventId) {
      setSelectedEventId(String(events[0].id || events[0]._id));
    }
  }, [events, selectedEventId]);

  const loadBooths = useCallback(async (eventId) => {
    if (!eventId) return;
    setLoading(true);
    setError(null);
    try {
      const list = await boothService.getBoothsByEvent(eventId);
      setBooths(list);
    } catch (err) {
      console.error('Failed to load booths:', err);
      setError(err.message || 'Failed to load booths for selected event.');
      setBooths([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedEventId) {
      loadBooths(selectedEventId);
    }
  }, [selectedEventId, loadBooths]);

  const currentEvent = events.find((e) => String(e.id || e._id) === String(selectedEventId));

  // Calculate Stats using display status ('Available', 'Reserved', 'Occupied')
  const total = booths.length;
  const available = booths.filter((b) => b.status === 'Available').length;
  const reserved = booths.filter((b) => b.status === 'Reserved').length;
  const occupied = booths.filter((b) => b.status === 'Occupied').length;

  // Unassigned approved exhibitors
  const unassignedExhibitors = applications.filter(
    (app) => String(app.appliedEventId) === String(selectedEventId) && app.status === 'Approved' && !app.assignedBooth
  );

  const handleBoothClick = (booth) => {
    setSelectedBooth(booth);
    setSelectedExhibitorId('');
    setIsDetailOpen(true);
  };

  const handleAssign = async () => {
    if (selectedBooth && selectedExhibitorId) {
      setIsUpdating(true);
      setError(null);
      try {
        await boothService.updateBooth(selectedBooth.id || selectedBooth._id, {
          exhibitor: selectedExhibitorId,
          status: 'occupied',
        });
        setIsDetailOpen(false);
        await loadBooths(selectedEventId);
      } catch (err) {
        console.error('Failed to assign booth:', err);
        setError(err.message || 'Failed to assign booth.');
      } finally {
        setIsUpdating(false);
      }
    }
  };

  const handleRelease = async () => {
    if (selectedBooth) {
      setIsUpdating(true);
      setError(null);
      try {
        await boothService.updateBooth(selectedBooth.id || selectedBooth._id, {
          status: 'available',
        });
        setIsDetailOpen(false);
        await loadBooths(selectedEventId);
      } catch (err) {
        console.error('Failed to release booth:', err);
        setError(err.message || 'Failed to release booth.');
      } finally {
        setIsUpdating(false);
      }
    }
  };

  return (
    <div className="admin-booths-page">
      <div className="booths-header">
        <div>
          <h1 className="admin-page-title">Booth & Floor Plan Management</h1>
          <p className="admin-page-subtitle">Allocate and organize exhibition booth spaces visually.</p>
        </div>
        <div className="event-selector-wrap">
          <label>Select Event:</label>
          <select 
            value={selectedEventId} 
            onChange={(e) => setSelectedEventId(e.target.value)}
            className="event-select"
          >
            {events.map((e) => (
              <option key={e.id || e._id} value={e.id || e._id}>{e.title}</option>
            ))}
          </select>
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

      <div className="booths-stats-grid">
        <div className="booth-stat-card card-total">
          <div className="stat-label">Total Booths</div>
          <div className="stat-value">{total}</div>
        </div>
        <div className="booth-stat-card card-available">
          <div className="stat-label">Available</div>
          <div className="stat-value">{available}</div>
        </div>
        <div className="booth-stat-card card-reserved">
          <div className="stat-label">Reserved</div>
          <div className="stat-value">{reserved}</div>
        </div>
        <div className="booth-stat-card card-occupied">
          <div className="stat-label">Occupied</div>
          <div className="stat-value">{occupied}</div>
        </div>
      </div>

      <div className="floor-plan-card">
        <div className="floor-plan-header">
          <h2>Visual Floor Plan — {currentEvent?.venue || currentEvent?.location || 'Venue'}</h2>
          <div className="floor-plan-legend">
            <span className="legend-item"><span className="legend-dot color-avail" /> Available</span>
            <span className="legend-item"><span className="legend-dot color-res" /> Reserved</span>
            <span className="legend-item"><span className="legend-dot color-occ" /> Occupied</span>
          </div>
        </div>

        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#94A3B8' }}>
            Loading booths from database...
          </div>
        ) : (
          <div className="floor-plan-grid">
            {booths.map((booth) => (
              <div 
                key={booth.id} 
                className={`booth-block status-${booth.status.toLowerCase()}`}
                onClick={() => handleBoothClick(booth)}
              >
                <div className="booth-number">{booth.number}</div>
                <div className="booth-type">{booth.size}</div>
                {booth.companyName && (
                  <div className="booth-exhibitor-label" title={booth.companyName}>
                    {booth.companyName.substring(0, 10)}...
                  </div>
                )}
              </div>
            ))}
            {booths.length === 0 && (
              <div className="floor-plan-empty" style={{ width: '100%', padding: '30px' }}>
                No booths configured for this event in database.
              </div>
            )}
          </div>
        )}
      </div>

      {selectedBooth && (
        <Modal
          isOpen={isDetailOpen}
          onClose={() => !isUpdating && setIsDetailOpen(false)}
          title={`Booth Details — ${selectedBooth.number}`}
          footer={
            <div className="modal-footer-row">
              {(selectedBooth.status === 'Occupied' || selectedBooth.status === 'Reserved') && (
                <Button variant="outline" onClick={handleRelease} disabled={isUpdating}>
                  {isUpdating ? 'Releasing...' : 'Release Booth'}
                </Button>
              )}
              <Button variant="ghost" onClick={() => setIsDetailOpen(false)} disabled={isUpdating}>
                Close
              </Button>
            </div>
          }
        >
          <div className="booth-detail-content">
            <div className="detail-row">
              <span className="detail-label">Status:</span>
              <StatusBadge status={selectedBooth.status} />
            </div>
            <div className="detail-row">
              <span className="detail-label">Size:</span>
              <span className="detail-value">{selectedBooth.size}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Zone:</span>
              <span className="detail-value">{selectedBooth.zone}</span>
            </div>

            {selectedBooth.status === 'Occupied' || selectedBooth.companyName ? (
              <div className="detail-section">
                <h3>Assigned Exhibitor</h3>
                <div className="assigned-exhibitor-card">
                  <div className="avatar-small">{selectedBooth.companyName?.charAt(0) || 'E'}</div>
                  <div>
                    <div className="ex-name">{selectedBooth.companyName || 'Exhibitor'}</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="detail-section">
                <h3>Assign Exhibitor</h3>
                {unassignedExhibitors.length > 0 ? (
                  <div className="assign-controls">
                    <select 
                      value={selectedExhibitorId} 
                      onChange={(e) => setSelectedExhibitorId(e.target.value)}
                      className="exhibitor-select"
                    >
                      <option value="">Select approved exhibitor...</option>
                      {unassignedExhibitors.map((ex) => (
                        <option key={ex.id} value={ex.id}>{ex.companyName}</option>
                      ))}
                    </select>
                    <Button 
                      size="sm" 
                      onClick={handleAssign}
                      disabled={!selectedExhibitorId || isUpdating}
                    >
                      {isUpdating ? 'Assigning...' : 'Confirm Assignment'}
                    </Button>
                  </div>
                ) : (
                  <p className="no-info">No approved exhibitors are currently waiting for a booth assignment.</p>
                )}
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}
export { BoothManagement as default };
