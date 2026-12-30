import { registerDevice, sendDeviceHeartbeat } from "./api";

const activeConnections = new Map();
const statusListeners = new Set();
const HEARTBEAT_INTERVAL_MS = 45_000;

function publishStatus(message) {
  for (const listener of statusListeners) {
    listener(message);
  }
}

function clearSession(deviceId, disconnect) {
  const session = activeConnections.get(deviceId);
  if (!session) return;

  window.clearInterval(session.interval);
  session.device.removeEventListener("gattserverdisconnected", session.onDisconnect);
  activeConnections.delete(deviceId);
  if (disconnect && session.device.gatt?.connected) {
    session.device.gatt.disconnect();
  }
}

export function subscribeToBluetoothStatus(listener) {
  statusListeners.add(listener);
  return () => statusListeners.delete(listener);
}

export async function connectBluetoothDevice() {
  if (!navigator.bluetooth?.requestDevice) {
    throw new Error(
      "Bluetooth registration requires Web Bluetooth in Chrome or Edge on HTTPS or localhost.",
    );
  }

  const device = await navigator.bluetooth.requestDevice({
    acceptAllDevices: true,
  });
  if (!device.gatt) {
    throw new Error("The selected device does not provide a Bluetooth LE GATT connection.");
  }

  await device.gatt.connect();
  let registered;
  try {
    registered = await registerDevice({
      name: device.name || "Bluetooth device",
      address: `ble:${device.id}`,
      device_type: "Bluetooth",
      connection_type: "Bluetooth",
    });
    await sendDeviceHeartbeat(registered.id);
  } catch (error) {
    if (device.gatt.connected) device.gatt.disconnect();
    throw error;
  }

  clearSession(device.id, false);
  const onDisconnect = () => {
    clearSession(device.id, false);
    publishStatus(
      `${registered.name} disconnected. Its status will update to Offline if no more heartbeats arrive.`,
    );
  };
  const interval = window.setInterval(async () => {
    if (!device.gatt?.connected) {
      clearSession(device.id, false);
      return;
    }

    try {
      await sendDeviceHeartbeat(registered.id);
    } catch (error) {
      publishStatus(`Bluetooth heartbeat failed for ${registered.name}: ${error.message}`);
    }
  }, HEARTBEAT_INTERVAL_MS);

  activeConnections.set(device.id, { device, interval, onDisconnect });
  device.addEventListener("gattserverdisconnected", onDisconnect);
  publishStatus(`${registered.name} is connected over Bluetooth. Heartbeats continue while this browser tab is open.`);
  return registered;
}
