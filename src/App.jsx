
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Overview from "./pages/Overview";
import LiveMonitor from "./pages/LiveMonitor";
import Connections from "./pages/Connections";
import GraphIntelligence from "./pages/GraphIntelligence";
import Federation from "./pages/Federation";
import PrivacyCenter from "./pages/PrivacyCenter";
import ThreatLab from "./pages/ThreatLab";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Login from "./pages/Login";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [username, setUsername] = useState(
    () => sessionStorage.getItem("prism-session-username") ?? "",
  );
  const [isAuthenticated, setIsAuthenticated] = useState(
    () =>
      sessionStorage.getItem("prism-authenticated") === "true" &&
      Boolean(localStorage.getItem("prism-local-account")),
  );

  const handleLogin = (signedInUsername) => {
    sessionStorage.setItem("prism-authenticated", "true");
    sessionStorage.setItem("prism-session-username", signedInUsername);
    setUsername(signedInUsername);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("prism-authenticated");
    sessionStorage.removeItem("prism-session-username");
    setUsername("");
    setIsAuthenticated(false);
  };

  const renderPage = () => {
    switch (activePage) {
      case "Overview":
        return <Overview />;

      case "Live Monitor":
        return <LiveMonitor />;

      case "Connections":
        return <Connections />;

      case "Graph Intelligence":
        return <GraphIntelligence />;

      case "Federation":
        return <Federation />;

      case "Privacy Center":
        return <PrivacyCenter />;

      case "Threat Lab":
        return <ThreatLab />;

      case "Reports":
        return <Reports />;

      case "Settings":
        return <Settings />;

      default:
        return <Overview />;
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        <Topbar username={username} onLogout={handleLogout} />

        <div className="page-content">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default App;
