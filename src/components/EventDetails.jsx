
import {
  X,
  ShieldAlert,
  Network,
  Clock,
  Activity
} from "lucide-react";

function EventDetails({ event, onClose }) {
  if (!event) return null;

  return (
    <div className="event-details-card">

      <div className="event-details-header">
        <div>
          <h3>Event Investigation</h3>
          <p>{event.id}</p>
        </div>

        <button onClick={onClose} className="icon-button">
          <X size={19} />
        </button>
      </div>

      <div className="event-details-content">

        <div className="event-detail-row">
          <ShieldAlert size={19} />
          <div>
            <span>Severity</span>
            <strong>{event.severity}</strong>
          </div>
        </div>

        <div className="event-detail-row">
          <Network size={19} />
          <div>
            <span>Source device</span>
            <strong>{event.source}</strong>
          </div>
        </div>

        <div className="event-detail-row">
          <Network size={19} />
          <div>
            <span>Destination device</span>
            <strong>{event.destination}</strong>
          </div>
        </div>

        <div className="event-detail-row">
          <Activity size={19} />
          <div>
            <span>Event type</span>
            <strong>{event.type}</strong>
          </div>
        </div>

        <div className="event-detail-row">
          <Clock size={19} />
          <div>
            <span>Detected at</span>
            <strong>{event.time}</strong>
          </div>
        </div>

      </div>

      <div className="event-explanation">
        <h4>Detection explanation</h4>
        <p>
          This event is included as an illustrative suspicious
          communication record. The actual reason for detection,
          graph evidence and model confidence will be supplied
          by the PRISM-IDS detection engine when connected.
        </p>
      </div>

      <div className="event-investigation-status">
        <span className="status-dot"></span>
        Awaiting analyst investigation
      </div>

    </div>
  );
}

export default EventDetails;
