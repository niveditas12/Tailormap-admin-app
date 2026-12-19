// src/pages/settings/IntegrationTab.jsx

import React, { useState } from "react";
import "../Settings/api.css";

const ApiTab = () => {
  const [webhooksEnabled, setWebhooksEnabled] = useState(true);

  const [webhookData, setWebhookData] = useState({
    endpoint: "https://api.yourdomain.com/webhooks/tailormap",
    secret: "whsec_8f92bd3a54e029c7de...",
  });

  const [smsData, setSmsData] = useState({
    provider: "Twilio",
    accountSid: "ACxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    authToken: "••••••••••••••••••••••••••••••",
  });

  const apiKeys = [
    {
      id: 1,
      name: "Mobile App Production",
      key: "tm_live_xk3a92bndjdz...",
      created: "Created Oct 12, 2024",
      used: "Last used 2 mins ago",
    },
    {
      id: 2,
      name: "Staging Environment",
      key: "tm_test_q4b52vky8n2...",
      created: "Created Sep 05, 2024",
      used: "Last used 3 days ago",
    },
  ];

  return (
    <div className="integration-main-wrapper">

      {/* API ACCESS KEYS */}
      <div className="integration-white-box">
        <div className="integration-header integration-flex-header">
          <div>
            <h3>API Access Keys</h3>
            <p>
              Manage API keys to authenticate external services with TailorMap.
            </p>
          </div>

          <button className="integration-generate-btn">
            + Generate New Key
          </button>
        </div>

        <div className="integration-key-list">
          {apiKeys.map((item) => (
            <div className="integration-key-item" key={item.id}>
              <div className="integration-key-content">
                <div className="integration-title-row">
                  <h5>{item.name}</h5>
                  <span className="integration-badge">Active</span>
                </div>

                <h6>{item.key}</h6>

                <p>
                  {item.created} &nbsp;&nbsp; {item.used}
                </p>
              </div>

              <div className="integration-key-actions">
                <button className="integration-icon-btn">
                  📋
                </button>

                <button className="integration-icon-btn integration-delete-btn">
                  🗑
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WEBHOOK SETTINGS */}
      <div className="integration-white-box">
        <div className="integration-header">
          <div>
            <h3>Webhook Settings</h3>
            <p>
              Send real-time data to external URLs when events happen.
            </p>
          </div>
        </div>

        <div className="integration-content-wrapper">

          {/* TOGGLE */}
          <div className="integration-toggle-row">
            <div>
              <h5>Enable Webhooks</h5>
              <p>
                Turn on to start broadcasting events to your endpoints.
              </p>
            </div>

            <div
              className={`integration-toggle-switch ${
                webhooksEnabled
                  ? "integration-toggle-active"
                  : ""
              }`}
              onClick={() =>
                setWebhooksEnabled(!webhooksEnabled)
              }
            >
              <div className="integration-toggle-circle"></div>
            </div>
          </div>

          {/* ENDPOINT */}
          <div className="integration-input-group">
            <label>Endpoint URL</label>

            <input
              type="text"
              value={webhookData.endpoint}
              onChange={(e) =>
                setWebhookData({
                  ...webhookData,
                  endpoint: e.target.value,
                })
              }
            />
          </div>

          {/* SECRET */}
          <div className="integration-input-group">
            <label>
              Webhook Secret (for signature verification)
            </label>

            <div className="integration-secret-row">
              <input
                type="text"
                value={webhookData.secret}
                onChange={(e) =>
                  setWebhookData({
                    ...webhookData,
                    secret: e.target.value,
                  })
                }
              />

              <button className="integration-regenerate-btn">
                ↻ Regenerate
              </button>
            </div>
          </div>
        </div>

        <div className="integration-footer">
          <button className="integration-save-btn">
            Save Webhook
          </button>
        </div>
      </div>

      {/* SMS GATEWAY */}
      <div className="integration-white-box">
        <div className="integration-header">
          <div>
            <h3>SMS Gateway Integration</h3>
            <p>
              Configure credentials for automated OTPs and SMS alerts.
            </p>
          </div>
        </div>

        <div className="integration-content-wrapper">

          <div className="integration-input-group">
            <label>Provider Name</label>

            <select
              value={smsData.provider}
              onChange={(e) =>
                setSmsData({
                  ...smsData,
                  provider: e.target.value,
                })
              }
            >
              <option>Twilio</option>
              <option>MSG91</option>
              <option>TextLocal</option>
            </select>
          </div>

          <div className="integration-input-group">
            <label>Account SID</label>

            <input
              type="text"
              value={smsData.accountSid}
              onChange={(e) =>
                setSmsData({
                  ...smsData,
                  accountSid: e.target.value,
                })
              }
            />
          </div>

          <div className="integration-input-group">
            <label>Auth Token</label>

            <input
              type="password"
              value={smsData.authToken}
              onChange={(e) =>
                setSmsData({
                  ...smsData,
                  authToken: e.target.value,
                })
              }
            />
          </div>
        </div>

        <div className="integration-footer integration-footer-between">
          <button className="integration-test-btn">
            Test Connection
          </button>

          <button className="integration-save-btn">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApiTab;