// src/pages/EditCustomerProfile.jsx
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../Customers/editcustomerprofile.css";
import {
  ArrowLeft,
  Upload,
  Trash2,
} from "lucide-react";

const EditCustomerProfile = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { customer } = location.state || {};

  const [formData, setFormData] = useState({
    name: customer?.name || "Sneha Patel",
    email: customer?.email || "sneha.patel@example.com",
    phone: customer?.phone || "+91 98765 43210",
    location: customer?.location || "Mumbai, MH",
    status: customer?.status || "Active",
    date: customer?.date || "Oct 24, 2023",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // Save logic here
    console.log("Saved data:", formData);
    navigate("/customer-details", { state: { customer: { ...customer, ...formData } } });
  };

  return (
    <div className="edit-customer-page-dash">
      {/* BACK */}
      <div className="edit-back-row-dash" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} />
        <span>Back to Details</span>
      </div>

      {/* TITLE */}
      <h2 className="edit-customer-heading-dash">
        Edit Customer Profile
      </h2>

      {/* CARD */}
      <div className="edit-customer-card-dash">
        {/* PROFILE */}
        <div className="edit-profile-top-dash">
          <img
            src={`https://i.pravatar.cc/150?img=${customer?.id + 5 || 30}`}
            alt=""
            className="edit-profile-img-dash"
          />

          <div>
            <div className="profile-btn-row-dash">
              <button className="change-photo-btn-dash">
                <Upload size={15} />
                Change Photo
              </button>

              <button className="remove-photo-btn-dash">
                <Trash2 size={15} />
                Remove
              </button>
            </div>

            <p className="photo-note-dash">
              JPG, GIF or PNG. Max size of 2MB.
            </p>
          </div>
        </div>

        {/* FORM */}
        <div className="edit-form-grid-dash">
          <div className="form-group-dash">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group-dash">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group-dash">
            <label>Phone Number</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group-dash">
            <label>City/Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
            />
          </div>

          <div className="form-group-dash">
            <label>Account Status</label>
            <select name="status" value={formData.status} onChange={handleChange}>
              <option>Active</option>
              <option>Inactive</option>
              <option>Suspended</option>
            </select>
          </div>

          <div className="form-group-dash">
            <label>Registration Date</label>
            <input
              type="text"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* NOTES */}
        <div className="form-group-dash full-width-dash">
          <label>Admin Notes</label>
          <textarea
            placeholder="Add internal notes about this customer here..."
          ></textarea>
        </div>

        {/* ACTIONS */}
        <div className="edit-action-row-dash">
          <button className="cancel-btn-dash" onClick={() => navigate(-1)}>
            Cancel
          </button>

          <button className="save-btn-dash" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditCustomerProfile;