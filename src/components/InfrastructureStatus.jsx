import { useState } from "react";
import {
  Server,
  Radio,
  Network,
  BrainCircuit,
  Cloud,
  Clock
} from "lucide-react";

const infrastructure = [
  {
    name: "Local Security Agent",
    description: "Organization-level monitoring agent",
    status: "Online",
    icon: ShieldIcon
  },
  {
    name: "Telemetry Collector",
    description: "Network flow collection",
    status: "Active",
    icon: Radio
  },
  {
    name: "Local Graph Engine",
    description: "Dynamic communication graph",
    status: "Running",
    icon: Network
  },
  {
    name: "Local Inference Engine",
    description: "Local threat detection model",
    status: "Available",
    icon: BrainCircuit
  },
  {
    name: "Federated Coordinator",
    description: "Central model synchronization",
    status: "Connected",
    icon: Cloud
  }
];

function ShieldIcon(props) {
  return <Server {...props} />;
}

function InfrastructureStatus() {
    const [coordinatorOnline, setCoordinatorOnline] = useState(true);
  return (
    <div className="threat-table-card infrastructure-card">

      <div className="table-header">
        <div>
          <h3>Local Infrastructure Health</h3>
          <p>Organization-level security components</p>
        </div>

        <span className="severity-badge low">
          All systems operational
        </span>
      </div>

<div style={{ marginBottom: "20px" }}>
  <button
    onClick={() => setCoordinatorOnline(!coordinatorOnline)}
    style={{
      padding: "10px 16px",
      borderRadius: "8px",
      border: "none",
      cursor: "pointer",
      background: coordinatorOnline ? "#dc2626" : "#16a34a",
      color: "white",
      fontWeight: "600"
    }}
  >
    {coordinatorOnline
      ? "Simulate Coordinator Outage"
      : "Restore Coordinator"}
  </button>
</div>
{!coordinatorOnline && (
  <div style={{
    padding: "14px",
    marginBottom: "16px",
    borderRadius: "8px",
    background: "#fff1f2",
    border: "1px solid #fecdd3",
    color: "#9f1239"
  }}>
    <strong>Coordinator Disconnected</strong>
    <p style={{ margin: "6px 0 0" }}>
      Federated synchronization is temporarily unavailable.
      Local inference remains available.
    </p>
  </div>
)}
      <div className="infrastructure-list">

        {infrastructure.map((item) => {
          const Icon = item.icon;

          return (
            <div className="infrastructure-item" key={item.name}>

              <div className="infrastructure-icon">
                <Icon size={20} />
              </div>

              <div className="infrastructure-info">
                <strong>{item.name}</strong>
                <span>{item.description}</span>
              </div>

              <div className="infrastructure-status">
                <span className="status-dot"></span>
                {item.name === "Federated Coordinator"
  ? coordinatorOnline ? "Connected" : "Offline"
  : item.status}
              </div>

            </div>
          );
        })}

      </div>

      <div className="infrastructure-footer">
        <Clock size={16} />
        Last model synchronization: Demo value — 11:20 AM
      </div>

      <p className="demo-disclaimer">
        Illustrative infrastructure status. No actual agents,
        telemetry collectors or federated connections are active.
      </p>

    </div>
  );
}

export default InfrastructureStatus;
