// src/pages/settings/NotificationTab.jsx

import React, { useState } from "react";
import "../Settings/notifications.css";

const NotificationTab = () => {
  const [emailNotifications, setEmailNotifications] = useState([
    {
      id: 1,
      title: "New Vendor Registrations",
      desc: "Get notified when a new vendor signs up and needs approval.",
      active: true,
    },
    {
      id: 2,
      title: "High-Value Enquiries",
      desc: "Receive alerts for customer enquiries above standard budget thresholds.",
      active: true,
    },
    {
      id: 3,
      title: "Daily Summary Report",
      desc: "Receive a daily digest of platform activity, new users, and metrics.",
      active: false,
    },
  ]);

  const [appNotifications, setAppNotifications] = useState([
    {
      id: 4,
      title: "Vendor KYC Updates",
      desc: "Alerts when vendors upload new verification documents.",
      active: true,
    },
    {
      id: 5,
      title: "Flagged Reviews",
      desc: "Notifications when users report inappropriate reviews.",
      active: true,
    },
    {
      id: 6,
      title: "System Alerts",
      desc: "Critical alerts regarding server status, API limits, and security.",
      active: true,
    },
  ]);

  const [formData, setFormData] = useState({
    primaryEmail: "admin@tailormap.com",
    secondaryEmail: "",
  });

  const handleToggle = (type, id) => {
    if (type === "email") {
      setEmailNotifications((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, active: !item.active }
            : item
        )
      );
    } else {
      setAppNotifications((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, active: !item.active }
            : item
        )
      );
    }
  };

  const handleSave = () => {
    console.log({
      emailNotifications,
      appNotifications,
      formData,
    });
  };

  return (
    <div className="notification-tab-main">

      {/* EMAIL NOTIFICATIONS */}
      <div className="notification-white-box">
        <div className="notification-box-header">
          <div>
            <h3>Email Notifications</h3>
            <p>
              Manage what system events trigger email alerts to administrators.
            </p>
          </div>
        </div>

        <div className="notification-list-wrapper">
          {emailNotifications.map((item) => (
            <div className="notification-list-item" key={item.id}>
              <div className="notification-content">
                <h5>{item.title}</h5>
                <p>{item.desc}</p>
              </div>

              <div
                className={`notification-toggle-switch ${
                  item.active ? "notification-toggle-active" : ""
                }`}
                onClick={() => handleToggle("email", item.id)}
              >
                <div className="notification-toggle-circle"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* IN APP NOTIFICATIONS */}
      <div className="notification-white-box">
        <div className="notification-box-header">
          <div>
            <h3>In-App Notifications</h3>
            <p>
              Control which alerts appear in the admin dashboard notification
              bell.
            </p>
          </div>
        </div>

        <div className="notification-list-wrapper">
          {appNotifications.map((item) => (
            <div className="notification-list-item" key={item.id}>
              <div className="notification-content">
                <h5>{item.title}</h5>
                <p>{item.desc}</p>
              </div>

              <div
                className={`notification-toggle-switch ${
                  item.active ? "notification-toggle-active" : ""
                }`}
                onClick={() => handleToggle("app", item.id)}
              >
                <div className="notification-toggle-circle"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* NOTIFICATION CHANNELS */}
      <div className="notification-white-box">
        <div className="notification-box-header">
          <div>
            <h3>Notification Channels</h3>
            <p>Configure where administrative alerts are sent.</p>
          </div>
        </div>

        <div className="notification-form-wrapper">
          <div className="notification-input-group">
            <label>Primary Admin Email</label>
            <input
              type="email"
              value={formData.primaryEmail}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  primaryEmail: e.target.value,
                })
              }
            />
          </div>

          <div className="notification-input-group">
            <label>Secondary Admin Email (Optional)</label>
            <input
              type="email"
              placeholder="e.g. support@tailormap.com"
              value={formData.secondaryEmail}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  secondaryEmail: e.target.value,
                })
              }
            />
          </div>
        </div>

        <div className="notification-footer">
          <button
            className="notification-save-btn"
            onClick={handleSave}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationTab;