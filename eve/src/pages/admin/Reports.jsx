import { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Modal';
import { FileText, Download, Eye, Calendar, Building, Award } from 'lucide-react';
import './Reports.css';

const reportsList = [
  { id: 'rep_1', title: 'Event Performance Report', desc: 'Summary of attendee registrations, sessions metrics, and overall performance index.', icon: FileText },
  { id: 'rep_2', title: 'Exhibitor Allocation Report', desc: 'Detailed breakdown of exhibitor status, payments, and assigned booths.', icon: Building },
  { id: 'rep_3', title: 'Attendee Engagement Index', desc: 'Analytics on session check-ins, app interactions, and feedback scores.', icon: Award },
];

export function Reports() {
  const { events } = useAdmin();
  const [selectedEventId, setSelectedEventId] = useState('1');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [activeReport, setActiveReport] = useState(null);
  const [exportMessage, setExportMessage] = useState('');

  const currentEvent = events.find((e) => e.id === selectedEventId);

  const handlePreview = (report) => {
    setActiveReport(report);
    setIsPreviewOpen(true);
  };

  const handleExport = (reportName, format) => {
    setExportMessage(`Exporting ${reportName} in ${format} format...`);
    setTimeout(() => {
      setExportMessage(`Export success! The file for "${reportName}" has been simulated and downloaded.`);
    }, 1500);
  };

  return (
    <div className="admin-reports-page">
      <div>
        <h1 className="admin-page-title">Reports Generator</h1>
        <p className="admin-page-subtitle">Configure, preview, and export analytical PDF or CSV reports.</p>
      </div>

      {exportMessage && (
        <div className="export-alert-box">
          <Info size={16} />
          <span>{exportMessage}</span>
          <button className="close-alert-btn" onClick={() => setExportMessage('')}>&times;</button>
        </div>
      )}

      <div className="reports-config-card">
        <h2>Report Configuration</h2>
        <div className="config-inputs-row">
          <div className="config-group">
            <label className="form-label">Scope Event</label>
            <select 
              value={selectedEventId} 
              onChange={(e) => setSelectedEventId(e.target.value)}
              className="event-select"
            >
              {events.map((e) => (
                <option key={e.id} value={e.id}>{e.title}</option>
              ))}
            </select>
          </div>
          <div className="config-group">
            <label className="form-label">Date Range</label>
            <div className="date-inputs">
              <input type="date" className="form-input" defaultValue="2026-01-01" />
              <span>to</span>
              <input type="date" className="form-input" defaultValue="2026-12-31" />
            </div>
          </div>
        </div>
      </div>

      <div className="reports-grid">
        {reportsList.map((rep) => {
          const Icon = rep.icon;
          return (
            <div key={rep.id} className="report-item-card">
              <div className="report-card-top">
                <div className="report-icon-wrap">
                  <Icon size={20} />
                </div>
                <h3>{rep.title}</h3>
              </div>
              <p className="report-desc">{rep.desc}</p>
              <div className="report-actions-row">
                <Button variant="ghost" size="sm" onClick={() => handlePreview(rep)}>
                  <Eye size={14} /> Preview
                </Button>
                <div className="download-group">
                  <button className="icon-action-btn" title="Export PDF" onClick={() => handleExport(rep.title, 'PDF')}>
                    <Download size={14} /> <span className="format-text">PDF</span>
                  </button>
                  <button className="icon-action-btn" title="Export CSV" onClick={() => handleExport(rep.title, 'CSV')}>
                    <Download size={14} /> <span className="format-text">CSV</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {activeReport && (
        <Modal
          isOpen={isPreviewOpen}
          onClose={() => setIsPreviewOpen(false)}
          title={`Report Preview — ${activeReport.title}`}
          footer={
            <div className="modal-footer-row">
              <Button variant="ghost" onClick={() => setIsPreviewOpen(false)}>Close</Button>
              <Button onClick={() => handleExport(activeReport.title, 'PDF')}>
                <Download size={14} /> Download PDF
              </Button>
            </div>
          }
        >
          <div className="report-preview-content">
            <div className="preview-header">
              <h3>{currentEvent?.title || 'Event Scope'}</h3>
              <p>Location: {currentEvent?.location || 'Venue'}, {currentEvent?.city || 'City'}</p>
              <p>Generated On: {new Date().toLocaleDateString()}</p>
            </div>
            
            <div className="preview-data-blocks">
              <div className="preview-data-row">
                <span>Registrations:</span>
                <strong>{currentEvent?.attendees?.toLocaleString() || '1,200'}</strong>
              </div>
              <div className="preview-data-row">
                <span>Capacity limit:</span>
                <strong>{currentEvent?.capacity || 'N/A'}</strong>
              </div>
              <div className="preview-data-row">
                <span>Status:</span>
                <strong>{currentEvent?.status || 'Upcoming'}</strong>
              </div>
            </div>

            <p className="preview-notice-text">
              * Note: This is simulated preview data. Integration with a backend will pull live metrics from the databases.
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
}

// Inline helper component to avoid import issues
function Info(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.size || "24"}
      height={props.size || "24"}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

export { Reports as default };
