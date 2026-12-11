
function StatusBadge({ status }) {
  const statusClass = status
    .toLowerCase()
    .replace(/\s+/g, "-");

  return (
    <span className={`status-badge ${statusClass}`}>
      <span className="status-badge-dot"></span>
      {status}
    </span>
  );
}

export default StatusBadge;
