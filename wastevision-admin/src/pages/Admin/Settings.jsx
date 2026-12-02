
import { useState } from "react";
import "./Settings.css";

function Settings() {
  const [activeTab, setActiveTab] = useState("general");

  const [notifications, setNotifications] = useState({
    complaints: true,
    binAlerts: true,
    taskUpdates: true,
    emailAlerts: false,
  });

  const roles = [
    {
      name: "Administrator",
      description: "Full access to manage the WasteVision AI system.",
      permissions: "All permissions",
    },
    {
      name: "Supervisor",
      description: "Oversees waste collection and monitors operations.",
      permissions: "Monitoring and management",
    },
    {
      name: "Waste Collector",
      description: "Views assigned collection tasks and updates their status.",
      permissions: "Assigned tasks",
    },
    {
      name: "Citizen",
      description: "Can submit waste complaints and track reports.",
      permissions: "Complaint reporting",
    },
  ];

  const handleNotification = (key) => {
    setNotifications((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <p className="settings-eyebrow">SYSTEM CONFIGURATION</p>
          <h1>Settings & User Roles</h1>
          <p className="settings-subtitle">
            Manage system preferences and access permissions.
          </p>
        </div>

        <div className="settings-status">
          <span className="settings-status-dot"></span>
          Frontend Preview
        </div>
      </div>

      <div className="settings-tabs">
        <button
          className={activeTab === "general" ? "active" : ""}
          onClick={() => setActiveTab("general")}
        >
          General Settings
        </button>

        <button
          className={activeTab === "notifications" ? "active" : ""}
          onClick={() => setActiveTab("notifications")}
        >
          Notifications
        </button>

        <button
          className={activeTab === "roles" ? "active" : ""}
          onClick={() => setActiveTab("roles")}
        >
          User Roles
        </button>
      </div>

      {activeTab === "general" && (
        <section className="settings-card">
          <div className="settings-card-heading">
            <div>
              <h2>General Configuration</h2>
              <p>Basic information about the platform.</p>
            </div>
            <span className="settings-icon">⚙</span>
          </div>

          <div className="settings-field">
            <label>Application Name</label>
            <input value="WasteVision AI" readOnly />
          </div>

          <div className="settings-field">
            <label>Application Description</label>
            <textarea
              value="Smart Waste Management and Monitoring System"
              readOnly
              rows="3"
            />
          </div>

          <div className="settings-field">
            <label>System Status</label>
            <div className="settings-readonly-status">
              <span className="settings-status-dot"></span>
              Frontend interface active
            </div>
          </div>

          <p className="settings-note">
            System configuration is currently displayed in preview mode.
            Connect a backend to save and update these settings.
          </p>
        </section>
      )}

      {activeTab === "notifications" && (
        <section className="settings-card">
          <div className="settings-card-heading">
            <div>
              <h2>Notification Preferences</h2>
              <p>Choose which notification preferences are enabled.</p>
            </div>
            <span className="settings-icon">♧</span>
          </div>

          {[
            {
              key: "complaints",
              title: "New Complaint Alerts",
              description: "Notifications when citizens submit complaints.",
            },
            {
              key: "binAlerts",
              title: "Smart Bin Alerts",
              description: "Alerts for smart bin fill-level updates.",
            },
            {
              key: "taskUpdates",
              title: "Task Updates",
              description: "Updates about waste collection assignments.",
            },
            {
              key: "emailAlerts",
              title: "Email Notifications",
              description: "Email notification preference.",
            },
          ].map((item) => (
            <div className="notification-row" key={item.key}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <button
                type="button"
                className={`settings-toggle ${
                  notifications[item.key] ? "enabled" : ""
                }`}
                onClick={() => handleNotification(item.key)}
                aria-label={`Toggle ${item.title}`}
                aria-pressed={notifications[item.key]}
              >
                <span></span>
              </button>
            </div>
          ))}

          <p className="settings-note">
            These preferences currently apply only to this page session.
            Actual alerts require backend integration.
          </p>
        </section>
      )}

      {activeTab === "roles" && (
        <section className="settings-card">
          <div className="settings-card-heading">
            <div>
              <h2>Role Management</h2>
              <p>Overview of the platform's user roles.</p>
            </div>
            <span className="settings-icon">♙</span>
          </div>

          <div className="roles-list">
            {roles.map((role) => (
              <div className="role-item" key={role.name}>
                <div className="role-avatar">
                  {role.name.charAt(0)}
                </div>

                <div className="role-details">
                  <h3>{role.name}</h3>
                  <p>{role.description}</p>
                  <span>{role.permissions}</span>
                </div>

                <span className="role-label">System role</span>
              </div>
            ))}
          </div>

          <p className="settings-note">
            These are predefined role descriptions. Creating users and
            enforcing permissions requires backend authentication.
          </p>
        </section>
      )}
    </div>
  );
}

export default Settings;
