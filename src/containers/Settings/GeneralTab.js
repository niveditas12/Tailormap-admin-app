import React, { useState } from "react";
import { Mail, Phone, MapPin, DollarSign, Clock } from "lucide-react";
import "../Settings/settings.css";

const GeneralTab = () => {
  const [formData, setFormData] = useState({
    platformName: "TailorMap",
    supportEmail: "support@tailormap.com",
    contactPhone: "+91 98765 43210",
    supportAddress: "123 Textile Hub, Mumbai, India",
    currency: "INR - Indian Rupee (₹)",
    timezone: "Asia/Kolkata (IST)",
  });

  const [toggles, setToggles] = useState({
    maintenanceMode: false,
    userRegistration: true,
    autoApproveVendors: false,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleToggle = (key) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    console.log("Saved settings:", { ...formData, ...toggles });
  };

  const handleDiscard = () => {
    if (window.confirm("Discard all changes?")) {
      // Reset to original values
    }
  };

  const ToggleItem = ({ title, desc, active, onToggle }) => (
    <div className="settings-toggle-item">
      <div>
        <h4>{title}</h4>
        <p>{desc}</p>
      </div>
      <div className={`settings-toggle-switch ${active ? "toggle-active" : ""}`} onClick={onToggle}>
        <div className="settings-toggle-circle"></div>
      </div>
    </div>
  );

  return (
    <>
      {/* PLATFORM INFO */}
      <div className="white-box-dash">
        <div className="settings-card-header">
          <div>
            <h3>Platform Information</h3>
            <p>Update your app's basic profile details and contact information.</p>
          </div>
        </div>

        <div className="settings-form-grid">
          <div className="form-group-dash">
            <label>Platform Name</label>
            <input type="text" name="platformName" value={formData.platformName} onChange={handleInputChange} />
          </div>

          <div className="form-group-dash">
            <label>Support Email</label>
            <div className="input-with-icon">
              <Mail size={16} />
              <input type="email" name="supportEmail" value={formData.supportEmail} onChange={handleInputChange} />
            </div>
          </div>

          <div className="form-group-dash">
            <label>Contact Phone</label>
            <div className="input-with-icon">
              <Phone size={16} />
              <input type="text" name="contactPhone" value={formData.contactPhone} onChange={handleInputChange} />
            </div>
          </div>

          <div className="form-group-dash">
            <label>Support Address</label>
            <div className="input-with-icon">
              <MapPin size={16} />
              <input type="text" name="supportAddress" value={formData.supportAddress} onChange={handleInputChange} />
            </div>
          </div>
        </div>
      </div>

      {/* LOCALIZATION */}
      <div className="white-box-dash">
        <div className="settings-card-header">
          <div>
            <h3>Localization</h3>
            <p>Set default currency, timezone, and language for the platform.</p>
          </div>
        </div>

        <div className="settings-form-grid">
          <div className="form-group-dash">
            <label>Default Currency</label>
            <div className="input-with-icon">
              <DollarSign size={16} />
              <input type="text" name="currency" value={formData.currency} onChange={handleInputChange} />
            </div>
          </div>

          <div className="form-group-dash">
            <label>Timezone</label>
            <div className="input-with-icon">
              <Clock size={16} />
              <input type="text" name="timezone" value={formData.timezone} onChange={handleInputChange} />
            </div>
          </div>
        </div>
      </div>

      {/* PLATFORM STATUS */}
      <div className="white-box-dash">
        <div className="settings-card-header">
          <div>
            <h3>Platform Status</h3>
            <p>Manage system availability and critical operations.</p>
          </div>
        </div>

        <div className="settings-toggle-wrapper">
          <ToggleItem
            title="Maintenance Mode"
            desc="Temporarily disable access for all non-admin users."
            active={toggles.maintenanceMode}
            onToggle={() => handleToggle("maintenanceMode")}
          />
          <ToggleItem
            title="User Registration"
            desc="Allow new customers to create accounts."
            active={toggles.userRegistration}
            onToggle={() => handleToggle("userRegistration")}
          />
          <ToggleItem
            title="Auto-Approve Vendors"
            desc="Automatically approve vendor sign-ups."
            active={toggles.autoApproveVendors}
            onToggle={() => handleToggle("autoApproveVendors")}
          />
        </div>
      </div>

      {/* ACTIONS */}
      <div className="settings-action-row">
        <button className="discard-btn-settings" onClick={handleDiscard}>Discard Changes</button>
        <button className="save-btn-settings" onClick={handleSave}>Save Settings</button>
      </div>
    </>
  );
};

export default GeneralTab;