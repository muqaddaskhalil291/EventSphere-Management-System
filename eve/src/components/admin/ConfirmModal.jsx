import { Modal } from '../Modal';
import { Button } from '../Button';
import { AlertTriangle } from 'lucide-react';
import './ConfirmModal.css';

export function ConfirmModal({ isOpen, onClose, onConfirm, title, message, confirmText = 'Confirm', type = 'danger' }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      footer={
        <div className="confirm-modal-footer">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            variant={type === 'danger' ? 'primary' : 'outline'} 
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmText}
          </Button>
        </div>
      }
    >
      <div className="confirm-modal-body">
        <div className={`confirm-modal-icon-wrap icon-${type}`}>
          <AlertTriangle size={24} />
        </div>
        <p className="confirm-modal-message">{message}</p>
      </div>
    </Modal>
  );
}
