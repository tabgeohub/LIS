import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useAuth } from "hooks/zustand/ui";
import { getBackEndUrl } from "@helpers/http/getBackEndUrl";
import { ARCGIS_TOKEN_SERVERS } from "@helpers/auth/arcgisTokenRegistration";
import { configureArcGisProxy } from "@helpers/tokens/configureArcGisProxy";
import { clearArcGisCredentials, fetchAndRegisterArcGisToken, type TokenResult } from "@helpers/tokens/fetchAndRegisterArcGisToken";
import { applyAuthMeBootstrap, buildAuthUserFromMe } from "../../bootstrapAuthMe";
import { resolveTokenRefresh } from "@helpers/tokens/resolveTokenRefresh";
import { installArcgisRefresh } from "@helpers/tokens/arcgisRefreshCoordinator";
import { usePointsStore, useGeometriesStore } from "hooks/features";

type Status = "checking" | "signedOut" | "noRole" | "ready" | "expired" | "forbidden" | "unavailable";
type AuthContext = {
  status: Status;
  pendingClientPath: string | null;
  retry: () => void;
};
const Context = createContext<AuthContext>({ status: "checking", pendingClientPath: null, retry: () => {} });
export const useArcGISAuth = () => useContext(Context);

export default function ArcGISAuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>("checking");
  const [pendingClientPath, setPendingClientPath] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const mounted = useRef(false);
  const request = useRef<AbortController | null>(null);
  const inFlight = useRef<Promise<TokenResult> | null>(null);
  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  useEffect(() => {
    mounted.current = true;
    const controller = new AbortController();
    request.current = controller;
    const base = getBackEndUrl();
    configureArcGisProxy(base);
    const current = () => mounted.current && !controller.signal.aborted;
    const getSession = () => fetch(`${base}/auth/me`, {
      credentials: "include", signal: controller.signal,
    });
    const getToken = () => {
      if (inFlight.current) return inFlight.current;
      const pending = fetchAndRegisterArcGisToken(`${base}/api/arcgis/token`, ARCGIS_TOKEN_SERVERS, controller.signal);
      inFlight.current = pending;
      void pending.finally(() => { if (inFlight.current === pending) inFlight.current = null; });
      return pending;
    };
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = (seconds = 300) => {
      if (!current()) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => { void refresh(); }, Math.max(1, seconds) * 1000);
    };
    const doRefresh = async () => {
      const result = await resolveTokenRefresh(getToken, async () => {
        const response = await getSession();
        const header = response.headers.get("Retry-After");
        return {
          status: response.status,
          retryAfterSeconds: header && /^\d+$/.test(header) ? Number(header) : undefined,
        };
      }, current);
      if (!current() || result.kind === "cancelled") return;
      if (result.kind === "ready") { setStatus("ready"); schedule(); }
      else if (result.kind === "forbidden") setStatus("forbidden");
      else if (result.kind === "unauthorized") {
        clearArcGisCredentials();
        useAuth.getState().setUser({ user_id: 0, user_name: "", role: "" });
        setStatus("expired");
      }
      else { setStatus("unavailable"); if (result.retryAfterSeconds) schedule(result.retryAfterSeconds); }
    };
    let refreshInFlight: Promise<void> | null = null;
    const refresh = () => {
      if (refreshInFlight) return refreshInFlight;
      const pending = doRefresh();
      refreshInFlight = pending;
      void pending.finally(() => { if (refreshInFlight === pending) refreshInFlight = null; });
      return pending;
    };
    const uninstallRefresh = installArcgisRefresh(refresh);
    const start = async () => {
      try {
        const response = await getSession();
        if (!current()) return;
        if (response.status === 401) {
          clearArcGisCredentials();
          useAuth.getState().setUser({ user_id: 0, user_name: "", role: "" });
          setStatus("signedOut");
          return;
        }
        if (response.status === 403) { setStatus("forbidden"); return; }
        if (!response.ok) {
          setStatus("unavailable");
          const header = response.headers.get("Retry-After");
          if (header && /^\d+$/.test(header)) {
            timer = setTimeout(() => { if (current()) retry(); }, Math.max(1, Number(header)) * 1000);
          }
          return;
        }
        const data = await response.json();
        if (!current()) return;
        if (!data?.user?.sub || !Array.isArray(data?.roles?.realm)) { setStatus("unavailable"); return; }
        const user = buildAuthUserFromMe(data);
        applyAuthMeBootstrap(data, { setPendingClientPath, setUser: useAuth.getState().setUser });
        if (!user.role) { setStatus("noRole"); return; }
        await refresh();
      } catch {
        if (current()) setStatus("unavailable");
      }
    };
    void start();
    const unsubscribe = useAuth.subscribe((state, previous) => {
      if (previous.user.user_id && (state.user.user_id !== previous.user.user_id || state.user.role !== previous.user.role)) {
        usePointsStore.setState({ points: [], dbPoints: [], polygonPoints: [], lastFetchFilters: null });
        useGeometriesStore.setState({ geometries: [], dbGeometries: [], lastFetchFilters: null });
      }
      if (previous.user.user_id && !state.user.user_id) {
        controller.abort();
        if (timer) clearTimeout(timer);
        clearArcGisCredentials();
        if (mounted.current) setStatus("signedOut");
      }
    });
    return () => {
      mounted.current = false;
      controller.abort();
      if (timer) clearTimeout(timer);
      unsubscribe();
      uninstallRefresh();
      if (request.current === controller) request.current = null;
      inFlight.current = null;
    };
  }, [attempt, retry]);

  return <Context.Provider value={{ status, pendingClientPath, retry }}>{children}</Context.Provider>;
}
