import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "hooks/zustand/ui";
import type { GetacDevice } from "Types/devices";
import {
  fetchDevicesUpdates,
  isWaitingForDeviceCommand,
  queueDeviceAction,
  resetDeviceUpdate,
} from "./devicesUpdatesApi";
import {
  deviceStatusLabel,
  formatDeviceDate,
} from "./deviceStatusLabels";
import AdminPageHeader from "Components/Common/AdminPageHeader";
import { useDeviceActionPolling } from "./useDeviceActionPolling";

const rowActionFocusClass =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:opacity-50";

const resetActionClass = `rounded-control border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1.5 text-xs font-medium text-[#78350F] hover:bg-[#FEF3C7] ${rowActionFocusClass}`;

const checkStatusActionClass = `rounded-control border border-border bg-white px-3 py-1.5 text-xs font-medium text-text hover:bg-surface ${rowActionFocusClass}`;

const updateActionClass = `rounded-control border border-primary bg-primary px-3 py-1.5 text-xs font-medium text-white hover:bg-primary-hover ${rowActionFocusClass}`;

export default function DevicesUpdatesPage() {
  const { user } = useAuth();
  const [devices, setDevices] = useState<GetacDevice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionDeviceId, setActionDeviceId] = useState<string | null>(null);
  const isAdmin = useMemo(() => user.role === "admin", [user.role]);

  const { stopPolling, startPolling } = useDeviceActionPolling({
    setError,
    setActionDeviceId,
    onDevicesLoaded: setDevices,
  });

  const fetchDevices = useCallback(async () => {
    setError(null);
    try {
      const next = await fetchDevicesUpdates();
      setDevices(next);
      return next;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isAdmin) {
      setLoading(false);
      return;
    }
    fetchDevices();
  }, [fetchDevices, isAdmin]);

  useEffect(() => () => stopPolling(), [stopPolling]);

  async function resetDevice(deviceId: string) {
    setError(null);
    stopPolling();
    setActionDeviceId(null);

    try {
      await resetDeviceUpdate(deviceId);
      await fetchDevices();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    }
  }

  async function queueAction(deviceId: string, action: "check-status" | "update") {
    setActionDeviceId(deviceId);
    setError(null);

    try {
      await queueDeviceAction(deviceId, action);
      await fetchDevices();
      startPolling(deviceId, action);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      setActionDeviceId(null);
    }
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-surface px-6 py-8">
        <p className="text-sm text-text">You are not authorized to view this page.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface text-text">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <AdminPageHeader
          title="Device Updates"
          description="Manage Windows updates on Getac devices. Actions run only when you click a button."
        />

        {error && (
          <div
            className="mb-4 rounded-control border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger"
            role="alert"
          >
            {error}
          </div>
        )}

        <section className="overflow-hidden rounded-panel border border-border bg-white">
          {loading ? (
            <p className="p-6 text-sm text-text-muted">Loading devices...</p>
          ) : devices.length === 0 ? (
            <p className="p-6 text-sm text-text-muted">
              No Getac devices registered yet. Install and start the Python agent on a device.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-border text-sm">
                <thead className="bg-surface">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium text-text">Device</th>
                    <th className="px-4 py-3 text-left font-medium text-text">Windows</th>
                    <th className="px-4 py-3 text-left font-medium text-text">Status</th>
                    <th className="px-4 py-3 text-left font-medium text-text">Pending</th>
                    <th className="px-4 py-3 text-left font-medium text-text">Last checked</th>
                    <th className="px-4 py-3 text-left font-medium text-text">Last seen</th>
                    <th className="px-4 py-3 text-left font-medium text-text">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {devices.map((device) => {
                    const busy =
                      actionDeviceId === device.id ||
                      isWaitingForDeviceCommand(device);

                    return (
                      <tr key={device.id}>
                        <td className="px-4 py-3">
                          <div className="font-medium text-text">{device.hostname}</div>
                          <div className="text-xs text-text-muted">{device.machine_id}</div>
                        </td>
                        <td className="px-4 py-3 text-text">
                          <div>{device.windows_version || "Unknown"}</div>
                          <div className="text-xs text-text-muted">
                            Build {device.os_build || "Unknown"}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-medium text-text">
                            {deviceStatusLabel(device.status)}
                          </span>
                          {device.last_error && (
                            <div className="mt-1 text-xs text-danger">{device.last_error}</div>
                          )}
                        </td>
                        <td className="px-4 py-3 tabular-nums text-text">
                          {device.pending_update_count}
                        </td>
                        <td className="px-4 py-3 tabular-nums text-text">
                          {formatDeviceDate(device.last_checked_at)}
                        </td>
                        <td className="px-4 py-3 tabular-nums text-text">
                          {formatDeviceDate(device.last_seen_at)}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <button
                              type="button"
                              disabled={busy && actionDeviceId !== device.id}
                              onClick={() => resetDevice(device.id)}
                              className={resetActionClass}
                            >
                              Reset
                            </button>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => queueAction(device.id, "check-status")}
                              className={checkStatusActionClass}
                            >
                              {busy && device.pending_command === "CHECK_STATUS"
                                ? "Checking..."
                                : "Check Status"}
                            </button>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => queueAction(device.id, "update")}
                              className={updateActionClass}
                            >
                              {busy && device.pending_command === "UPDATE"
                                ? "Updating..."
                                : "Update"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
