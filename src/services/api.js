
export const API_BASE_URL = "http://127.0.0.1:8000";

export async function checkBackendHealth() {
  const response = await fetch(`${API_BASE_URL}/api/health`);

  if (!response.ok) {
    throw new Error(`Backend health request failed: ${response.status}`);
  }

  return response.json();
}

export async function getEvents() {
  const response = await fetch(`${API_BASE_URL}/api/events`);

  if (!response.ok) {
    throw new Error(`Backend request failed: ${response.status}`);
  }

  const data = await response.json();

  return Array.isArray(data) ? data : data.events ?? [];
}

export async function getConnections() {
  const response = await fetch(`${API_BASE_URL}/api/connections`);

  if (!response.ok) {
    throw new Error(`Connections request failed: ${response.status}`);
  }

  return response.json();
}

export async function registerDevice(device) {
  const response = await fetch(`${API_BASE_URL}/api/connections/devices`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(device),
  });

  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.detail ?? `Device registration failed: ${response.status}`);
  }

  return response.json();
}

export async function sendDeviceHeartbeat(deviceId) {
  const response = await fetch(
    `${API_BASE_URL}/api/connections/devices/${encodeURIComponent(deviceId)}/heartbeat`,
    { method: "POST" },
  );

  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.detail ?? `Device heartbeat failed: ${response.status}`);
  }

  return response.json();
}
