// src/pages/SystemSettings.jsx
import React, { useState } from "react";
import "../Settings/settings.css";
import {
  Shield,
  Users,
  Bell,
  Settings2,
  Activity,
} from "lucide-react";
import GeneralTab from "./GeneralTab";
import RolesTab from "./RolesTab";
import NotificationsTab from "./NotificationsTab";
import ApiTab from "./ApiTab";
import LogsTab from "./LogsTab";



const tabs = [
  { id: "general", label: "General", icon: <Shield size={16} /> },
  { id: "roles", label: "Roles & Permissions", icon: <Users size={16} /> },
  { id: "notifications", label: "Notifications", icon: <Bell size={16} /> },
  { id: "api", label: "API Configurations", icon: <Settings2 size={16} /> },
  { id: "logs", label: "Logs & Activity", icon: <Activity size={16} /> },
];

const Settings = () => {
  const [activeTab, setActiveTab] = useState("general");

  return (
    <>
      {/* TOPBAR */}
      <div className="settings-topbar">
        <h2 className="dashboard-heading-dash">System Settings</h2>
        <p className="settings-subtitle">Manage your platform configuration and preferences</p>
      </div>

      <div className="settings-layout">
        {/* SIDEBAR */}
        <div className="settings-sidebar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`settings-tab-btn ${
                activeTab === tab.id ? "active-settings-tab" : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* CONTENT */}
        <div className="settings-content">
          {activeTab === "general" && <GeneralTab />}
          {activeTab === "roles" && <RolesTab />}
          {activeTab === "notifications" && <NotificationsTab />}
          {activeTab === "api" && <ApiTab />}
          {activeTab === "logs" && <LogsTab />}
        </div>
      </div>
    </>
  );
};

export default Settings;