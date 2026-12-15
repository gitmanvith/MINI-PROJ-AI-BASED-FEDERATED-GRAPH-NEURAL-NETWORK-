
import { useState } from "react";
import {
  FlaskConical,
  ShieldAlert,
  Activity,
  CheckCircle,
  Clock,
  Search,
  Filter,
  Play,
  FileText,
  TrendingUp,
  Info,
  X
} from "lucide-react";

const scenarios = [
  {
    id: "LAB-001",
    name: "Unusual Traffic Pattern",
    category: "Traffic Anomaly",
    description:
      "A simulated scenario involving network traffic that differs from the established baseline.",
    severity: "High",
    status: "Completed",
    confidence: 96,
    date: "2026-12-15",
    result: "Anomaly detected",
    recommendation:
      "Review the affected traffic records and compare them with the normal network baseline."
  },
  {
    id: "LAB-002",
    name: "Unexpected Connection Behaviour",
    category: "Connection Analysis",
    description:
      "A simulated scenario that evaluates whether unusual connection relationships are identified.",
    severity: "Medium",
    status: "Completed",
    confidence: 88,
    date: "2026-12-14",
    result: "Suspicious pattern detected",
    recommendation:
      "Review the related graph nodes and validate the event using trusted network records."
  },
  {
    id: "LAB-003",
    name: "Device Behaviour Variation",
    category: "Device Monitoring",
    description:
      "A test scenario for identifying changes in a device's normal communication behaviour.",
    severity: "Low",
    status: "Completed",
    confidence: 82,
    date: "2026-12-13",
    result: "Within expected range",
    recommendation:
      "Continue monitoring and compare future observations against the device baseline."
  },
  {
    id: "LAB-004",
    name: "Graph Relationship Anomaly",
    category: "Graph Intelligence",
    description:
      "A simulated evaluation of unusual relationships between network entities.",
    severity: "High",
    status: "Pending",
    confidence: null,
    date: "2026-12-15",
    result: "Awaiting evaluation",
    recommendation:
      "Run the evaluation after connecting the graph analysis backend."
  },
  {
    id: "LAB-005",
    name: "Federated Model Evaluation",
    category: "Model Evaluation",
    description:
      "A demonstration scenario for reviewing model evaluation results across participating nodes.",
    severity: "Medium",
    status: "Completed",
    confidence: 91,
    date: "2026-12-12",
    result: "Evaluation completed",
    recommendation:
      "Compare local and global model evaluation metrics before accepting model updates."
  }
];

const metrics = [
  { label: "Detection Accuracy", value: "94.8%", note: "Demo metric" },
  { label: "Precision", value: "92.5%", note: "Demo metric" },
  { label: "Recall", value: "91.7%", note: "Demo metric" },
  { label: "F1 Score", value: "92.1%", note: "Demo metric" }
];

