
const threats = [
  {
    id: "THR-001",
    source: "192.168.1.105",
    destination: "10.0.0.24",
    type: "Suspicious Traffic",
    severity: "High",
    status: "Under Investigation",
    time: "10:42:15"
  },
  {
    id: "THR-002",
    source: "192.168.1.118",
    destination: "10.0.0.31",
    type: "Unusual Network Behaviour",
    severity: "Medium",
    status: "Monitoring",
    time: "10:38:42"
  },
  {
    id: "THR-003",
    source: "192.168.1.203",
    destination: "10.0.0.19",
    type: "Unknown Communication Pattern",
    severity: "Critical",
    status: "Flagged",
    time: "10:31:09"
  },
  {
    id: "THR-004",
    source: "192.168.1.145",
    destination: "10.0.0.12",
    type: "Abnormal Data Transfer",
    severity: "Low",
    status: "Resolved",
    time: "10:25:33"
  }
];

function ThreatTable() {
  return (
    <div className="threat-table-card">

      <div className="table-header">
        <div>
          <h3>Recent Security Events</h3>
          <p>Latest illustrative threat records</p>
        </div>

        <button className="view-all-button">
          View all
        </button>
      </div>

      <div className="table-wrapper">
        <table className="threat-table">

          <thead>
            <tr>
              <th>Event ID</th>
              <th>Source</th>
              <th>Event Type</th>
              <th>Severity</th>
              <th>Status</th>
              <th>Time</th>
            </tr>
          </thead>

          <tbody>
            {threats.map((threat) => (
              <tr key={threat.id}>
                <td className="event-id">{threat.id}</td>
                <td>{threat.source}</td>
                <td>{threat.type}</td>

                <td>
                  <span className={`severity-badge ${threat.severity.toLowerCase()}`}>
                    {threat.severity}
                  </span>
                </td>

                <td>{threat.status}</td>
                <td>{threat.time}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default ThreatTable;
