
import { useState } from "react";

import InfrastructureStatus from "../components/InfrastructureStatus";
import EventDetails from "../components/EventDetails";
import LiveTrafficChart from "../components/LiveTrafficChart";
import useNetworkData from "../hooks/useNetworkData";

import {
  Activity,
  Network,
  ShieldAlert,
  Radio,
  Search,
  RefreshCw
} from "lucide-react";

function LiveMonitor() {
  const [filter, setFilter] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState(null);

  const { events, loading, error, refreshEvents } = useNetworkData();

  const filteredEvents =
    filter === "All"
      ? events
      : events.filter((event) => event.severity === filter);

  const suspiciousCount = events.filter(
    (event) => event.status !== "Resolved"
  ).length;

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
          {error ? "Backend disconnected" : "Backend connected"}
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Network Flows</span>
            <Network size={20} />
          </div>
          <div className="stat-value">2,480</div>
          <div className="stat-description">Illustrative flow count</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Suspicious Events</span>
            <ShieldAlert size={20} />
          </div>
          <div className="stat-value">{suspiciousCount}</div>
          <div className="stat-description">Retrieved from backend</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Local Agent</span>
            <Activity size={20} />
          </div>
          <div className="stat-value">Online</div>
          <div className="stat-description">Simulated agent status</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Telemetry</span>
            <Radio size={20} />
          </div>
          <div className="stat-value">
            {loading ? "Loading" : error ? "Offline" : "Connected"}
          </div>
          <div className="stat-description">Security events API</div>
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
            <p>Security events retrieved from PRISM-IDS backend</p>
          </div>

          <button
            className="view-all-button"
            onClick={refreshEvents}
            disabled={loading}
          >
            <RefreshCw size={15} />
            {loading ? "Refreshing..." : "Refresh"}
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

        {error && (
          <p className="stat-description">
            Unable to retrieve events: {error}
          </p>
        )}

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

          {!loading && !error && filteredEvents.length === 0 && (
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
        Security events are retrieved from the backend.
        Network flow metrics, traffic charts and agent status
        may still contain demonstration data.
      </p>
    </div>
  );
}

export default LiveMonitor;