function ThreatLab() {
  const [searchTerm, setSearchTerm] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [showEvaluation, setShowEvaluation] = useState(false);

  const filteredScenarios = scenarios.filter((scenario) => {
    const matchesSearch =
      scenario.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      scenario.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      scenario.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSeverity =
      severityFilter === "All" ||
      scenario.severity === severityFilter;

    const matchesStatus =
      statusFilter === "All" ||
      scenario.status === statusFilter;

    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const severityColor = (severity) => {
    if (severity === "High") return "#dc2626";
    if (severity === "Medium") return "#d97706";
    return "#16a34a";
  };

  const statusColor = (status) => {
    return status === "Completed" ? "#15803d" : "#b45309";
  };

  const cardStyle = {
    background: "#ffffff",
    border: "1px solid #e5eaf1",
    borderRadius: "12px",
    padding: "20px"
  };

  const buttonStyle = {
    border: "1px solid #dbe3ed",
    background: "#ffffff",
    color: "#334155",
    borderRadius: "7px",
    padding: "9px 13px",
    fontSize: "12px",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: "7px"
  };

  return (
    <div style={{ paddingBottom: "30px" }}>
      {/* Page heading */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "24px"
        }}
      >
        <div>
          <h1 style={{ color: "#172b4d", fontSize: "25px", margin: 0 }}>
            Threat Lab
          </h1>
          <p style={{ color: "#8491a5", fontSize: "13px", marginTop: "7px" }}>
            Review simulated security scenarios and detection performance.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "9px 13px",
            background: "#eff6ff",
            color: "#2563eb",
            borderRadius: "8px",
            fontSize: "12px"
          }}
        >
          <FlaskConical size={16} />
          Simulation Workspace
        </div>
      </div>

      {/* Demo notice */}
      <div
        style={{
          ...cardStyle,
          background: "#eff6ff",
          borderColor: "#bfdbfe",
          display: "flex",
          gap: "12px",
          alignItems: "flex-start",
          marginBottom: "22px"
        }}
      >
        <Info size={19} color="#2563eb" />
        <div>
          <strong style={{ color: "#1e40af", fontSize: "13px" }}>
            Demonstration data
          </strong>
          <p style={{ color: "#526782", fontSize: "12px", margin: "5px 0 0" }}>
            All scenarios and evaluation metrics on this page are illustrative.
            No real network activity is generated or tested. The evaluation
            controls are frontend-only.
          </p>
        </div>
      </div>

      {/* Summary cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          gap: "16px",
          marginBottom: "24px"
        }}
      >
        <SummaryCard
          icon={<FlaskConical size={20} />}
          label="Total Scenarios"
          value={scenarios.length}
          color="#2563eb"
        />

        <SummaryCard
          icon={<CheckCircle size={20} />}
          label="Completed"
          value={scenarios.filter((s) => s.status === "Completed").length}
          color="#16a34a"
        />

        <SummaryCard
          icon={<Clock size={20} />}
          label="Pending"
          value={scenarios.filter((s) => s.status === "Pending").length}
          color="#d97706"
        />

        <SummaryCard
          icon={<ShieldAlert size={20} />}
          label="High Severity"
          value={scenarios.filter((s) => s.severity === "High").length}
          color="#dc2626"
        />
      </div>

      {/* Model evaluation */}
      <section style={{ ...cardStyle, marginBottom: "24px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "20px"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <TrendingUp size={20} color="#2563eb" />
            <h3 style={{ color: "#172b4d", fontSize: "16px", margin: 0 }}>
              Model Evaluation
            </h3>
          </div>

          <button
            style={buttonStyle}
            onClick={() => setShowEvaluation(!showEvaluation)}
          >
            <Activity size={15} />
            {showEvaluation ? "Hide Metrics" : "View Metrics"}
          </button>
        </div>

        {showEvaluation && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "14px"
            }}
          >
            {metrics.map((metric) => (
              <div
                key={metric.label}
                style={{
                  background: "#f8fafc",
                  padding: "17px",
                  borderRadius: "9px",
                  border: "1px solid #edf0f5"
                }}
              >
                <p style={{ color: "#8491a5", fontSize: "12px", margin: 0 }}>
                  {metric.label}
                </p>
                <h2 style={{ color: "#172b4d", margin: "9px 0 5px" }}>
                  {metric.value}
                </h2>
                <span style={{ color: "#94a3b8", fontSize: "11px" }}>
                  {metric.note}
                </span>
              </div>
            ))}
          </div>
        )}

        {!showEvaluation && (
          <p style={{ color: "#8491a5", fontSize: "12px", margin: 0 }}>
            Open the evaluation panel to view the illustrative model metrics.
          </p>
        )}
      </section>

      {/* Scenario list */}
      <section style={cardStyle}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "15px",
            marginBottom: "20px"
          }}
        >
          <div>
            <h3 style={{ color: "#172b4d", fontSize: "16px", margin: 0 }}>
              Test Scenarios
            </h3>
            <p style={{ color: "#8491a5", fontSize: "12px", margin: "6px 0 0" }}>
              Browse and inspect the available demonstration scenarios.
            </p>
          </div>
          <span style={{ color: "#8491a5", fontSize: "12px" }}>
            {filteredScenarios.length} results
          </span>
        </div>

        {/* Search and filters */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginBottom: "20px"
          }}
        >
          <div style={{ position: "relative", flex: "1", minWidth: "180px" }}>
            <Search
              size={16}
              color="#94a3b8"
              style={{
                position: "absolute",
                left: "11px",
                top: "11px"
              }}
            />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search scenarios..."
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "10px 12px 10px 35px",
                border: "1px solid #dbe3ed",
                borderRadius: "7px",
                fontSize: "12px"
              }}
            />
          </div>

          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            style={buttonStyle}
          >
            <option value="All">All Severities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={buttonStyle}
          >
            <option value="All">All Statuses</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        {/* Scenario cards */}
        <div style={{ display: "grid", gap: "13px" }}>
          {filteredScenarios.map((scenario) => (
            <div
              key={scenario.id}
              style={{
                border: "1px solid #edf0f5",
                borderRadius: "9px",
                padding: "17px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "15px",
                flexWrap: "wrap"
              }}
            >
              <div style={{ flex: 1, minWidth: "190px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginBottom: "7px"
                  }}
                >
                  <strong style={{ color: "#26364d", fontSize: "14px" }}>
                    {scenario.name}
                  </strong>

                  <span
                    style={{
                      fontSize: "10px",
                      color: severityColor(scenario.severity),
                      background: `${severityColor(scenario.severity)}15`,
                      padding: "4px 8px",
                      borderRadius: "20px"
                    }}
                  >
                    {scenario.severity}
                  </span>
                </div>

                <p style={{ color: "#8491a5", fontSize: "11px", margin: 0 }}>
                  {scenario.id} · {scenario.category} · {scenario.date}
                </p>

                <p
                  style={{
                    color: "#64748b",
                    fontSize: "12px",
                    margin: "8px 0 0"
                  }}
                >
                  {scenario.description}
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  flexWrap: "wrap"
                }}
              >
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      color: "#172b4d",
                      fontSize: "16px",
                      fontWeight: "700"
                    }}
                  >
                    {scenario.confidence === null
                      ? "—"
                      : `${scenario.confidence}%`}
                  </div>
                  <span style={{ color: "#94a3b8", fontSize: "10px" }}>
                    Confidence
                  </span>
                </div>

                <span
                  style={{
                    color: statusColor(scenario.status),
                    background: `${statusColor(scenario.status)}15`,
                    padding: "6px 9px",
                    borderRadius: "20px",
                    fontSize: "10px"
                  }}
                >
                  {scenario.status}
                </span>

                <button
                  style={{
                    ...buttonStyle,
                    color: "#2563eb",
                    borderColor: "#bfdbfe"
                  }}
                  onClick={() => setSelectedScenario(scenario)}
                >
                  <FileText size={14} />
                  Details
                </button>
              </div>
            </div>
          ))}

          {filteredScenarios.length === 0 && (
            <div
              style={{
                padding: "35px 15px",
                textAlign: "center",
                color: "#8491a5"
              }}
            >
              <Filter size={25} />
              <p style={{ fontSize: "13px" }}>
                No scenarios match your search or filters.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Scenario details modal */}
      {selectedScenario && (
        <div
          onClick={() => setSelectedScenario(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.45)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "20px",
            zIndex: 1000
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#ffffff",
              borderRadius: "12px",
              padding: "25px",
              width: "100%",
              maxWidth: "520px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.15)"
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
                marginBottom: "20px"
              }}
            >
              <h3 style={{ color: "#172b4d", margin: 0 }}>
                Scenario Details
              </h3>
              <button
                onClick={() => setSelectedScenario(null)}
                style={{
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  color: "#64748b"
                }}
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <h2 style={{ color: "#26364d", fontSize: "18px" }}>
              {selectedScenario.name}
            </h2>

            <p style={{ color: "#8491a5", fontSize: "12px" }}>
              {selectedScenario.id} · {selectedScenario.category}
            </p>

            <div
              style={{
                background: "#f8fafc",
                borderRadius: "8px",
                padding: "15px",
                marginTop: "15px"
              }}
            >
              <p style={{ color: "#526782", fontSize: "12px" }}>
                <strong>Result:</strong> {selectedScenario.result}
              </p>
              <p style={{ color: "#526782", fontSize: "12px" }}>
                <strong>Status:</strong> {selectedScenario.status}
              </p>
              <p style={{ color: "#526782", fontSize: "12px" }}>
                <strong>Confidence:</strong>{" "}
                {selectedScenario.confidence === null
                  ? "Not evaluated"
                  : `${selectedScenario.confidence}%`}
              </p>
            </div>

            <div style={{ marginTop: "18px" }}>
              <strong style={{ color: "#26364d", fontSize: "13px" }}>
                Suggested Review
              </strong>
              <p
                style={{
                  color: "#64748b",
                  fontSize: "12px",
                  lineHeight: "1.7"
                }}
              >
                {selectedScenario.recommendation}
              </p>
            </div>

            <button
              onClick={() => setSelectedScenario(null)}
              style={{
                ...buttonStyle,
                background: "#2563eb",
                color: "#ffffff",
                border: "none",
                marginTop: "10px"
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <p
        style={{
          textAlign: "center",
          color: "#94a3b8",
          fontSize: "11px",
          marginTop: "22px"
        }}
      >
        PRISM-IDS · Threat Lab · Demonstration Module
      </p>
    </div>
  );
}

function SummaryCard({ icon, label, value, color }) {
  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e5eaf1",
        borderRadius: "11px",
        padding: "19px"
      }}
    >
      <div
        style={{
          width: "38px",
          height: "38px",
          borderRadius: "9px",
          background: `${color}15`,
          color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "13px"
        }}
      >
        {icon}
      </div>
      <h2 style={{ color: "#172b4d", margin: "0 0 5px", fontSize: "23px" }}>
        {value}
      </h2>
      <p style={{ color: "#8491a5", fontSize: "12px", margin: 0 }}>
        {label}
      </p>
    </div>
  );
}

export default ThreatLab;
