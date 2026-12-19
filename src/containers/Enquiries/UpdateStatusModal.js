// src/components/UpdateStatusModal.jsx
import React, { useState } from "react";
import "../Enquiries/updatestatusmodal.css";
import { X } from "lucide-react";

const statusOptions = [
  {
    title: "Pending",
    desc: "Waiting for vendor response",
    color: "#ff9800",
  },
  {
    title: "Responded",
    desc: "Vendor has replied to customer",
    color: "#1976d2",
  },
  {
    title: "Closed",
    desc: "Enquiry successfully fulfilled",
    color: "#1da750",
  },
  {
    title: "Cancelled",
    desc: "Enquiry cancelled or declined",
    color: "#e53935",
  },
];

const UpdateStatusModal = ({ onClose, currentStatus, onUpdate }) => {
  const [selectedStatus, setSelectedStatus] = useState(currentStatus || "Pending");
  const [adminNote, setAdminNote] = useState("");
  const [notifyUsers, setNotifyUsers] = useState(true);

  const handleUpdate = () => {
    if (onUpdate) {
      onUpdate({
        status: selectedStatus,
        note: adminNote,
        notify: notifyUsers,
      });
    }
    onClose();
  };

  return (
    <div className="update-status-overlay-dash" onClick={onClose}>
      <div className="update-status-modal-dash" onClick={(e) => e.stopPropagation()}>
        {/* HEADER */}
        <div className="update-status-header-dash">
          <h2>Update Status</h2>
          <button className="close-update-modal-dash" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* BODY */}
        <div className="update-status-body-dash">
          <h4 className="status-label-dash">Enquiry Status</h4>

          <div className="status-options-wrapper-dash">
            {statusOptions.map((item, index) => (
              <div
                key={index}
                className={`status-option-card-dash ${
                  selectedStatus === item.title ? "active-status-option-dash" : ""
                }`}
                onClick={() => setSelectedStatus(item.title)}
              >
                <div className="status-radio-content-dash">
                  <div className="status-radio-dash">
                    {selectedStatus === item.title && (
                      <div className="status-radio-inner-dash" style={{ background: item.color }}></div>
                    )}
                  </div>
                  <div>
                    <h3 style={{ color: item.color }}>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>

                {selectedStatus === item.title && (
                  <span className="current-badge-dash">Current</span>
                )}
              </div>
            ))}
          </div>

          {/* NOTE */}
          <div className="admin-note-wrapper-dash">
            <h4>Admin Note (Optional)</h4>
            <textarea
              placeholder="Add a note about this status change..."
              value={adminNote}
              onChange={(e) => setAdminNote(e.target.value)}
            ></textarea>
          </div>

          {/* CHECKBOX */}
          <label className="notify-checkbox-row-dash">
            <input 
              type="checkbox" 
              checked={notifyUsers}
              onChange={(e) => setNotifyUsers(e.target.checked)}
            />
            <span>Notify customer and vendor about status change</span>
          </label>
        </div>

        {/* FOOTER */}
        <div className="update-status-footer-dash">
          <button className="cancel-status-btn-dash" onClick={onClose}>
            Cancel
          </button>
          <button className="update-status-btn-dash" onClick={handleUpdate}>
            Update Status
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateStatusModal;