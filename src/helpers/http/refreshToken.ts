import { requestArcgisRefresh } from "../tokens/arcgisRefreshCoordinator";

export async function refreshToken() {
  await requestArcgisRefresh();
}
