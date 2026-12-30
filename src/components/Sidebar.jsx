
import {
  LayoutDashboard,
  Activity,
  Network,
  Cable,
  GitBranch,
  ShieldCheck,
  FlaskConical,
  FileBarChart,
  Settings
} from "lucide-react";

const navigationItems = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Live Monitor", icon: Activity },
  { name: "Connections", icon: Cable },
  { name: "Graph Intelligence", icon: Network },
  { name: "Federation", icon: GitBranch },
  { name: "Privacy Center", icon: ShieldCheck },
  { name: "Threat Lab", icon: FlaskConical },
  { name: "Reports", icon: FileBarChart },
  { name: "Settings", icon: Settings }
];

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">

      <div className="brand">
        <div className="brand-icon">P</div>
        <div>
          <h2>PRISM-IDS</h2>
          <span>Network Intelligence</span>
        </div>
      </div>

      <div className="nav-section">
        <p className="nav-heading">WORKSPACE</p>

        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </div>

      <div className="sidebar-footer">
        <span className="status-dot"></span>
        <span>Local deployment</span>
      </div>

    </aside>
  );
}

export default Sidebar;
