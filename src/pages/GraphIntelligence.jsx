
import { Network, ShieldAlert, Activity, Server } from "lucide-react";
import NetworkGraph from "../components/NetworkGraph";
function GraphIntelligence() {
  return (
    <div className="page-container">

      <div className="page-heading">
        <div>
          <h2>Graph Intelligence</h2>
          <p>
            Understand network relationships and identify
            suspicious communication patterns.
          </p>
        </div>
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <Network size={24} />
          <h3>Network Nodes</h3>
          <h2>128</h2>
          <p>Devices represented in the graph</p>
        </div>

        <div className="stat-card">
          <Activity size={24} />
          <h3>Active Connections</h3>
          <h2>342</h2>
          <p>Illustrative communication links</p>
        </div>

        <div className="stat-card">
          <ShieldAlert size={24} />
          <h3>Suspicious Nodes</h3>
          <h2>07</h2>
          <p>Nodes requiring investigation</p>
        </div>

        <div className="stat-card">
          <Server size={24} />
          <h3>Organization Gateways</h3>
          <h2>04</h2>
          <p>Illustrative participating gateways</p>
        </div>

      </div>

      <div className="threat-table-card">
        <div className="table-header">
          <div>
            <h3>Network Relationship Graph</h3>
            <p>
              Visual representation of device communication
              relationships.
            </p>
          </div>
        </div>

        <NetworkGraph />
      </div>

      <p className="demo-disclaimer">
        All displayed statistics are illustrative demo values.
        No live network graph or backend detection is connected.
      </p>

    </div>
  );
}

export default GraphIntelligence;
