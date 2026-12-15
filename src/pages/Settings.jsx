
import { useState } from "react";
import {
  Settings as SettingsIcon,
  User,
  Bell,
  ShieldCheck,
  Database,
  Monitor,
  Save,
  RotateCcw,
  CheckCircle,
  Info
} from "lucide-react";

function Settings() {
  const [settings, setSettings] = useState({
    displayName: "PRISM Administrator",
    email: "admin@prism-ids.local",
    notifications: true,
    threatAlerts: true,
    reportNotifications: false,
    darkMode: false,
    autoRefresh: true,
    refreshInterval: "30",
    dataRetention: "30",
    compactView: false
  });

  const [saved, setSaved] = useState(false);

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value
    }));
    setSaved(false);
  };

  const handleSave = () => {
    // Demo only: settings are saved in this page's local state.
    setSaved(true);
  };

  const handleReset = () => {
    setSettings({
      displayName: "PRISM Administrator",
      email: "admin@prism-ids.local",
      notifications: true,
      threatAlerts: true,
      reportNotifications: false,
      darkMode: false,
      autoRefresh: true,
      refreshInterval: "30",
      dataRetention: "30",
      compactView: false
    });
    setSaved(false);
  };

  const sectionStyle = {
    background: "#ffffff",
    border: "1px solid #e5eaf1",
    borderRadius: "12px",
    padding: "24px",
    marginBottom: "22px"
  };

  const headingStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "20px",
    color: "#172b4d"
  };

  const rowStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    padding: "16px 0",
    borderBottom: "1px solid #edf0f5"
  };

  const inputStyle = {
    width: "260px",
    maxWidth: "100%",
    padding: "10px 12px",
    border: "1px solid #d8e0eb",
    borderRadius: "7px",
    fontSize: "14px",
    color: "#24344d",
    background: "#ffffff"
  };

  const selectStyle = {
    ...inputStyle,
    cursor: "pointer"
  };

  const labelStyle = {
    color: "#26364d",
    fontSize: "14px",
    fontWeight: "600"
  };

  const descriptionStyle = {
    color: "#8491a5",
    fontSize: "12px",
    marginTop: "5px",
    lineHeight: "1.5"
  };

  const toggleStyle = (enabled) => ({
    width: "44px",
    height: "24px",
    borderRadius: "20px",
    border: "none",
    background: enabled ? "#2563eb" : "#cbd5e1",
    cursor: "pointer",
    position: "relative",
    flexShrink: 0,
    transition: "background 0.2s"
  });

  const toggleCircleStyle = (enabled) => ({
    position: "absolute",
    top: "3px",
    left: enabled ? "23px" : "3px",
    width: "18px",
    height: "18px",
    borderRadius: "50%",
    background: "#ffffff",
    transition: "left 0.2s"
  });

  const Toggle = ({ value, onChange, label }) => (
    <button
      type="button"
      role="switch"
      aria-checked={value}
      aria-label={label}
      onClick={() => onChange(!value)}
      style={toggleStyle(value)}
    >
      <span style={toggleCircleStyle(value)} />
    </button>
  );

  return (
    <div style={{ paddingBottom: "30px" }}>
      {/* Page heading */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "25px"
        }}
      >
        <div>
          <h1 style={{ color: "#172b4d", fontSize: "25px", margin: 0 }}>
            Settings
          </h1>
          <p style={{ color: "#8491a5", fontSize: "13px", marginTop: "7px" }}>
            Manage your PRISM-IDS dashboard preferences.
          </p>
        </div>

        <div
          style={{
            background: "#eff6ff",
            color: "#2563eb",
            padding: "9px 14px",
            borderRadius: "8px",
            fontSize: "12px",
            display: "flex",
            alignItems: "center",
            gap: "7px"
          }}
        >
          <SettingsIcon size={15} />
          Configuration
        </div>
      </div>

      {/* Profile settings */}
      <section style={sectionStyle}>
        <div style={headingStyle}>
          <User size={20} color="#2563eb" />
          <h3 style={{ margin: 0, fontSize: "16px" }}>
            Profile Settings
          </h3>
        </div>

        <div style={rowStyle}>
          <div>
            <div style={labelStyle}>Display Name</div>
            <div style={descriptionStyle}>
              Name displayed in the dashboard.
            </div>
          </div>
          <input
            style={inputStyle}
            value={settings.displayName}
            onChange={(e) =>
              updateSetting("displayName", e.target.value)
            }
          />
        </div>

        <div style={{ ...rowStyle, borderBottom: "none" }}>
          <div>
            <div style={labelStyle}>Email Address</div>
            <div style={descriptionStyle}>
              Dashboard contact address.
            </div>
          </div>
          <input
            type="email"
            style={inputStyle}
            value={settings.email}
            onChange={(e) =>
              updateSetting("email", e.target.value)
            }
          />
        </div>
      </section>

      {/* Notification settings */}
      <section style={sectionStyle}>
        <div style={headingStyle}>
          <Bell size={20} color="#2563eb" />
          <h3 style={{ margin: 0, fontSize: "16px" }}>
            Notification Preferences
          </h3>
        </div>

        <div style={rowStyle}>
          <div>
            <div style={labelStyle}>Enable Notifications</div>
            <div style={descriptionStyle}>
              Enable dashboard notification preferences.
            </div>
          </div>
          <Toggle
            label="Enable notifications"
            value={settings.notifications}
            onChange={(value) => updateSetting("notifications", value)}
          />
        </div>

        <div style={rowStyle}>
          <div>
            <div style={labelStyle}>Threat Alerts</div>
            <div style={descriptionStyle}>
              Show notifications for detected threat events.
            </div>
          </div>
          <Toggle
            label="Threat alerts"
            value={settings.threatAlerts}
            onChange={(value) => updateSetting("threatAlerts", value)}
          />
        </div>

        <div style={{ ...rowStyle, borderBottom: "none" }}>
          <div>
            <div style={labelStyle}>Report Notifications</div>
            <div style={descriptionStyle}>
              Enable notifications about report availability.
            </div>
          </div>
          <Toggle
            label="Report notifications"
            value={settings.reportNotifications}
            onChange={(value) =>
              updateSetting("reportNotifications", value)
            }
          />
        </div>
      </section>

      {/* Monitoring settings */}
      <section style={sectionStyle}>
        <div style={headingStyle}>
          <Monitor size={20} color="#2563eb" />
          <h3 style={{ margin: 0, fontSize: "16px" }}>
            Monitoring Preferences
          </h3>
        </div>

        <div style={rowStyle}>
          <div>
            <div style={labelStyle}>Automatic Refresh</div>
            <div style={descriptionStyle}>
              Enable the dashboard's automatic refresh preference.
            </div>
          </div>
          <Toggle
            label="Automatic refresh"
            value={settings.autoRefresh}
            onChange={(value) => updateSetting("autoRefresh", value)}
          />
        </div>

        <div style={rowStyle}>
          <div>
            <div style={labelStyle}>Refresh Interval</div>
            <div style={descriptionStyle}>
              Preferred refresh interval in seconds.
            </div>
          </div>
          <select
            style={selectStyle}
            value={settings.refreshInterval}
            onChange={(e) =>
              updateSetting("refreshInterval", e.target.value)
            }
          >
            <option value="10">10 seconds</option>
            <option value="30">30 seconds</option>
            <option value="60">1 minute</option>
            <option value="300">5 minutes</option>
          </select>
        </div>

        <div style={{ ...rowStyle, borderBottom: "none" }}>
          <div>
            <div style={labelStyle}>Compact Dashboard View</div>
            <div style={descriptionStyle}>
              Store your preference for a more compact layout.
            </div>
          </div>
          <Toggle
            label="Compact dashboard view"
            value={settings.compactView}
            onChange={(value) => updateSetting("compactView", value)}
          />
        </div>
      </section>

      {/* Data settings */}
      <section style={sectionStyle}>
        <div style={headingStyle}>
          <Database size={20} color="#2563eb" />
          <h3 style={{ margin: 0, fontSize: "16px" }}>
            Data Preferences
          </h3>
        </div>

        <div style={{ ...rowStyle, borderBottom: "none" }}>
          <div>
            <div style={labelStyle}>Preferred Data Retention</div>
            <div style={descriptionStyle}>
              Select a preferred retention period for the project.
              This does not delete or change stored data.
            </div>
          </div>
          <select
            style={selectStyle}
            value={settings.dataRetention}
            onChange={(e) =>
              updateSetting("dataRetention", e.target.value)
            }
          >
            <option value="7">7 days</option>
            <option value="30">30 days</option>
            <option value="60">60 days</option>
            <option value="90">90 days</option>
          </select>
        </div>
      </section>

      {/* Security information */}
      <section style={sectionStyle}>
        <div style={headingStyle}>
          <ShieldCheck size={20} color="#2563eb" />
          <h3 style={{ margin: 0, fontSize: "16px" }}>
            Security Information
          </h3>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            alignItems: "flex-start",
            background: "#eff6ff",
            padding: "16px",
            borderRadius: "8px"
          }}
        >
          <Info size={19} color="#2563eb" />
          <div>
            <div style={{ color: "#1e40af", fontWeight: "600", fontSize: "13px" }}>
              Security configuration
            </div>
            <p style={{ color: "#526782", fontSize: "12px", lineHeight: "1.6", marginBottom: 0 }}>
              Authentication, authorization, encryption, and audit
              logging must be configured and enforced by the backend.
              These dashboard preferences do not provide security
              protection by themselves.
            </p>
          </div>
        </div>
      </section>

      {/* Save and reset buttons */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          marginTop: "25px"
        }}
      >
        {saved && (
          <span
            style={{
              color: "#15803d",
              fontSize: "13px",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            <CheckCircle size={16} />
            Preferences updated in this session
          </span>
        )}

        <button
          onClick={handleReset}
          style={{
            padding: "11px 17px",
            border: "1px solid #d8e0eb",
            borderRadius: "7px",
            background: "#ffffff",
            color: "#526782",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "7px"
          }}
        >
          <RotateCcw size={15} />
          Reset
        </button>

        <button
          onClick={handleSave}
          style={{
            padding: "11px 18px",
            border: "none",
            borderRadius: "7px",
            background: "#2563eb",
            color: "#ffffff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "7px"
          }}
        >
          <Save size={15} />
          Save Preferences
        </button>
      </div>

      <p
        style={{
          color: "#94a3b8",
          fontSize: "11px",
          textAlign: "center",
          marginTop: "25px"
        }}
      >
        PRISM-IDS · Settings Module · Frontend Demonstration
      </p>
    </div>
  );
}

export default Settings;
