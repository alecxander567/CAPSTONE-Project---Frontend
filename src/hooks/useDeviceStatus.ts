import { useCallback, useEffect, useState } from "react";
import { API_BASE_URL } from "../api/config";

export interface DeviceInfo {
  device_id: string;
  connected: boolean;
  mode?: string | null;
  event_name?: string | null;
  last_seen?: string | null;
}

export const useDeviceStatus = () => {
  const [connected, setConnected] = useState(false);
  const [devices, setDevices] = useState<DeviceInfo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStatus = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/device/status-all`, {
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data: DeviceInfo[] = await res.json();
      setDevices(data);
      // Overall connected if at least one device is online
      setConnected(data.some((d) => d.connected));
    } catch (err) {
      console.error("Failed to fetch device status:", err);
      setError(
        err instanceof Error ? err.message : "Failed to fetch device status",
      );
      setConnected(false);
      setDevices([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStatus();

    // Don't poll while the tab is hidden.
    const interval = setInterval(() => {
      if (document.visibilityState === "visible") fetchStatus();
    }, 5000);
    const onVisibility = () => {
      if (document.visibilityState === "visible") fetchStatus();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [fetchStatus]);

  return { connected, devices, loading, error, refetch: fetchStatus };
};
