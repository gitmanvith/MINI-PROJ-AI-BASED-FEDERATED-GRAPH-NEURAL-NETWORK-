import InfrastructureStatus from "../components/InfrastructureStatus";
import EventDetails from "../components/EventDetails";
import LiveTrafficChart from "../components/LiveTrafficChart";
import { useState } from "react";

import {
  Activity,
  Network,
  ShieldAlert,
  Radio,
  Search,
  RefreshCw
} from "lucide-react";

const events = [
  {
    id: "EVT-001",
    source: "192.168.1.105",
    destination: "10.0.0.24",
    type: "Unusual communication frequency",
    severity: "High",
    time: "11:24:15"
  },
  {
    id: "EVT-002",
    source: "192.168.1.118",
    destination: "10.0.0.31",
    type: "Abnormal traffic volume",
    severity: "Medium",
    time: "11:22:42"
  },
  {
    id: "EVT-003",
    source: "192.168.1.203",
    destination: "10.0.0.19",
    type: "Unknown communication pattern",
    severity: "Critical",
    time: "11:20:09"
  },
  {
    id: "EVT-004",
    source: "192.168.1.145",
    destination: "10.0.0.12",
    type: "Repeated connection attempts",
    severity: "Low",
    time: "11:18:33"
  },
  {
    id: "EVT-005",
    source: "192.168.1.110",
    destination: "10.0.0.42",
    type: "Unusual data transfer",
    severity: "High",
    time: "11:15:20"
  }
];

function LiveMonitor() {
  const [filter, setFilter] = useState("All");
const [selectedEvent, setSelectedEvent] = useState(null);
  const filteredEvents =
    filter === "All"
      ? events
      : events.filter((event) => event.severity === filter);

  return (
    <div className="overview-page">

      <div className="page-heading">
        <div>
          <h1>Live Network Monitor</h1>
          <p>
            Monitor network activity, communication events
            and suspicious behaviour across your organization.
          </p>
        </div>

        <div className="last-updated">
          <span className="status-dot"></span>
          Demonstration mode
        </div>
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Network Flows</span>
            <Network size={20} />
          </div>
          <div className="stat-value">2,480</div>
          <div className="stat-description">
            Illustrative flow count
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Suspicious Events</span>
            <ShieldAlert size={20} />
          </div>
          <div className="stat-value">12</div>
          <div className="stat-description">
            Sample security events
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Local Agent</span>
            <Activity size={20} />
          </div>
          <div className="stat-value">Online</div>
          <div className="stat-description">
            Simulated agent status
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Telemetry</span>
            <Radio size={20} />
          </div>
          <div className="stat-value">Ready</div>
          <div className="stat-description">
            Backend not connected
          </div>
        </div>

      </div>
<div className="dashboard-main-grid">
  <LiveTrafficChart />
</div>
<InfrastructureStatus />
      <div className="threat-table-card">

        <div className="table-header">
          <div>
            <h3>Network Security Events</h3>
            <p>Illustrative event records for interface testing</p>
          </div>

          <button className="view-all-button">
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>

        <div className="monitor-filters">

          <div className="monitor-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search events (coming soon)"
              disabled
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All severities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

        </div>

        <div className="table-wrapper">
          <table className="threat-table">

            <thead>
              <tr>
                <th>Event ID</th>
                <th>Source</th>
                <th>Destination</th>
                <th>Event Type</th>
                <th>Severity</th>
                <th>Time</th>
              </tr>
            </thead>

            <tbody>
              {filteredEvents.map((event) => (
                <tr
  key={event.id}
  onClick={() => setSelectedEvent(event)}
  style={{ cursor: "pointer" }}
>
                  <td className="event-id">{event.id}</td>
                  <td>{event.source}</td>
                  <td>{event.destination}</td>
                  <td>{event.type}</td>
                  <td>
                    <span
                      className={`severity-badge ${event.severity.toLowerCase()}`}
                    >
                      {event.severity}
                    </span>
                  </td>
                  <td>{event.time}</td>
                </tr>
              ))}
            </tbody>

          </table>

          {filteredEvents.length === 0 && (
            <p className="stat-description">
              No events found for this severity.
            </p>
          )}
        </div>

      </div>
{selectedEvent && (
        <EventDetails
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}
      <p className="demo-disclaimer">
        Demonstration interface only. Network flows, events and agent
        status are sample values. Real telemetry and detection will
        be connected through the PRISM-IDS backend.
      </p>

    </div>
  );
}

export default LiveMonitor;
