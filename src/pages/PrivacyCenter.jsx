
import { useState } from "react";

import {
  ShieldCheck,
  Lock,
  Database,
  Fingerprint,
  Eye,
  EyeOff,
  Settings2
} from "lucide-react";

function PrivacyCenter() {
  const [privacyEnabled, setPrivacyEnabled] = useState(true);
  const [aggregationEnabled, setAggregationEnabled] = useState(true);
  const [differentialPrivacy, setDifferentialPrivacy] = useState(true);
  const [epsilon, setEpsilon] = useState("1.0");
  const [showLogs, setShowLogs] = useState(true);

  const privacyLogs = [
    {
      id: "PRV-001",
      event: "Privacy policy configuration reviewed",
      category: "Policy",
      status: "Completed",
      time: "10:42 AM"
    },
    {
      id: "PRV-002",
      event: "Federated data-sharing policy checked",
      category: "Data Protection",
      status: "Completed",
      time: "10:15 AM"
    },
    {
      id: "PRV-003",
      event: "Aggregation configuration reviewed",
      category: "Federation",
      status: "Completed",
      time: "09:50 AM"
    },
    {
      id: "PRV-004",
      event: "Privacy configuration requires backend validation",
      category: "Configuration",
      status: "Pending",
      time: "09:25 AM"
    }
  ];

  const cardStyle = {
    background: "#FFFFFF",
    border: "1px solid #E9EDF4",
    borderRadius: "12px",
    padding: "21px",
    boxShadow: "0 2px 8px rgba(20,40,80,0.025)"
  };

  const labelStyle = {
    fontSize: "12px",
    color: "#778399",
    marginBottom: "9px"
  };

  const valueStyle = {
    fontSize: "25px",
    fontWeight: "700",
    color: "#172033"
  };

  const statusStyle = (status) => ({
    display: "inline-block",
    padding: "5px 9px",
    borderRadius: "5px",
    fontSize: "10px",
    fontWeight: "600",
    background:
      status === "Protected" || status === "Completed"
        ? "#DCFCE7"
        : status === "Pending"
        ? "#FEF3C7"
        : "#FEE2E2",
    color:
      status === "Protected" || status === "Completed"
        ? "#15803D"
        : status === "Pending"
        ? "#A16207"
        : "#B91C1C"
  });

  const Toggle = ({ checked, onChange }) => (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
      style={{
        width: "43px",
        height: "23px",
        borderRadius: "20px",
        background: checked ? "#2563EB" : "#CBD5E1",
        position: "relative",
        transition: "0.2s",
        flexShrink: 0,
        border: "none",
        cursor: "pointer",
        padding: 0
      }}
    >
      <span
        style={{
          position: "absolute",
          top: "3px",
          left: checked ? "23px" : "3px",
          width: "17px",
          height: "17px",
          borderRadius: "50%",
          background: "#FFFFFF",
          transition: "0.2s"
        }}
      />
    </button>
  );

  return (
    <div className="page-container">

      {/* PAGE HEADER */}

      <div className="page-heading">
        <div>
          <h2>Privacy Center</h2>
          <p>
            Monitor privacy configurations and data protection
            policies across the PRISM-IDS intelligence platform.
          </p>
        </div>

        <div className="last-updated">
          <ShieldCheck size={18} color="#2563EB" />
          Privacy Management
        </div>
      </div>

      {/* PRIVACY SUMMARY */}

      <div className="stats-grid">

        <div style={cardStyle}>
          <ShieldCheck size={23} color="#16A34A" />
          <p style={labelStyle}>Privacy Controls</p>
          <div style={valueStyle}>
            {privacyEnabled ? "Enabled" : "Disabled"}
          </div>
          <p className="stat-description">
            Local interface configuration
          </p>
        </div>

        <div style={cardStyle}>
          <Lock size={23} color="#2563EB" />
          <p style={labelStyle}>Secure Aggregation</p>
          <div style={valueStyle}>
            {aggregationEnabled ? "Enabled" : "Disabled"}
          </div>
          <p className="stat-description">
            Backend implementation pending
          </p>
        </div>

        <div style={cardStyle}>
          <Fingerprint size={23} color="#7C3AED" />
          <p style={labelStyle}>Differential Privacy</p>
          <div style={valueStyle}>
            {differentialPrivacy ? "Enabled" : "Disabled"}
          </div>
          <p className="stat-description">
            Configuration preview
          </p>
        </div>

        <div style={cardStyle}>
          <Database size={23} color="#D97706" />
          <p style={labelStyle}>Raw Data Transfer</p>
          <div style={{ ...valueStyle, fontSize: "20px" }}>
            Not connected
          </div>
          <p className="stat-description">
            No live transfer monitoring
          </p>
        </div>

      </div>

      {/* PRIVACY ARCHITECTURE */}

      <div style={{ ...cardStyle, marginBottom: "24px" }}>

        <div className="table-header">
          <div>
            <h3>Privacy Protection Architecture</h3>
            <p>
              Privacy mechanisms planned for federated graph learning.
            </p>
          </div>
          <ShieldCheck size={21} color="#2563EB" />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
            gap: "14px"
          }}
        >

          {[
            {
              icon: Database,
              title: "Data Minimization",
              description:
                "Limit the collection and processing of unnecessary network information."
            },
            {
              icon: Lock,
              title: "Secure Aggregation",
              description:
                "Combine protected model updates without exposing individual contributions."
            },
            {
              icon: Fingerprint,
              title: "Differential Privacy",
              description:
                "Use calibrated noise to limit information leakage from model outputs."
            },
            {
              icon: ShieldCheck,
              title: "Access Control",
              description:
                "Restrict access to sensitive organizational information."
            }
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                style={{
                  background: "#F7F9FC",
                  border: "1px solid #E9EDF4",
                  borderRadius: "10px",
                  padding: "18px"
                }}
              >
                <Icon
                  size={25}
                  color="#2563EB"
                  style={{ marginBottom: "12px" }}
                />

                <h4
                  style={{
                    fontSize: "13px",
                    marginBottom: "8px"
                  }}
                >
                  {item.title}
                </h4>

                <p
                  style={{
                    fontSize: "11px",
                    color: "#8993A5",
                    lineHeight: "1.7"
                  }}
                >
                  {item.description}
                </p>
              </div>
            );
          })}

        </div>
      </div>

      {/* PRIVACY CONFIGURATION */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "20px",
          marginBottom: "24px"
        }}
      >

        {/* GENERAL SETTINGS */}

        <div style={cardStyle}>

          <div className="table-header">
            <div>
              <h3>Privacy Configurations</h3>
              <p>Interface-level privacy settings.</p>
            </div>
            <Settings2 size={20} color="#2563EB" />
          </div>

          {[
            {
              title: "Privacy Protection",
              description: "Enable privacy configuration controls.",
              value: privacyEnabled,
              change: setPrivacyEnabled
            },
            {
              title: "Secure Aggregation",
              description: "Enable the secure aggregation setting.",
              value: aggregationEnabled,
              change: setAggregationEnabled
            },
            {
              title: "Differential Privacy",
              description: "Enable differential privacy configuration.",
              value: differentialPrivacy,
              change: setDifferentialPrivacy
            }
          ].map((item) => (
            <div
              key={item.title}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
                padding: "17px 0",
                borderBottom: "1px solid #EEF1F5"
              }}
            >
              <div>
                <h4
                  style={{
                    fontSize: "12px",
                    marginBottom: "6px"
                  }}
                >
                  {item.title}
                </h4>

                <p
                  style={{
                    fontSize: "10px",
                    color: "#8993A5",
                    lineHeight: "1.5"
                  }}
                >
                  {item.description}
                </p>
              </div>

              <Toggle
                checked={item.value}
                onChange={item.change}
              />
            </div>
          ))}

        </div>

        {/* DIFFERENTIAL PRIVACY */}

        <div style={cardStyle}>

          <div className="table-header">
            <div>
              <h3>Differential Privacy Settings</h3>
              <p>Privacy budget configuration preview.</p>
            </div>
            <Fingerprint size={21} color="#7C3AED" />
          </div>

          <label
            style={{
              display: "block",
              fontSize: "12px",
              color: "#64748B",
              marginBottom: "10px"
            }}
          >
            Privacy Budget (Epsilon)
          </label>

          <select
            value={epsilon}
            onChange={(e) => setEpsilon(e.target.value)}
            disabled={!differentialPrivacy}
            style={{
              width: "100%",
              padding: "11px",
              border: "1px solid #E9EDF4",
              borderRadius: "8px",
              background: "#FFFFFF",
              color: "#172033",
              marginBottom: "15px",
              opacity: differentialPrivacy ? 1 : 0.5
            }}
          >
            <option value="0.1">0.1 - Stronger privacy</option>
            <option value="0.5">0.5 - High privacy</option>
            <option value="1.0">1.0 - Balanced configuration</option>
            <option value="2.0">2.0 - Moderate privacy</option>
            <option value="5.0">5.0 - Weaker privacy</option>
          </select>

          <div
            style={{
              padding: "14px",
              background: "#F2F6FF",
              borderRadius: "8px",
              marginBottom: "15px"
            }}
          >
            <p
              style={{
                fontSize: "11px",
                color: "#64748B",
                marginBottom: "7px"
              }}
            >
              Selected privacy budget
            </p>

            <h2
              style={{
                fontSize: "24px",
                color: "#2563EB"
              }}
            >
              ε = {epsilon}
            </h2>
          </div>

          <p
            style={{
              fontSize: "11px",
              color: "#8993A5",
              lineHeight: "1.7"
            }}
          >
            A smaller epsilon generally provides a stronger
            differential privacy guarantee, subject to the
            mechanism and its composition. This selection
            does not apply mathematical noise or establish
            an actual privacy guarantee yet.
          </p>

        </div>

      </div>

      {/* DATA PROTECTION STATUS */}

      <div style={{ ...cardStyle, marginBottom: "24px" }}>

        <div className="table-header">
          <div>
            <h3>Data Protection Status</h3>
            <p>
              Intended privacy controls and their implementation status.
            </p>
          </div>
          <Eye size={20} color="#2563EB" />
        </div>

        <div className="table-wrapper">
          <table className="threat-table">

            <thead>
              <tr>
                <th>Protection Mechanism</th>
                <th>Purpose</th>
                <th>Implementation</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Data Minimization</td>
                <td>Reduce unnecessary data collection</td>
                <td>Planned</td>
                <td>
                  <span style={statusStyle("Pending")}>Pending</span>
                </td>
              </tr>

              <tr>
                <td>Secure Aggregation</td>
                <td>Protect model contributions</td>
                <td>Planned</td>
                <td>
                  <span style={statusStyle("Pending")}>Pending</span>
                </td>
              </tr>

              <tr>
                <td>Differential Privacy</td>
                <td>Limit information leakage</td>
                <td>UI configuration only</td>
                <td>
                  <span style={statusStyle("Pending")}>Pending</span>
                </td>
              </tr>

              <tr>
                <td>Role-Based Access</td>
                <td>Restrict unauthorized access</td>
                <td>Planned</td>
                <td>
                  <span style={statusStyle("Pending")}>Pending</span>
                </td>
              </tr>
            </tbody>

          </table>
        </div>

      </div>

      {/* PRIVACY ACTIVITY LOG */}

      <div style={cardStyle}>

        <div className="table-header">
          <div>
            <h3>Privacy Activity Logs</h3>
            <p>Illustrative privacy configuration history.</p>
          </div>

          <button
            className="view-all-button"
            onClick={() => setShowLogs(!showLogs)}
          >
            {showLogs ? (
              <>
                <EyeOff size={14} /> Hide Logs
              </>
            ) : (
              <>
                <Eye size={14} /> Show Logs
              </>
            )}
          </button>
        </div>

        {showLogs && (
          <div className="table-wrapper">
            <table className="threat-table">

              <thead>
                <tr>
                  <th>Event ID</th>
                  <th>Activity</th>
                  <th>Category</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {privacyLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="event-id">{log.id}</td>
                    <td>{log.event}</td>
                    <td>{log.category}</td>
                    <td>{log.time}</td>
                    <td>
                      <span style={statusStyle(log.status)}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}

      </div>

      {/* DISCLAIMER */}

      <p className="demo-disclaimer">
        PRISM-IDS Privacy Center — Demonstration interface.
        Privacy controls currently modify local UI state only.
        Encryption, differential privacy, access enforcement
        and secure aggregation require backend implementation
        and verification.
      </p>

    </div>
  );
}

export default PrivacyCenter;
