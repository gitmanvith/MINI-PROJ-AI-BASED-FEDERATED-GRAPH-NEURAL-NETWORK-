
import {
  Network,
  ShieldAlert,
  GitBranch,
  Activity
} from "lucide-react";

import StatCard from "../components/StatCard";
import TrafficChart from "../components/TrafficChart";
import ThreatTable from "../components/ThreatTable";

function Overview() {
  return (
    <div className="overview-page">

      <div className="page-heading">
        <div>
          <h1>Security Overview</h1>
          <p>
            Monitor your organization's network security
            and federated intelligence.
          </p>
        </div>

        <div className="last-updated">
          <span className="status-dot"></span>
          Sample dashboard data
        </div>
      </div>

      <div className="stats-grid">

        <StatCard
          title="Network Nodes"
          value="2,480"
          change="+12%"
          description="vs previous period"
          icon={Network}
          color="blue"
        />

        <StatCard
          title="Active Threats"
          value="12"
          change="+3"
          description="illustrative events"
          icon={ShieldAlert}
          color="red"
        />

        <StatCard
          title="Federated Clients"
          value="3 / 3"
          change="100%"
          description="sample participants"
          icon={GitBranch}
          color="green"
        />

        <StatCard
          title="System Health"
          value="98.6%"
          change="Stable"
          description="illustrative metric"
          icon={Activity}
          color="purple"
        />

      </div>

      <div className="dashboard-main-grid">
        <TrafficChart />
      </div>

      <div className="dashboard-bottom-grid">
        <ThreatTable />
      </div>

      <p className="demo-disclaimer">
        Demonstration interface: all displayed metrics, traffic
        values and security events are sample data.
        No live network monitoring or threat detection is active yet.
      </p>

    </div>
  );
}

export default Overview;
