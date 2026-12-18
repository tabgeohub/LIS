import esriConfig from "@arcgis/core/config";
import { configureArcgisProxy } from "../auth/arcgisTokenRegistration";

export function configureArcGisProxy(backendUrl: string): void {
  const proxyUrl = `${backendUrl}/api/arcgis/proxy`;
  configureArcgisProxy(proxyUrl);
  const backendHost = new URL(backendUrl).host;
  esriConfig.request.trustedServers = Array.from(
    new Set([...(esriConfig.request.trustedServers || []), backendHost])
  );
}

export function enableArcGisIdentity(): void {
  esriConfig.request.useIdentity = true;
}
