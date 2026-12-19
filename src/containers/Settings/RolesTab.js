// src/pages/settings/RolesTab.jsx
import React, { useState } from "react";
import "../Settings/roles.css";

const RolesTab = () => {
  const [roles, setRoles] = useState([
    {
      id: 1,
      role: "Super Admin",
      users: 2,
      desc: "Full access to all system settings and data.",
      isEditable: false,
    },
    {
      id: 2,
      role: "Support Manager",
      users: 5,
      desc: "Manage vendors, customers, and enquiries.",
      isEditable: true,
    },
    {
      id: 3,
      role: "Content Moderator",
      users: 3,
      desc: "Manage categories, reviews, and platform content.",
      isEditable: true,
    },
  ]);

  const [permissions, setPermissions] = useState([
    {
      section: "Vendor Management",
      items: [
        { id: 1, title: "View Vendors", desc: "Can view vendor profiles and details.", active: true },
        { id: 2, title: "Edit & Approve Vendors", desc: "Can edit vendor info and approve/reject applications.", active: true },
        { id: 3, title: "Suspend & Delete Vendors", desc: "Can suspend or delete vendor accounts.", active: false },
      ],
    },
    {
      section: "Enquiry Management",
      items: [
        { id: 4, title: "View Enquiries", desc: "Can view all customer enquiries.", active: true },
        { id: 5, title: "Edit & Assign Enquiries", desc: "Can edit enquiry status and reassign them.", active: true },
      ],
    },
    {
      section: "System Settings",
      items: [
        { id: 6, title: "Manage Settings", desc: "Can modify platform settings and configurations.", active: false },
      ],
    },
  ]);

  const [selectedRole, setSelectedRole] = useState("Support Manager");

  const handleToggle = (sectionIndex, itemId) => {
    const updatedPermissions = [...permissions];
    const item = updatedPermissions[sectionIndex].items.find(i => i.id === itemId);
    if (item) {
      item.active = !item.active;
      setPermissions(updatedPermissions);
    }
  };

  const handleDeleteRole = (roleId) => {
    if (window.confirm("Delete this role?")) {
      setRoles(roles.filter(r => r.id !== roleId));
    }
  };

  const handleCreateRole = () => {
    console.log("Create new role");
  };

  const handleSavePermissions = () => {
    console.log("Saved permissions:", permissions);
  };

  return (
    <>
      {/* ROLES TABLE */}
      <div className="role-white-box-dash">
        <div className="role-card-header role-flex-header">
          <div>
            <h3>Admin Roles</h3>
            <p>Manage roles and their access levels within the admin panel.</p>
          </div>
          <button className="role-create-btn" onClick={handleCreateRole}>
            + Create Role
          </button>
        </div>

        <div className="role-table-wrapper">
          <table className="role-table">
            <thead>
              <tr>
                <th>ROLE NAME</th>
                <th>USERS</th>
                <th>DESCRIPTION</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.role}</strong></td>
                  <td>{item.users}</td>
                  <td>{item.desc}</td>
                  <td>
                    <div className="role-actions">
                      {!item.isEditable ? (
                        <button className="role-details-btn">Details</button>
                      ) : (
                        <>
                          <button className="role-icon-btn role-edit-btn" title="Edit Role">✎</button>
                          <button className="role-icon-btn role-delete-btn" onClick={() => handleDeleteRole(item.id)} title="Delete Role">🗑</button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* EDIT PERMISSIONS */}
      <div className="role-white-box-dash">
        <div className="role-card-header">
          <div>
            <h3>Edit Permissions: {selectedRole}</h3>
            <p>Toggle specific access controls for the selected role.</p>
          </div>
          <select className="role-select-dropdown" value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
            {roles.map(role => (
              <option key={role.id} value={role.role}>{role.role}</option>
            ))}
          </select>
        </div>

        <div className="role-permissions-wrapper">
          {permissions.map((section, sectionIndex) => (
            <div className="role-permission-section" key={sectionIndex}>
              <h4>{section.section}</h4>
              {section.items.map((item) => (
                <div className="role-permission-item" key={item.id}>
                  <div>
                    <h5>{item.title}</h5>
                    <p>{item.desc}</p>
                  </div>
                  <div className={`role-toggle-switch ${item.active ? "role-toggle-active" : ""}`} onClick={() => handleToggle(sectionIndex, item.id)}>
                    <div className="role-toggle-circle"></div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* ACTIONS */}
        <div className="role-permission-footer">
          <button className="role-discard-btn">Cancel</button>
          <button className="role-save-btn" onClick={handleSavePermissions}>Save Permissions</button>
        </div>
      </div>
    </>
  );
};

export default RolesTab;