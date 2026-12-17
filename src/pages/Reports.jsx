
import { useEffect, useMemo, useState } from "react";

import {
  FileBarChart,
  Download,
  ShieldAlert,
  Activity,
  Network,
  Search,
  Filter,
  Eye,
  CheckCircle2,
  AlertTriangle,
  FileText,
  TrendingUp,
  X,
  RefreshCw
} from "lucide-react";

const API_URL = "http://127.0.0.1:8000";

function Reports() {
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [reportType, setReportType] = useState("All");
  const [selectedReport, setSelectedReport] = useState(null);

  // Fetch actual security events from backend
  const fetchReports = async () => {
    try {
      const response = await fetch(`${API_URL}/api/events?limit=100`);

      if (!response.ok) {
        throw new Error("Unable to retrieve security events.");
      }

      const events = await response.json();

      const reports = events.map((event) => ({
        id: event.id,
        title: `${event.type}: ${event.source} → ${event.destination}`,
        category: "Threat Analysis",
        date: event.time,
        severity: event.severity,
        events: 1,
        status: event.status,
        source: event.source,
        destination: event.destination
      }));

      setReportData(reports);
      setError("");
    } catch (err) {
      setError(err.message || "Backend connection failed.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();

    const interval = setInterval(fetchReports, 5000);

    return () => clearInterval(interval);
  }, []);

  // Search and filtering
  const filteredReports = useMemo(() => {
    return reportData.filter((report) => {
      const matchesSearch =
        report.title.toLowerCase().includes(search.toLowerCase()) ||
        String(report.id).toLowerCase().includes(search.toLowerCase()) ||
        report.source.toLowerCase().includes(search.toLowerCase()) ||
        report.destination.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || report.category === category;

      const matchesSeverity =
        reportType === "All" || report.severity === reportType;

      return matchesSearch && matchesCategory && matchesSeverity;
    });
  }, [reportData, search, category, reportType]);

  // Statistics
  const completedCount = reportData.filter(
    (report) => report.status === "Resolved"
  ).length;

  const reviewCount = reportData.filter(
    (report) =>
      report.status !== "Resolved" &&
      report.status !== "Open"
  ).length;

  const criticalCount = reportData.filter(
    (report) => report.severity === "Critical"
  ).length;

  const totalEvents = reportData.length;

  // Severity styling
  const severityStyle = (severity) => ({
    display: "inline-block",
    padding: "5px 9px",
    borderRadius: "5px",
    fontSize: "10px",
    fontWeight: "600",
    background:
      severity === "Critical"
        ? "#FEE2E2"
        : severity === "High"
        ? "#FFF0E6"
        : severity === "Medium"
        ? "#FEF9C3"
        : "#DCFCE7",
    color:
      severity === "Critical"
        ? "#B91C1C"
        : severity === "High"
        ? "#C2410C"
        : severity === "Medium"
        ? "#A16207"
        : "#15803D"
  });

  const statusStyle = (status) => ({
    display: "inline-block",
    padding: "5px 9px",
    borderRadius: "5px",
    fontSize: "10px",
    fontWeight: "600",
    background:
      status === "Resolved"
        ? "#DCFCE7"
        : status === "Investigating"
        ? "#FEF3C7"
        : "#FEE2E2",
    color:
      status === "Resolved"
        ? "#15803D"
        : status === "Investigating"
        ? "#A16207"
        : "#B91C1C"
  });

  const cardStyle = {
    background: "#FFFFFF",
    border: "1px solid #E9EDF4",
    borderRadius: "12px",
    padding: "21px",
    boxShadow: "0 2px 8px rgba(20,40,80,0.025)"
  };

  // Export one report
  const handleExport = (report) => {
    const content = [
      "PRISM-IDS SECURITY EVENT REPORT",
      "================================",
      `Event ID: ${report.id}`,
      `Title: ${report.title}`,
      `Category: ${report.category}`,
      `Date: ${report.date}`,
      `Severity: ${report.severity}`,
      `Source: ${report.source}`,
      `Destination: ${report.destination}`,
      `Status: ${report.status}`,
      "",
      "Generated from PRISM-IDS backend event records.",
      "This report represents recorded events, not independent forensic verification."
    ].join("\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `PRISM-IDS-${report.id}.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  // Export all filtered reports
  const handleExportAll = () => {
    const content = [
      "PRISM-IDS SECURITY REPORT SUMMARY",
      "=================================",
      `Total Events: ${filteredReports.length}`,
      "",
      ...filteredReports.map((report) =>
        [
          `Event ID: ${report.id}`,
          `Title: ${report.title}`,
          `Date: ${report.date}`,
          `Severity: ${report.severity}`,
          `Source: ${report.source}`,
          `Destination: ${report.destination}`,
          `Status: ${report.status}`,
          "---------------------------------"
        ].join("\n")
      )
    ].join("\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "PRISM-IDS-Reports.txt";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-container">

      {/* HEADER */}
      <div className="page-heading">
        <div>
          <h2>Security Reports & Analytics</h2>
          <p>
            Monitor recorded security events, review threat activity
            and export security reports.
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            className="view-all-button"
            onClick={fetchReports}
          >
            <RefreshCw size={15} />
            Refresh
          </button>

          <button
            className="view-all-button"
            onClick={handleExportAll}
            disabled={filteredReports.length === 0}
          >
            <Download size={15} />
            Export Reports
          </button>
        </div>
      </div>

      {/* ERROR AND LOADING */}
      {loading && (
        <p style={{ padding: "12px", color: "#64748B" }}>
          Loading security reports...
        </p>
      )}

      {error && (
        <div style={{
          padding: "14px",
          marginBottom: "20px",
          background: "#FEF2F2",
          color: "#B91C1C",
          borderRadius: "8px"
        }}>
          <AlertTriangle size={16} />
          {" "}Backend connection error: {error}
        </div>
      )}

      {/* SUMMARY CARDS */}
      <div className="stats-grid">

        <div style={cardStyle}>
          <FileBarChart size={23} color="#2563EB" />
          <p className="stat-title">Total Events</p>
          <div className="stat-value">{totalEvents}</div>
          <p className="stat-description">Recorded backend events</p>
        </div>

        <div style={cardStyle}>
          <CheckCircle2 size={23} color="#16A34A" />
          <p className="stat-title">Resolved Events</p>
          <div className="stat-value">{completedCount}</div>
          <p className="stat-description">Events marked resolved</p>
        </div>

        <div style={cardStyle}>
          <ShieldAlert size={23} color="#DC2626" />
          <p className="stat-title">Critical Threats</p>
          <div className="stat-value">{criticalCount}</div>
          <p className="stat-description">Critical severity records</p>
        </div>

        <div style={cardStyle}>
          <Activity size={23} color="#7C3AED" />
          <p className="stat-title">Under Investigation</p>
          <div className="stat-value">{reviewCount}</div>
          <p className="stat-description">Events being investigated</p>
        </div>

      </div>

      {/* REPORT CATEGORIES */}
      <div style={{ ...cardStyle, marginBottom: "24px" }}>
        <div className="table-header">
          <div>
            <h3>Analytics Categories</h3>
            <p>Available security reporting areas.</p>
          </div>
          <FileText size={21} color="#2563EB" />
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
          gap: "14px"
        }}>

          {[
            {
              icon: Network,
              title: "Network Reports",
              description: "Recorded communication and security events",
              color: "#2563EB"
            },
            {
              icon: ShieldAlert,
              title: "Threat Reports",
              description: "Threat severity and investigation status",
              color: "#DC2626"
            },
            {
              icon: Activity,
              title: "Graph Intelligence",
              description: "Network relationships and device risk",
              color: "#7C3AED"
            },
            {
              icon: TrendingUp,
              title: "Security Analytics",
              description: "Recorded event statistics and summaries",
              color: "#16A34A"
            }
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                style={{
                  padding: "17px",
                  border: "1px solid #E9EDF4",
                  borderRadius: "10px",
                  background: "#F7F9FC"
                }}
              >
                <Icon
                  size={25}
                  color={item.color}
                  style={{ marginBottom: "12px" }}
                />

                <h4 style={{
                  fontSize: "12px",
                  marginBottom: "7px"
                }}>
                  {item.title}
                </h4>

                <p style={{
                  fontSize: "10px",
                  color: "#8993A5",
                  lineHeight: "1.6"
                }}>
                  {item.description}
                </p>
              </div>
            );
          })}

        </div>
      </div>

      {/* FILTERS */}
      <div style={{ ...cardStyle, marginBottom: "24px" }}>
        <div className="table-header">
          <div>
            <h3>Report Management</h3>
            <p>Search and filter recorded security events.</p>
          </div>

          <Filter size={20} color="#2563EB" />
        </div>

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px"
        }}>

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "9px",
            border: "1px solid #E9EDF4",
            borderRadius: "8px",
            padding: "0 12px",
            flex: "1",
            minWidth: "190px"
          }}>
            <Search size={16} color="#8993A5" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ID, IP address or event..."
              style={{
                width: "100%",
                padding: "11px 0",
                border: "none",
                outline: "none",
                fontSize: "12px",
                background: "transparent"
              }}
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{
              padding: "10px",
              border: "1px solid #E9EDF4",
              borderRadius: "8px",
              fontSize: "11px",
              color: "#64748B"
            }}
          >
            <option value="All">All Categories</option>
            <option value="Threat Analysis">Threat Analysis</option>
          </select>

          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            style={{
              padding: "10px",
              border: "1px solid #E9EDF4",
              borderRadius: "8px",
              fontSize: "11px",
              color: "#64748B"
            }}
          >
            <option value="All">All Severity Levels</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

        </div>
      </div>

      {/* REPORT TABLE */}
      <div style={{ ...cardStyle, marginBottom: "24px" }}>
        <div className="table-header">
          <div>
            <h3>Recorded Security Events</h3>
            <p>{filteredReports.length} event(s) displayed.</p>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="threat-table">

            <thead>
              <tr>
                <th>Event ID</th>
                <th>Event Details</th>
                <th>Date / Time</th>
                <th>Severity</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredReports.map((report) => (
                <tr key={report.id}>

                  <td className="event-id">{report.id}</td>

                  <td>
                    <strong>{report.title}</strong>
                    <p style={{
                      fontSize: "10px",
                      color: "#8993A5",
                      marginTop: "5px"
                    }}>
                      {report.source} → {report.destination}
                    </p>
                  </td>

                  <td>{report.date}</td>

                  <td>
                    <span style={severityStyle(report.severity)}>
                      {report.severity}
                    </span>
                  </td>

                  <td>
                    <span style={statusStyle(report.status)}>
                      {report.status}
                    </span>
                  </td>

                  <td>
                    <div style={{ display: "flex", gap: "7px" }}>
                      <button
                        className="view-all-button"
                        onClick={() => setSelectedReport(report)}
                        title="View details"
                      >
                        <Eye size={14} />
                      </button>

                      <button
                        className="view-all-button"
                        onClick={() => handleExport(report)}
                        title="Export report"
                      >
                        <Download size={14} />
                      </button>
                    </div>
                  </td>

                </tr>
              ))}

              {!loading && filteredReports.length === 0 && (
                <tr>
                  <td colSpan="6" style={{
                    textAlign: "center",
                    padding: "25px"
                  }}>
                    No security events match your filters.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>
      </div>

      {/* EVENT DETAILS MODAL */}
      {selectedReport && (
        <div
          onClick={() => setSelectedReport(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15,23,42,0.45)",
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
              background: "#FFFFFF",
              borderRadius: "13px",
              padding: "25px",
              width: "100%",
              maxWidth: "480px",
              boxShadow: "0 15px 50px rgba(0,0,0,0.15)"
            }}
          >

            <div className="table-header">
              <div>
                <h3>Security Event Details</h3>
                <p>{selectedReport.id}</p>
              </div>

              <button
                onClick={() => setSelectedReport(null)}
                style={{
                  background: "transparent",
                  color: "#64748B",
                  border: "none",
                  cursor: "pointer"
                }}
              >
                <X size={20} />
              </button>
            </div>

            <h2 style={{
              fontSize: "17px",
              marginBottom: "18px"
            }}>
              {selectedReport.title}
            </h2>

            {[
              ["Source Device", selectedReport.source],
              ["Destination Device", selectedReport.destination],
              ["Date / Time", selectedReport.date],
              ["Severity", selectedReport.severity],
              ["Status", selectedReport.status]
            ].map(([label, value]) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "15px",
                  padding: "12px 0",
                  borderBottom: "1px solid #EEF1F5",
                  fontSize: "12px"
                }}
              >
                <span style={{ color: "#8993A5" }}>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}

            <p style={{
              marginTop: "17px",
              fontSize: "11px",
              color: "#8993A5",
              lineHeight: "1.7"
            }}>
              Details retrieved from recorded PRISM-IDS backend
              security events. Severity and status reflect the
              stored event records.
            </p>

            <button
              className="view-all-button"
              style={{
                marginTop: "15px",
                width: "100%",
                padding: "11px"
              }}
              onClick={() => handleExport(selectedReport)}
            >
              <Download size={15} />
              Export Event Report
            </button>

          </div>
        </div>
      )}

      {/* DISCLAIMER */}
      <p className="demo-disclaimer">
        PRISM-IDS Reporting & Analytics — Displays recorded
        backend security events. Advanced historical analytics,
        PDF report generation and forensic investigations are
        not yet implemented.
      </p>

    </div>
  );
}

export default Reports;
