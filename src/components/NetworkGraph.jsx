
import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000/api/graph";

function getRisk(score) {
  if (score >= 0.6) return "High";
  if (score >= 0.35) return "Medium";
  return "Low";
}

function getNodeColor(risk) {
  if (risk === "High") return "#ef4444";
  if (risk === "Medium") return "#f59e0b";
  return "#3b82f6";
}

function NetworkGraph() {
  const [graph, setGraph] = useState({ nodes: [], edges: [] });
  const [selectedNode, setSelectedNode] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchGraph = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Unable to fetch network graph");
        }

        const data = await response.json();

        if (active) {
          setGraph(data.graph || { nodes: [], edges: [] });
          setError("");
          setLoading(false);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      }
    };

    fetchGraph();

    const interval = setInterval(fetchGraph, 5000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  const nodes = graph.nodes.map((node, index) => {
    const angle = (2 * Math.PI * index) / Math.max(graph.nodes.length, 1);
    const risk = getRisk(Number(node.risk) || 0);

    return {
      ...node,
      risk,
      x: 400 + 300 * Math.cos(angle),
      y: 250 + 180 * Math.sin(angle),
    };
  });

  const getNode = (id) => nodes.find((node) => node.id === id);

  if (loading) {
    return <div className="threat-table-card">Loading network graph...</div>;
  }

  return (
    <div className="threat-table-card" style={{ marginTop: "24px" }}>
      <div className="table-header">
        <div>
          <h3>Interactive Network Relationship Graph</h3>
          <p>Communication relationships retrieved from PRISM-IDS backend.</p>
        </div>
      </div>

      {error && (
        <p style={{ color: "#ef4444", padding: "12px 20px" }}>
          Backend connection error: {error}
        </p>
      )}

      <div style={{ padding: "20px", overflowX: "auto" }}>
        <svg
          viewBox="0 0 800 500"
          style={{ width: "100%", minWidth: "500px" }}
        >
          {graph.edges.map((edge, index) => {
            const from = getNode(edge.source);
            const to = getNode(edge.target);

            if (!from || !to) return null;

            return (
              <line
                key={index}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="#94a3b8"
                strokeWidth={Math.max(1.5, edge.weight || 1)}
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
                r={selectedNode?.id === node.id ? 31 : 25}
                fill={getNodeColor(node.risk)}
                stroke={selectedNode?.id === node.id ? "#ffffff" : "none"}
                strokeWidth="4"
              />

              <text
                x={node.x}
                y={node.y + 43}
                textAnchor="middle"
                fill="currentColor"
                fontSize="12"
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
          <span style={{ color: "#3b82f6" }}>●</span> Low risk{"  "}
          <span style={{ color: "#f59e0b" }}>●</span> Medium risk{"  "}
          <span style={{ color: "#ef4444" }}>●</span> High risk
        </p>

        <p>
          **Network Nodes:** {nodes.length} {" | "}
          **Communication Edges:** {graph.edges.length}
        </p>

        <p style={{ fontSize: "12px", color: "#64748b" }}>
          Graph refreshes automatically every 5 seconds.
        </p>

        {selectedNode && (
          <div
            style={{
              padding: "16px",
              borderRadius: "8px",
              background: "#eff6ff",
              color: "#1e3a8a",
              marginTop: "12px",
            }}
          >
            <h3>Selected Device: {selectedNode.id}</h3>
            <p>Risk Level: {selectedNode.risk}</p>
            <p>Risk Score: {Number(selectedNode.risk === "High" ? 0.6 : selectedNode.risk === "Medium" ? 0.35 : 0).toFixed(2)} or higher threshold</p>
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
