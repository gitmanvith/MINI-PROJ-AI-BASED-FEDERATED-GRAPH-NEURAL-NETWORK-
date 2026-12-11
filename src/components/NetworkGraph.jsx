
import { useState } from "react";

const nodes = [
  { id: "GW-01", x: 400, y: 200, type: "Gateway", risk: "Low" },
  { id: "DEV-01", x: 180, y: 100, type: "Device", risk: "Low" },
  { id: "DEV-02", x: 180, y: 300, type: "Device", risk: "High" },
  { id: "SRV-01", x: 620, y: 100, type: "Server", risk: "Low" },
  { id: "SRV-02", x: 620, y: 300, type: "Server", risk: "Medium" },
  { id: "DEV-03", x: 400, y: 400, type: "Device", risk: "Low" },
];

const edges = [
  ["DEV-01", "GW-01"],
  ["DEV-02", "GW-01"],
  ["GW-01", "SRV-01"],
  ["GW-01", "SRV-02"],
  ["DEV-03", "GW-01"],
  ["DEV-02", "SRV-02"],
];

function NetworkGraph() {
  const [selectedNode, setSelectedNode] = useState(null);

  const getNode = (id) => nodes.find((node) => node.id === id);

  const getNodeColor = (risk) => {
    if (risk === "High") return "#ef4444";
    if (risk === "Medium") return "#f59e0b";
    return "#3b82f6";
  };

  return (
    <div className="threat-table-card" style={{ marginTop: "24px" }}>
      <div className="table-header">
        <div>
          <h3>Interactive Network Relationship Graph</h3>
          <p>Explore communication relationships between devices.</p>
        </div>
      </div>

      <div style={{ padding: "20px", overflowX: "auto" }}>
        <svg
          viewBox="0 0 800 500"
          style={{ width: "100%", minWidth: "500px" }}
        >
          {edges.map(([source, target], index) => {
            const from = getNode(source);
            const to = getNode(target);

            return (
              <line
                key={index}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="#94a3b8"
                strokeWidth="2"
                opacity="0.65"
              />
            );
          })}

          {nodes.map((node) => (
            <g
              key={node.id}
              onClick={() => setSelectedNode(node)}
              style={{ cursor: "pointer" }}
            >
              <circle
                cx={node.x}
                cy={node.y}
                r={selectedNode?.id === node.id ? 32 : 26}
                fill={getNodeColor(node.risk)}
                stroke={selectedNode?.id === node.id ? "#ffffff" : "none"}
                strokeWidth="4"
              />

              <text
                x={node.x}
                y={node.y + 45}
                textAnchor="middle"
                fill="currentColor"
                fontSize="14"
                fontWeight="600"
              >
                {node.id}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div style={{ padding: "0 20px 20px" }}>
        <p>
          <span style={{ color: "#3b82f6" }}>●</span> Low risk
          {"  "}
          <span style={{ color: "#f59e0b" }}>●</span> Medium risk
          {"  "}
          <span style={{ color: "#ef4444" }}>●</span> High risk
        </p>

        {selectedNode && (
          <div style={{
            padding: "16px",
            borderRadius: "8px",
            background: "#eff6ff",
            color: "#1e3a8a",
            marginTop: "12px"
          }}>
            <h3>Selected Device: {selectedNode.id}</h3>
            <p>Device Type: {selectedNode.type}</p>
            <p>Illustrative Risk Level: {selectedNode.risk}</p>
            <button onClick={() => setSelectedNode(null)}>
              Close Details
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default NetworkGraph;
