export interface ExchangeNode {
  id: string;
  exchange: string;
  provider: string;
  region: string;
  lat: number;
  lng: number;
  city: string;
  currentLatencyMs: number;
  avgLatency24hMs: number;
}
export interface LatencyConnection {
  src: ExchangeNode;
  dest: ExchangeNode;
  latencyMs: number;
}
export interface RadarLocation {
  name: string;
  region: string;
  subregion: string;
  latitude: string; // Cloudflare returns lat/lng as strings
  longitude: string;
  alpha2: string; // 2-letter ISO country code
}
