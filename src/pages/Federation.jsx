
import { useState } from "react";
import {
  GitBranch,
  Building2,
  ShieldCheck,
  Activity,
  RefreshCw,
  Clock,
  CheckCircle2,
  AlertCircle,
  Server,
  Brain,
  ArrowUpRight
} from "lucide-react";

const organizations = [
  {
    id: "ORG-001",
    name: "Organization Alpha",
    location: "Primary Organization",
    status: "Connected",
    round: "Round 08",
    contribution: "Updated"
  },
  {
    id: "ORG-002",
    name: "Organization Beta",
    location: "Partner Organization",
    status: "Connected",
    round: "Round 08",
    contribution: "Updated"
  },
  {
    id: "ORG-003",
    name: "Organization Gamma",
    location: "Partner Organization",
    status: "Disconnected",
    round: "Round 07",
    contribution: "Pending"
  },
  {
    id: "ORG-004",
    name: "Organization Delta",
    location: "Partner Organization",
    status: "Connected",
    round: "Round 08",
    contribution: "Updated"
  }
];

const rounds = [
  {
    id: "FL-008",
    round: "Round 08",
    model: "PRISM-GNN v0.8",
    participants: "3 / 4",
    status: "Completed",
    date: "15 Dec 2026"
  },
  {
    id: "FL-007",
    round: "Round 07",
    model: "PRISM-GNN v0.7",
    participants: "4 / 4",
    status: "Completed",
    date: "14 Dec 2026"
  },
  {
    id: "FL-006",
    round: "Round 06",
    model: "PRISM-GNN v0.6",
    participants: "4 / 4",
    status: "Completed",
    date: "13 Dec 2026"
  }
];

