"use client";
import dynamic from "next/dynamic";
import { exchangeNodes, latencyConnections } from "../data/get-cloudfare-radar";
import { ExchangeNode, LatencyConnection } from "../types/data";
import { useRef, useState } from "react";
import InfoPanel from "./info-panel";
import Legend from "./legends";
import { GlobeMethods } from "react-globe.gl";

const Globe = dynamic(() => import("react-globe.gl"), { ssr: false });

const ThreeDGlobe = () => {
  const globeRef = useRef<GlobeMethods | undefined>(undefined);
  const [selectedExchange, setSelectedExchange] = useState<ExchangeNode | null>(
    null
  );
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Globe
        ref={globeRef}
        pointsData={exchangeNodes}
        globeImageUrl="//cdn.jsdelivr.net/npm/three-globe/example/img/earth-night.jpg"
        pointLat={(d) => (d as ExchangeNode).lat}
        pointLng={(d) => (d as ExchangeNode).lng}
        pointLabel={(d) => {
          const node = d as ExchangeNode;
          return `${node.exchange} (${node.provider}) • ${node.city}\nLatency: ${node.currentLatencyMs} ms`;
        }}
        pointRadius={0.6}
        pointColor={(d) => {
          const provider = (d as ExchangeNode).provider;
          if (provider === "AWS") return "orange";
          if (provider === "GCP") return "dodgerblue";
          if (provider === "Azure") return "purple";
          return "gray";
        }}
        /* 🔥 ARC SETTINGS FOR LATENCY VISUALIZATION */
        arcsData={latencyConnections}
        arcStartLat={(d) => (d as LatencyConnection).src.lat}
        arcStartLng={(d) => (d as LatencyConnection).src.lng}
        arcEndLat={(d) => (d as LatencyConnection).dest.lat}
        arcEndLng={(d) => (d as LatencyConnection).dest.lng}
        arcColor={(d: object) => {
          const conn = d as LatencyConnection;
          console.log("🚀 ~ ThreeDGlobe ~ conn:", conn);
          if (conn.latencyMs < 50) return "green";
          if (conn.latencyMs < 100) return "yellow";
          return "red";
        }}
        arcDashLength={0.4}
        arcDashGap={0.2}
        arcDashAnimateTime={1200}
        onPointClick={(point: object) => {
          const exchange = point as ExchangeNode;
          setSelectedExchange(exchange);
          // Smooth camera transition 🔥
          globeRef.current?.pointOfView(
            {
              lat: exchange.lat,
              lng: exchange.lng,
              altitude: 1.6, // lower value = zoom closer
            },
            1800 // animation duration in ms
          );
          console.log("🚀 ~ ThreeDGlobe ~ globeRef.current:", globeRef.current);
        }}
      />
      <InfoPanel
        exchange={selectedExchange}
        onClose={() => setSelectedExchange(null)}
      />
      <Legend />
    </div>
  );
};
export default ThreeDGlobe;
