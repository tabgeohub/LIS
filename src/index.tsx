import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import axios from "axios";
import "./index.css";
import App from "./App";
import proj4 from "proj4";
import { queryClient } from "lib/queryClient";
import { applyDisplayScale } from "helpers/dom/displayScale";

axios.defaults.withCredentials = true;
applyDisplayScale();

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

proj4.defs(
  "EPSG:28992",
  "+proj=sterea +lat_0=52.15616055555555 +lon_0=5.38763888888889 +k=0.9999079 +x_0=155000 +y_0=463000 +ellps=bessel +towgs84=565.417,50.3319,465.552,-0.398957,0.343988,-1.8774,4.0725 +units=m +no_defs"
);

proj4.defs("EPSG:4326", "+proj=longlat +datum=WGS84 +no_defs");

root.render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>
);
