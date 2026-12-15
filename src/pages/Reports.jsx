
import { useMemo, useState } from "react";

import {
  FileBarChart,
  Download,
  ShieldAlert,
  Activity,
  Network,
  CalendarDays,
  Search,
  Filter,
  Eye,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileText,
  TrendingUp,
  X
} from "lucide-react";

const reportData = [
  {
    id: "RPT-001",
    title: "Network Security Summary",
    category: "Network",
    date: "15 Dec 2026",
    severity: "High",
    events: 24,
    status: "Completed"
  },
  {
    id: "RPT-002",
    title: "Suspicious Communication Analysis",
    category: "Threat Analysis",
    date: "14 Dec 2026",
    severity: "Critical",
    events: 12,
    status: "Completed"
  },
  {
    id: "RPT-003",
    title: "Graph Intelligence Assessment",
    category: "Graph Analysis",
    date: "13 Dec 2026",
    severity: "Medium",
    events: 18,
    status: "Completed"
  },
  {
    id: "RPT-004",
    title: "Unknown Threat Investigation",
    category: "Threat Analysis",
    date: "12 Dec 2026",
    severity: "High",
    events: 9,
    status: "Under Review"
  },
  {
    id: "RPT-005",
    title: "Infrastructure Monitoring Report",
    category: "Infrastructure",
    date: "11 Dec 2026",
    severity: "Low",
    events: 5,
    status: "Completed"
  }
];

