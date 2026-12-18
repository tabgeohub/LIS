let activeRefresh: (() => Promise<void>) | null = null;

export function installArcgisRefresh(refresh: () => Promise<void>) {
  activeRefresh = refresh;
  return () => { if (activeRefresh === refresh) activeRefresh = null; };
}

export async function requestArcgisRefresh() {
  if (!activeRefresh) throw new Error("ArcGIS session is not ready");
  await activeRefresh();
}
