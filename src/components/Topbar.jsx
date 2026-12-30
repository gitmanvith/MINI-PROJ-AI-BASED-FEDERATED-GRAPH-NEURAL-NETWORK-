
import {
  Search,
  Bell,
  LogOut,
  ShieldCheck,
} from "lucide-react";

function Topbar({ username, onLogout }) {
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
            <strong>{username}</strong>
            <span>Local account</span>
          </div>
        </div>

        <button className="icon-button" aria-label="Sign out" onClick={onLogout} title="Sign out">
          <LogOut size={18} />
        </button>
      </div>

    </header>
  );
}

export default Topbar;
