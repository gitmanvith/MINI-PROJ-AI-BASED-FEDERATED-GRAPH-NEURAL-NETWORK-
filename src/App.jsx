
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Overview from "./pages/Overview";
import LiveMonitor from "./pages/LiveMonitor";
import GraphIntelligence from "./pages/GraphIntelligence";
import Federation from "./pages/Federation";
import PrivacyCenter from "./pages/PrivacyCenter";
import ThreatLab from "./pages/ThreatLab";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Overview");

  const renderPage = () => {
    switch (activePage) {
      case "Overview":
        return <Overview />;

      case "Live Monitor":
        return <LiveMonitor />;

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

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        <Topbar />

        <div className="page-content">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default App;