function Reports() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedReport, setSelectedReport] = useState(null);
  const [reportType, setReportType] = useState("All");
  const [dateRange, setDateRange] = useState("30 days");

  const filteredReports = useMemo(() => {
    return reportData.filter((report) => {
      const matchesSearch =
        report.title.toLowerCase().includes(search.toLowerCase()) ||
        report.id.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || report.category === category;

      const matchesType =
        reportType === "All" || report.severity === reportType;

      return matchesSearch && matchesCategory && matchesType;
    });
  }, [search, category, reportType]);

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
      status === "Completed" ? "#DCFCE7" : "#FEF3C7",
    color:
      status === "Completed" ? "#15803D" : "#A16207"
  });

  const cardStyle = {
    background: "#FFFFFF",
    border: "1px solid #E9EDF4",
    borderRadius: "12px",
    padding: "21px",
    boxShadow: "0 2px 8px rgba(20,40,80,0.025)"
  };

  const handleExport = (report) => {
    const content = [
      "PRISM-IDS SECURITY REPORT",
      "-------------------------",
      `Report ID: ${report.id}`,
      `Title: ${report.title}`,
      `Category: ${report.category}`,
      `Date: ${report.date}`,
      `Severity: ${report.severity}`,
      `Events: ${report.events}`,
      `Status: ${report.status}`,
      "",
      "NOTE: This report contains illustrative demonstration data.",
      "No live backend detection records are included."
    ].join("\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${report.id}.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleExportAll = () => {
    const content = [
      "PRISM-IDS REPORT SUMMARY",
      "=========================",
      "",
      ...filteredReports.map((report) =>
        [
          `Report ID: ${report.id}`,
          `Title: ${report.title}`,
          `Category: ${report.category}`,
          `Date: ${report.date}`,
          `Severity: ${report.severity}`,
          `Events: ${report.events}`,
          `Status: ${report.status}`,
          "-------------------------"
        ].join("\n")
      ),
      "",
      "Illustrative demonstration records only."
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

  const completedCount = reportData.filter(
    (report) => report.status === "Completed"
  ).length;

  const totalEvents = reportData.reduce(
    (total, report) => total + report.events,
    0
  );

  return (
    <div className="page-container">

      {/* PAGE HEADER */}

      <div className="page-heading">
        <div>
          <h2>Security Reports</h2>
          <p>
            Review network security reports, threat analysis
            and graph intelligence assessments.
          </p>
        </div>

        <button
          className="view-all-button"
          onClick={handleExportAll}
          disabled={filteredReports.length === 0}
        >
          <Download size={15} />
          Export Reports
        </button>
      </div>

      {/* SUMMARY CARDS */}

      <div className="stats-grid">

        <div style={cardStyle}>
          <FileBarChart size={23} color="#2563EB" />
          <p className="stat-title">Total Reports</p>
          <div className="stat-value">05</div>
          <p className="stat-description">
            Illustrative report records
          </p>
        </div>

        <div style={cardStyle}>
          <CheckCircle2 size={23} color="#16A34A" />
          <p className="stat-title">Completed Reports</p>
          <div className="stat-value">
            {completedCount}
          </div>
          <p className="stat-description">
            Sample completed records
          </p>
        </div>

        <div style={cardStyle}>
          <ShieldAlert size={23} color="#DC2626" />
          <p className="stat-title">Security Events</p>
          <div className="stat-value">
            {totalEvents}
          </div>
          <p className="stat-description">
            Illustrative event total
          </p>
        </div>

        <div style={cardStyle}>
          <Activity size={23} color="#7C3AED" />
          <p className="stat-title">Under Review</p>
          <div className="stat-value">01</div>
          <p className="stat-description">
            Sample pending report
          </p>
        </div>

      </div>

      {/* REPORT CATEGORIES */}

      <div style={{
        ...cardStyle,
        marginBottom: "24px"
      }}>

        <div className="table-header">
          <div>
            <h3>Report Categories</h3>
            <p>
              Available security reporting modules.
            </p>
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
              description: "Network activity and communication summaries",
              color: "#2563EB"
            },
            {
              icon: ShieldAlert,
              title: "Threat Reports",
              description: "Suspicious events and threat investigations",
              color: "#DC2626"
            },
            {
              icon: Activity,
              title: "Graph Reports",
              description: "Graph relationships and anomaly assessments",
              color: "#7C3AED"
            },
            {
              icon: TrendingUp,
              title: "Infrastructure Reports",
              description: "Infrastructure monitoring and system health",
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

      <div style={{
        ...cardStyle,
        marginBottom: "24px"
      }}>

        <div className="table-header">
          <div>
            <h3>Report Management</h3>
            <p>
              Search, filter and inspect available reports.
            </p>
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
              placeholder="Search reports..."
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
            <option value="Network">Network</option>
            <option value="Threat Analysis">Threat Analysis</option>
            <option value="Graph Analysis">Graph Analysis</option>
            <option value="Infrastructure">Infrastructure</option>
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

          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            style={{
              padding: "10px",
              border: "1px solid #E9EDF4",
              borderRadius: "8px",
              fontSize: "11px",
              color: "#64748B"
            }}
          >
            <option value="7 days">Last 7 days</option>
            <option value="30 days">Last 30 days</option>
            <option value="90 days">Last 90 days</option>
            <option value="All time">All time</option>
          </select>

        </div>
      </div>

      {/* REPORT TABLE */}

      <div style={{
        ...cardStyle,
        marginBottom: "24px"
      }}>

        <div className="table-header">
          <div>
            <h3>Available Reports</h3>
            <p>
              {filteredReports.length} report(s) displayed.
            </p>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="threat-table">

            <thead>
              <tr>
                <th>Report ID</th>
                <th>Report Title</th>
                <th>Category</th>
                <th>Date</th>
                <th>Severity</th>
                <th>Events</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredReports.map((report) => (
                <tr key={report.id}>

                  <td className="event-id">
                    {report.id}
                  </td>

                  <td>
                    <strong>{report.title}</strong>
                  </td>

                  <td>{report.category}</td>

                  <td>{report.date}</td>

                  <td>
                    <span style={severityStyle(report.severity)}>
                      {report.severity}
                    </span>
                  </td>

                  <td>{report.events}</td>

                  <td>
                    <span style={statusStyle(report.status)}>
                      {report.status}
                    </span>
                  </td>

                  <td>
                    <div style={{
                      display: "flex",
                      gap: "7px"
                    }}>

                      <button
                        className="view-all-button"
                        onClick={() => setSelectedReport(report)}
                        title="View report"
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

              {filteredReports.length === 0 && (
                <tr>
                  <td colSpan="8" style={{
                    textAlign: "center",
                    padding: "25px"
                  }}>
                    No reports match your filters.
                  </td>
                </tr>
              )}

            </tbody>

          </table>
        </div>
      </div>

      {/* REPORT DETAILS */}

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
                <h3>Report Details</h3>
                <p>{selectedReport.id}</p>
              </div>

              <button
                onClick={() => setSelectedReport(null)}
                style={{
                  background: "transparent",
                  color: "#64748B"
                }}
              >
                <X size={20} />
              </button>
            </div>

            <h2 style={{
              fontSize: "18px",
              marginBottom: "18px"
            }}>
              {selectedReport.title}
            </h2>

            {[
              ["Category", selectedReport.category],
              ["Date", selectedReport.date],
              ["Severity", selectedReport.severity],
              ["Security Events", selectedReport.events],
              ["Report Status", selectedReport.status]
            ].map(([label, value]) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "12px 0",
                  borderBottom: "1px solid #EEF1F5",
                  fontSize: "12px"
                }}
              >
                <span style={{ color: "#8993A5" }}>
                  {label}
                </span>

                <strong>{value}</strong>
              </div>
            ))}

            <p style={{
              marginTop: "17px",
              fontSize: "11px",
              color: "#8993A5",
              lineHeight: "1.7"
            }}>
              This report contains illustrative demonstration
              records. Actual detection evidence and report
              generation will be connected to the backend.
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
              Export This Report
            </button>

          </div>
        </div>
      )}

      {/* DISCLAIMER */}

      <p className="demo-disclaimer">
        PRISM-IDS Reporting Module — Demonstration interface.
        All report records and event totals are illustrative.
        Actual report generation will use verified backend
        telemetry and detection results.
      </p>

    </div>
  );
}

export default Reports;
