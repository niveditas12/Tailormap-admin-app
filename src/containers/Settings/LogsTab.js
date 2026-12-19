// src/pages/settings/ActivityLogsTab.jsx

import React from "react";
import "../Settings/logs.css";

const LogsTab = () => {
  const logs = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Super Admin",
      avatar: "P",
      action: "Updated Vendor Status",
      desc: 'Changed status of "Royal Threads" to Approved',
      module: "Vendors",
      date: "Oct 24, 2024",
      time: "03:21:50 IST",
      ip: "192.168.1.45",
      device: "Chrome / Mac",
    },
    {
      id: 2,
      name: "Rahul Verma",
      role: "Support",
      avatar: "R",
      action: "Deleted Customer Review",
      desc: "Removed flagged review ID #8923",
      module: "Reviews",
      date: "Oct 24, 2024",
      time: "11:15:22 IST",
      ip: "112.139.234.11",
      device: "Safari / iOS",
    },
    {
      id: 3,
      name: "System",
      role: "Automated",
      avatar: "S",
      action: "Database Backup Completed",
      desc: "Daily automated backup successful",
      module: "System",
      date: "Oct 24, 2024",
      time: "02:00:00 IST",
      ip: "localhost",
      device: "Server CRON",
    },
    {
      id: 4,
      name: "Priya Sharma",
      role: "Super Admin",
      avatar: "P",
      action: "Modified API Keys",
      desc: "Generated new API key for Staging",
      module: "Settings",
      date: "Oct 23, 2024",
      time: "16:45:10 IST",
      ip: "192.168.1.45",
      device: "Chrome / Mac",
    },
    {
      id: 5,
      name: "Amit Kumar",
      role: "Moderator",
      avatar: "A",
      action: "Suspended User Account",
      desc: "Suspended account ID #452 for violation",
      module: "Users",
      date: "Oct 23, 2024",
      time: "09:30:15 IST",
      ip: "45.112.56.88",
      device: "Firefox / Windows",
    },
  ];

  return (
    <div className="activitylog-main-wrapper">

      {/* HEADER BOX */}
      <div className="activitylog-white-box">

        <div className="activitylog-header activitylog-flex-header">
          <div>
            <h3>System Activity Logs</h3>
            <p>
              Monitor all administrative and critical system actions.
            </p>
          </div>

          <button className="activitylog-export-btn">
            ⤓ Export Logs
          </button>
        </div>

        {/* FILTER BAR */}
        <div className="activitylog-filter-bar">

          <input
            type="text"
            placeholder="mm/dd/yyyy"
            className="activitylog-date-input"
          />

          <select className="activitylog-select">
            <option>All Modules</option>
            <option>Users</option>
            <option>Reviews</option>
            <option>Settings</option>
            <option>System</option>
          </select>

          <select className="activitylog-select">
            <option>All Actions</option>
            <option>Updated</option>
            <option>Deleted</option>
            <option>Created</option>
          </select>
        </div>

        {/* TABLE */}
        <div className="activitylog-table-wrapper">
          <table className="activitylog-table">

            <thead>
              <tr>
                <th>USER</th>
                <th>ACTION</th>
                <th>MODULE</th>
                <th>DATE & TIME</th>
                <th>IP ADDRESS</th>
              </tr>
            </thead>

            <tbody>
              {logs.map((item) => (
                <tr key={item.id}>

                  {/* USER */}
                  <td>
                    <div className="activitylog-user-info">

                      <div className="activitylog-avatar">
                        {item.avatar}
                      </div>

                      <div>
                        <h5>{item.name}</h5>
                        <p>{item.role}</p>
                      </div>

                    </div>
                  </td>

                  {/* ACTION */}
                  <td>
                    <div className="activitylog-action-info">
                      <h5>{item.action}</h5>
                      <p>{item.desc}</p>
                    </div>
                  </td>

                  {/* MODULE */}
                  <td>
                    <span className="activitylog-module-badge">
                      {item.module}
                    </span>
                  </td>

                  {/* DATE */}
                  <td>
                    <div className="activitylog-date-info">
                      <h5>{item.date}</h5>
                      <p>{item.time}</p>
                    </div>
                  </td>

                  {/* IP */}
                  <td>
                    <div className="activitylog-ip-info">
                      <h5>{item.ip}</h5>
                      <p>{item.device}</p>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>

        {/* FOOTER */}
        <div className="activitylog-footer">

          <p>
            Showing 1 to 5 of 1,248 entries
          </p>

          <div className="activitylog-pagination">

            <button>{"<"}</button>

            <button className="activitylog-page-active">
              1
            </button>

            <button>2</button>
            <button>3</button>

            <button>{">"}</button>

          </div>

        </div>

      </div>
    </div>
  );
};

export default LogsTab;