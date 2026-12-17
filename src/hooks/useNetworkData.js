
import { useCallback, useEffect, useState } from "react";
import { getEvents } from "../services/api";

export default function useNetworkData() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refreshEvents = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getEvents();
      setEvents(data);
    } catch (err) {
      setError(err.message || "Unable to load security events.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshEvents();
  }, [refreshEvents]);

  return { events, loading, error, refreshEvents };
}