function Federation() {
  const [selectedRound, setSelectedRound] = useState(null);

  const cardStyle = {
    background: "#FFFFFF",
    border: "1px solid #E9EDF4",
    borderRadius: "12px",
    padding: "21px",
    boxShadow: "0 2px 8px rgba(20,40,80,0.025)"
  };

  const headingStyle = {
    fontSize: "13px",
    color: "#778399",
    marginBottom: "12px"
  };

  const valueStyle = {
    fontSize: "26px",
    fontWeight: "700",
    color: "#172033"
  };

  const badgeStyle = (status) => ({
    display: "inline-block",
    padding: "5px 9px",
    borderRadius: "5px",
    fontSize: "10px",
    fontWeight: "600",
    background:
      status === "Connected" || status === "Completed" ||
      status === "Updated"
        ? "#DCFCE7"
        : status === "Disconnected"
        ? "#FEE2E2"
        : "#FEF3C7",
    color:
      status === "Connected" || status === "Completed" ||
      status === "Updated"
        ? "#15803D"
        : status === "Disconnected"
        ? "#B91C1C"
        : "#A16207"
  });

  return (
    <div className="page-container">

      {/* PAGE HEADER */}

      <div className="page-heading">
        <div>
          <h2>Federated Intelligence</h2>
          <p>
            Collaborative model intelligence across
            participating organizations without centralizing
            raw network traffic.
          </p>
        </div>

        <div className="last-updated">
          <GitBranch size={17} color="#2563EB" />
          Federation Overview
        </div>
      </div>

      {/* SUMMARY CARDS */}

      <div className="stats-grid">

        <div style={cardStyle}>
          <Building2 size={22} color="#2563EB" />
          <p style={headingStyle}>Participating Organizations</p>
          <div style={valueStyle}>04</div>
          <p className="stat-description">
            Configured federation members
          </p>
        </div>

        <div style={cardStyle}>
          <RefreshCw size={22} color="#7C3AED" />
          <p style={headingStyle}>Training Rounds</p>
          <div style={valueStyle}>08</div>
          <p className="stat-description">
            Illustrative completed rounds
          </p>
        </div>

        <div style={cardStyle}>
          <Brain size={22} color="#16A34A" />
          <p style={headingStyle}>Global Model</p>
          <div style={valueStyle}>v0.8</div>
          <p className="stat-description">
            Demonstration model version
          </p>
        </div>

        <div style={cardStyle}>
          <ShieldCheck size={22} color="#D97706" />
          <p style={headingStyle}>Raw Data Sharing</p>
          <div style={{ ...valueStyle, fontSize: "21px" }}>
            Not enabled
          </div>
          <p className="stat-description">
            Intended privacy architecture
          </p>
        </div>

      </div>

      {/* FEDERATION ARCHITECTURE */}

      <div style={{ ...cardStyle, marginBottom: "24px" }}>

        <div className="table-header">
          <div>
            <h3>Federated Learning Workflow</h3>
            <p>
              Overview of the intended collaborative learning
              process.
            </p>
          </div>
          <GitBranch size={20} color="#2563EB" />
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
          gap: "12px"
        }}>

          {[
            {
              icon: Server,
              title: "Local Training",
              description: "Each organization trains locally"
            },
            {
              icon: ShieldCheck,
              title: "Protected Updates",
              description: "Model updates are protected"
            },
            {
              icon: GitBranch,
              title: "Aggregation",
              description: "Updates are combined centrally"
            },
            {
              icon: Brain,
              title: "Global Model",
              description: "Improved model is redistributed"
            }
          ].map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                style={{
                  background: "#F7F9FC",
                  border: "1px solid #E9EDF4",
                  borderRadius: "10px",
                  padding: "18px 13px",
                  textAlign: "center"
                }}
              >
                <Icon
                  size={25}
                  color="#2563EB"
                  style={{ marginBottom: "12px" }}
                />
                <h4 style={{
                  fontSize: "12px",
                  marginBottom: "7px"
                }}>
                  {index + 1}. {step.title}
                </h4>
                <p style={{
                  fontSize: "10px",
                  color: "#8993A5",
                  lineHeight: "1.6"
                }}>
                  {step.description}
                </p>
              </div>
            );
          })}

        </div>
      </div>

      {/* ORGANIZATION TABLE */}

      <div style={{ ...cardStyle, marginBottom: "24px" }}>

        <div className="table-header">
          <div>
            <h3>Participating Organizations</h3>
            <p>
              Organization-level federation participation.
            </p>
          </div>
          <Activity size={19} color="#2563EB" />
        </div>

        <div className="table-wrapper">
          <table className="threat-table">

            <thead>
              <tr>
                <th>Organization ID</th>
                <th>Organization</th>
                <th>Connection</th>
                <th>Last Round</th>
                <th>Model Update</th>
              </tr>
            </thead>

            <tbody>
              {organizations.map((org) => (
                <tr key={org.id}>
                  <td className="event-id">{org.id}</td>
                  <td>
                    <strong>{org.name}</strong>
                    <br />
                    <span style={{
                      fontSize: "10px",
                      color: "#929CAF"
                    }}>
                      {org.location}
                    </span>
                  </td>
                  <td>
                    <span style={badgeStyle(org.status)}>
                      {org.status}
                    </span>
                  </td>
                  <td>{org.round}</td>
                  <td>
                    <span style={badgeStyle(org.contribution)}>
                      {org.contribution}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

      {/* TRAINING HISTORY */}

      <div style={cardStyle}>

        <div className="table-header">
          <div>
            <h3>Federated Training History</h3>
            <p>
              Historical demonstration of model coordination.
            </p>
          </div>
          <Clock size={19} color="#2563EB" />
        </div>

        <div className="table-wrapper">
          <table className="threat-table">

            <thead>
              <tr>
                <th>Round ID</th>
                <th>Model</th>
                <th>Participants</th>
                <th>Date</th>
                <th>Status</th>
                <th>Details</th>
              </tr>
            </thead>

            <tbody>
              {rounds.map((round) => (
                <tr key={round.id}>
                  <td className="event-id">{round.id}</td>
                  <td>{round.model}</td>
                  <td>{round.participants}</td>
                  <td>{round.date}</td>
                  <td>
                    <span style={badgeStyle(round.status)}>
                      {round.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="view-all-button"
                      onClick={() =>
                        setSelectedRound(
                          selectedRound === round.id
                            ? null
                            : round.id
                        )
                      }
                    >
                      {selectedRound === round.id
                        ? "Hide"
                        : "View"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

        {selectedRound && (
          <div style={{
            marginTop: "18px",
            padding: "16px",
            background: "#F2F6FF",
            borderRadius: "9px"
          }}>
            <h4 style={{ fontSize: "13px", marginBottom: "8px" }}>
              {selectedRound} — Round Information
            </h4>
            <p style={{
              fontSize: "12px",
              color: "#64748B",
              lineHeight: "1.8"
            }}>
              This demonstration record represents a completed
              federated learning round. Actual local model
              training, update transmission and aggregation
              have not yet been connected.
            </p>
          </div>
        )}

      </div>

      {/* DISCLAIMER */}

      <p className="demo-disclaimer">
        Demonstration interface only. Organization records,
        training rounds and model versions are sample data.
        Federated learning and secure model aggregation
        are not yet implemented.
      </p>

    </div>
  );
}

export default Federation;
