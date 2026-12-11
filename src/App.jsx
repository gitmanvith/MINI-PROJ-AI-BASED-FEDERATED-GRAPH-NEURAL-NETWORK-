
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Overview from "./pages/Overview";
import LiveMonitor from "./pages/LiveMonitor";
import GraphIntelligence from "./pages/GraphIntelligence";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Overview");

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        <Topbar />

        <div className="page-content">
          {activePage === "Overview" ? (
            <Overview />
          ) : activePage === "Live Monitor" ? (
            <LiveMonitor />
          ) : activePage === "Graph Intelligence" ? (
            <GraphIntelligence />
          ) : (
            <div className="coming-soon">
              <h2>{activePage}</h2>
              <p>
                This module is currently under development.
                It will be integrated into PRISM-IDS soon.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
