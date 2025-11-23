import { ExchangeNode, LatencyConnection } from "../types/data";

export const exchangeNodes: ExchangeNode[] = [
  {
    id: "binance-tokyo",
    exchange: "Binance",
    provider: "AWS",
    region: "ap-northeast-1",
    lat: 35.6762,
    lng: 139.6503,
    city: "Tokyo, Japan",
    currentLatencyMs: 38,
    avgLatency24hMs: 42,
  },
  {
    id: "okx-singapore",
    exchange: "OKX",
    provider: "GCP",
    region: "asia-southeast1",
    lat: 1.3521,
    lng: 103.8198,
    city: "Singapore",
    currentLatencyMs: 44,
    avgLatency24hMs: 47,
  },
  {
    id: "deribit-amsterdam",
    exchange: "Deribit",
    provider: "Azure",
    region: "west-europe",
    lat: 52.3676,
    lng: 4.9041,
    city: "Amsterdam, Netherlands",
    currentLatencyMs: 61,
    avgLatency24hMs: 58,
  },
  {
    id: "bybit-frankfurt",
    exchange: "Bybit",
    provider: "AWS",
    region: "eu-central-1",
    lat: 50.1109,
    lng: 8.6821,
    city: "Frankfurt, Germany",
    currentLatencyMs: 50,
    avgLatency24hMs: 49,
  },
  {
    id: "coinbase-virginia",
    exchange: "Coinbase",
    provider: "AWS",
    region: "us-east-1",
    lat: 37.4316,
    lng: -78.6569,
    city: "Virginia, USA",
    currentLatencyMs: 29,
    avgLatency24hMs: 35,
  },
  {
    id: "kraken-california",
    exchange: "Kraken",
    provider: "GCP",
    region: "us-west1",
    lat: 36.7783,
    lng: -119.4179,
    city: "California, USA",
    currentLatencyMs: 33,
    avgLatency24hMs: 37,
  },
  {
    id: "bitfinex-hongkong",
    exchange: "Bitfinex",
    provider: "Azure",
    region: "east-asia",
    lat: 22.3193,
    lng: 114.1694,
    city: "Hong Kong",
    currentLatencyMs: 48,
    avgLatency24hMs: 51,
  },
];
export const latencyConnections: LatencyConnection[] = [
  {
    src: exchangeNodes[0], // Binance Tokyo
    dest: exchangeNodes[1], // OKX Singapore
    latencyMs: 48,
  },
  {
    src: exchangeNodes[2], // Deribit
    dest: exchangeNodes[3], // Bybit
    latencyMs: 84,
  },
  {
    src: exchangeNodes[4], // Coinbase
    dest: exchangeNodes[5], // Kraken
    latencyMs: 61,
  },
  {
    src: exchangeNodes[1], // OKX
    dest: exchangeNodes[6], // Bitfinex
    latencyMs: 195,
  },
];
