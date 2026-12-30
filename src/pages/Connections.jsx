import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  Cable,
  Bluetooth,
  CircleCheck,
  Clock3,
  Laptop,
  Plug,
  Plus,
  RefreshCw,
  Router,
  Server,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import {
  checkBackendHealth,
  getConnections,
  registerDevice,
} from "../services/api";
import {
  connectBluetoothDevice,
  subscribeToBluetoothStatus,
} from "../services/bluetooth";
import "./Connections.css";

const DEVICE_TYPES = ["Desktop", "Laptop", "Server", "Mobile", "IoT", "Other"];

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function deviceIcon(type) {
  if (type === "Bluetooth") return Bluetooth;
  if (type === "Server") return Server;
  if (type === "Mobile") return Smartphone;
  if (type === "IoT") return Router;
  return Laptop;
}

function NetworkTopology({ devices, edges }) {
  const positionedDevices = useMemo(
    () =>
      devices.map((device, index) => {
        const angle = (2 * Math.PI * index) / Math.max(devices.length, 1) - Math.PI / 2;
        return {
          ...device,
          x: 450 + 330 * Math.cos(angle),
          y: 220 + 160 * Math.sin(angle),
        };
      }),
    [devices],
  );
  const deviceByAddress = new Map(
    positionedDevices.map((device) => [device.address, device]),
  );

  if (devices.length === 0) {
    return (
      <div className="connection-empty-graph">
        <div><Cable size={25} /></div>
        <strong>No connected systems yet</strong>
        <span>Register devices or send telemetry to map network relationships.</span>
      </div>
    );
  }

  return (
    <div className="topology-scroll">
      <svg className="connection-topology" viewBox="0 0 900 440" role="img" aria-label="Device connection topology">
        <defs>
          <marker id="connection-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L7,3 z" fill="#91a2ba" />
          </marker>
        </defs>
        {edges.map((edge) => {
          const source = deviceByAddress.get(edge.source);
          const target = deviceByAddress.get(edge.target);
          if (!source || !target) return null;
          const stroke = source.risk === "High" || source.risk === "Medium"
            ? "#ef6b62"
            : "#91a2ba";
          return (
            <g key={`${edge.source}-${edge.target}-${edge.protocol}`}>
              <line
                x1={source.x}
                y1={source.y}
                x2={target.x}
                y2={target.y}
                className="topology-edge"
                stroke={stroke}
                markerEnd="url(#connection-arrow)"
              />
              <text
                x={(source.x + target.x) / 2}
                y={(source.y + target.y) / 2 - 7}
                className="topology-edge-label"
                textAnchor="middle"
              >
                {edge.connections} {edge.protocol}
              </text>
            </g>
          );
        })}
        {positionedDevices.map((device) => {
          const Icon = deviceIcon(device.device_type);
          const statusClass = device.risk !== "Normal"
            ? "risk"
            : device.status.toLowerCase();
          return (
            <g className="topology-node" key={device.id}>
              <circle
                cx={device.x}
                cy={device.y}
                r="29"
                className={`topology-node-ring ${statusClass}`}
              />
              <foreignObject x={device.x - 12} y={device.y - 12} width="24" height="24">
                <Icon size={22} />
              </foreignObject>
              <text x={device.x} y={device.y + 49} textAnchor="middle" className="topology-node-name">
                {device.name.length > 19 ? `${device.name.slice(0, 17)}…` : device.name}
              </text>
              <text x={device.x} y={device.y + 64} textAnchor="middle" className="topology-node-address">
                {device.address}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Connections() {
  const [snapshot, setSnapshot] = useState({
    devices: [],
    edges: [],
    alerts: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isBackendConnected, setIsBackendConnected] = useState(false);
  const [isConnectingBackend, setIsConnectingBackend] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [bluetoothError, setBluetoothError] = useState("");
  const [bluetoothNotice, setBluetoothNotice] = useState("");
  const [form, setForm] = useState({
    name: "",
    address: "",
    device_type: "Desktop",
  });

  const refresh = useCallback(async () => {
    try {
      const data = await getConnections();
      setSnapshot(data);
      setError("");
      setIsBackendConnected(true);
    } catch (refreshError) {
      setError(refreshError.message);
      setIsBackendConnected(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const loadConnections = async () => {
      try {
        const data = await getConnections();
        if (active) {
          setSnapshot(data);
          setError("");
          setIsBackendConnected(true);
        }
      } catch (refreshError) {
        if (active) {
          setError(refreshError.message);
          setIsBackendConnected(false);
        }
      } finally {
        if (active) setIsLoading(false);
      }
    };

    loadConnections();
    const interval = window.setInterval(loadConnections, 5000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => subscribeToBluetoothStatus(setBluetoothNotice), []);

  const onlineCount = snapshot.devices.filter((device) => device.status === "Online").length;
  const registeredCount = snapshot.devices.filter((device) => device.registered).length;
  const threatCount = snapshot.alerts.length;

  const handleRegister = async (event) => {
    event.preventDefault();
    setFormError("");
    setIsSubmitting(true);
    try {
      await registerDevice(form);
      setForm({ name: "", address: "", device_type: "Desktop" });
      setIsFormOpen(false);
      await refresh();
    } catch (registrationError) {
      setFormError(registrationError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBluetoothConnect = async () => {
    setBluetoothError("");
    setIsSubmitting(true);
    try {
      await connectBluetoothDevice();
      setIsFormOpen(false);
      await refresh();
    } catch (connectionError) {
      setBluetoothError(connectionError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConnectBackend = async () => {
    setIsConnectingBackend(true);
    setError("");
    try {
      const health = await checkBackendHealth();
      if (health.status !== "operational") {
        throw new Error("The PRISM backend did not report operational status.");
      }
      const data = await getConnections();
      setSnapshot(data);
      setIsBackendConnected(true);
      setError("");
    } catch (connectionError) {
      setIsBackendConnected(false);
      setError(connectionError.message);
    } finally {
      setIsConnectingBackend(false);
      setIsLoading(false);
    }
  };

  return (
    <div className="connections-page">
      <div className="page-heading">
        <div>
          <h1>Connections</h1>
          <p>Connected devices, observed network paths, and activity-based threat signals.</p>
        </div>
        <div className="connections-heading-actions">
          <span className={`connections-api-status ${isBackendConnected ? "connected" : "disconnected"}`}>
            <span />
            {isBackendConnected ? "Backend connected" : "Backend not connected"}
          </span>
          <button
            className="connection-backend-button"
            onClick={handleConnectBackend}
            disabled={isConnectingBackend}
          >
            <Plug size={15} />
            {isConnectingBackend
              ? "Connecting..."
              : isBackendConnected
                ? "Reconnect backend"
                : "Connect backend"}
          </button>
          <button
            className="connection-bluetooth-button"
            onClick={handleBluetoothConnect}
            disabled={isSubmitting}
          >
            <Bluetooth size={16} />
            {isSubmitting ? "Connecting..." : "Bluetooth"}
          </button>
          <button className="connection-add-button" onClick={() => setIsFormOpen((open) => !open)}>
            {isFormOpen ? <X size={16} /> : <Plus size={16} />}
            {isFormOpen ? "Close" : "Add device"}
          </button>
        </div>
      </div>

      {error && (
        <div className="connections-error" role="alert">
          Could not load connection data: {error}. Start the PRISM backend, then choose Connect backend to retry.
        </div>
      )}
      {bluetoothError && (
        <div className="connections-error" role="alert">{bluetoothError}</div>
      )}
      {bluetoothNotice && (
        <div className="connection-bluetooth-notice" role="status">{bluetoothNotice}</div>
      )}

      {isFormOpen && (
        <form className="connection-enroll-card" onSubmit={handleRegister}>
          <div className="connection-enroll-heading">
            <div>
              <h2>Register a device</h2>
              <p>Enroll multiple systems. A device is marked online when it sends a heartbeat or telemetry.</p>
            </div>
          </div>
          <div className="connection-enroll-fields">
            <label>
              Device name
              <input
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                placeholder="e.g. Design workstation"
                maxLength={80}
                required
              />
            </label>
            <label>
              IP address or hostname
              <input
                value={form.address}
                onChange={(event) => setForm({ ...form, address: event.target.value })}
                placeholder="e.g. 192.168.1.25"
                maxLength={100}
                required
              />
            </label>
            <label>
              Device type
              <select
                value={form.device_type}
                onChange={(event) => setForm({ ...form, device_type: event.target.value })}
              >
                {DEVICE_TYPES.map((type) => <option key={type}>{type}</option>)}
              </select>
            </label>
            <button type="submit" className="connection-submit-button" disabled={isSubmitting}>
              {isSubmitting ? "Registering..." : "Register device"}
            </button>
          </div>
          {formError && <p className="connection-form-error" role="alert">{formError}</p>}
        </form>
      )}

      <div className="stats-grid connections-stats-grid">
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Online devices</span>
            <span className="connection-stat-icon green"><CircleCheck size={19} /></span>
          </div>
          <div className="stat-value">{isLoading ? "—" : onlineCount}</div>
          <div className="stat-description">Heartbeat or telemetry seen in the last 2 minutes</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Registered devices</span>
            <span className="connection-stat-icon blue"><Laptop size={19} /></span>
          </div>
          <div className="stat-value">{isLoading ? "—" : registeredCount}</div>
          <div className="stat-description">Enrolled in this PRISM workspace</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Threat signals</span>
            <span className={`connection-stat-icon ${threatCount ? "red" : "purple"}`}>
              <ShieldCheck size={19} />
            </span>
          </div>
          <div className="stat-value">{isLoading ? "—" : threatCount}</div>
          <div className="stat-description">Outbound-volume rules in the last 5 minutes</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-title">Observed links</span>
            <span className="connection-stat-icon purple"><Activity size={19} /></span>
          </div>
          <div className="stat-value">{isLoading ? "—" : snapshot.edges.length}</div>
          <div className="stat-description">Distinct device and system paths in telemetry</div>
        </div>
      </div>

      <div className="connection-main-grid">
        <section className="threat-table-card connection-topology-card">
          <div className="table-header">
            <div>
              <h3>Network topology</h3>
              <p>Systems and links observed from recent telemetry.</p>
            </div>
            <button className="connection-refresh-button" onClick={refresh} disabled={isLoading}>
              <RefreshCw size={14} className={isLoading ? "refresh-spinning" : ""} />
              Refresh
            </button>
          </div>
          <NetworkTopology devices={snapshot.devices} edges={snapshot.edges} />
          <div className="topology-legend">
            <span><i className="legend-dot online" /> Online</span>
            <span><i className="legend-dot pending" /> Pending / offline</span>
            <span><i className="legend-dot risk" /> Threat signal</span>
          </div>
        </section>

        <section className="threat-table-card connection-threats-card">
          <div className="table-header">
            <div>
              <h3>Threat signals</h3>
              <p>Rule-based review cues, not a confirmed compromise.</p>
            </div>
            <AlertTriangle size={18} className="connection-alert-icon" />
          </div>
          {snapshot.alerts.length === 0 ? (
            <div className="connection-no-alerts">
              <ShieldCheck size={22} />
              <strong>No volume signals</strong>
              <span>No source exceeded the 10 MB outbound threshold in the current window.</span>
            </div>
          ) : (
            <div className="connection-alert-list">
              {snapshot.alerts.map((alert) => (
                <article className="connection-alert-item" key={alert.id}>
                  <div className="connection-alert-topline">
                    <span className={`severity-badge ${alert.severity.toLowerCase()}`}>
                      {alert.severity}
                    </span>
                    <span><Clock3 size={13} /> {formatBytes(alert.bytes_sent)}</span>
                  </div>
                  <strong>{alert.type}</strong>
                  <p>{alert.details}</p>
                  <small>Source: {alert.source}</small>
                </article>
              ))}
            </div>
          )}
          <p className="connection-detection-note">
            Rule: outbound volume above 10 MB per source within 5 minutes; high severity starts at 50 MB.
          </p>
        </section>
      </div>

      <section className="threat-table-card connection-devices-card">
        <div className="table-header">
          <div>
            <h3>Connected devices</h3>
            <p>Registered devices and systems observed in recent network telemetry.</p>
          </div>
          <span className="connection-device-count">{snapshot.devices.length} systems</span>
        </div>
        {snapshot.devices.length === 0 ? (
          <div className="connection-empty-devices">
            {isLoading ? "Loading connected systems..." : "No systems have been registered or observed yet."}
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="threat-table">
              <thead>
                <tr>
                  <th>System</th>
                  <th>Address</th>
                  <th>Type</th>
                  <th>Link</th>
                  <th>Connection</th>
                  <th>Risk</th>
                  <th>Last seen</th>
                </tr>
              </thead>
              <tbody>
                {snapshot.devices.map((device) => {
                  const Icon = deviceIcon(device.device_type);
                  return (
                    <tr key={device.id}>
                      <td><span className="connection-device-name"><Icon size={16} />{device.name}</span></td>
                      <td>{device.address}</td>
                      <td>{device.device_type}</td>
                      <td>{device.connection_type ?? "Network"}</td>
                      <td><span className={`connection-status ${device.status.toLowerCase()}`}>{device.status}</span></td>
                      <td>
                        {device.risk === "Normal"
                          ? <span className="connection-risk-normal">Normal</span>
                          : <span className={`severity-badge ${device.risk.toLowerCase()}`}>{device.risk}</span>}
                      </td>
                      <td>{device.last_seen ? new Date(device.last_seen).toLocaleTimeString() : "Awaiting heartbeat"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <p className="demo-disclaimer">
        Only enrolled devices and telemetry observed by your agents are shown. PRISM does not scan or discover devices automatically.
      </p>
    </div>
  );
}

export default Connections;
