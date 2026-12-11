
import {
  Search,
  Bell,
  ChevronDown,
  ShieldCheck
} from "lucide-react";

function Topbar() {
  return (
    <header className="topbar">

      <div className="topbar-left">
        <div className="breadcrumb">
          <span>PRISM-IDS</span>
          <span className="breadcrumb-divider">/</span>
          <strong>Security Operations</strong>
        </div>
      </div>

      <div className="topbar-right">

        <div className="system-status">
          <span className="status-dot"></span>
          <span>System Operational</span>
        </div>

        <button className="icon-button" aria-label="Search">
          <Search size={19} />
        </button>

        <button className="icon-button notification-button" aria-label="Notifications">
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <div className="organization-profile">
          <div className="organization-avatar">
            <ShieldCheck size={19} />
          </div>

          <div className="organization-info">
            <strong>Organization Admin</strong>
            <span>Security Administrator</span>
          </div>

          <ChevronDown size={16} />
        </div>

      </div>

    </header>
  );
}

export default Topbar;
