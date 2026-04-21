import type {
  IndexData,
  MarketResponse,
  MoodData,
  SectorData,
  SnapshotData,
  StockData,
} from "@/types/market";

// ---------------------------------------------------------------------------
// Mock data generators — replaced by real FastAPI calls when backend is live
// ---------------------------------------------------------------------------

function randomSparkline(base: number, points: number): number[] {
  const result: number[] = [];
  let val = base;
  for (let i = 0; i < points; i++) {
    val += (Math.random() - 0.48) * base * 0.003;
    result.push(Math.round(val * 100) / 100);
  }
  return result;
}

const MOCK_INDICES: IndexData[] = [
  {
    ticker: "NIFTY 50",
    symbol: "NIFTY",
    price: 24350.75,
    change: 127.45,
    changePercent: 0.53,
    sparkline: randomSparkline(24350, 30),
    updatedAt: new Date().toISOString(),
  },
  {
    ticker: "BANK NIFTY",
    symbol: "BANKNIFTY",
    price: 51872.3,
    change: -234.1,
    changePercent: -0.45,
    sparkline: randomSparkline(51872, 30),
    updatedAt: new Date().toISOString(),
  },
  {
    ticker: "FIN NIFTY",
    symbol: "FINNIFTY",
    price: 23195.6,
    change: 78.25,
    changePercent: 0.34,
    sparkline: randomSparkline(23195, 30),
    updatedAt: new Date().toISOString(),
  },
  {
    ticker: "INDIA VIX",
    symbol: "VIX",
    price: 14.52,
    change: -0.87,
    changePercent: -5.65,
    sparkline: randomSparkline(14.5, 30),
    updatedAt: new Date().toISOString(),
  },
];

const MOCK_SNAPSHOT: SnapshotData = {
  pcr: 1.23,
  vix: {
    value: 14.52,
    status: "Normal",
    history: [15.2, 14.8, 13.9, 14.5, 15.1, 14.3, 14.52],
  },
  fii: { value: 1245, previous: 890 },
  dii: { value: -672, previous: 1120 },
  breadth: { advancing: 1250, unchanged: 340, declining: 890 },
  updatedAt: new Date().toISOString(),
};

const MOCK_MOOD: MoodData = {
  score: 68,
  label: "Bullish",
  updatedAt: new Date().toISOString(),
};

const MOCK_GAINERS: StockData[] = [
  {
    rank: 1,
    symbol: "RELIANCE",
    sector: "Energy",
    price: 2850.5,
    change: 72.3,
    changePercent: 2.6,
  },
  { rank: 2, symbol: "TCS", sector: "IT", price: 3920.15, change: 85.4, changePercent: 2.23 },
  {
    rank: 3,
    symbol: "HDFCBANK",
    sector: "Banking",
    price: 1685.0,
    change: 32.75,
    changePercent: 1.98,
  },
  { rank: 4, symbol: "INFY", sector: "IT", price: 1542.8, change: 28.6, changePercent: 1.89 },
  {
    rank: 5,
    symbol: "BAJFINANCE",
    sector: "Finance",
    price: 7245.0,
    change: 118.5,
    changePercent: 1.66,
  },
];

const MOCK_LOSERS: StockData[] = [
  {
    rank: 1,
    symbol: "TATAMOTORS",
    sector: "Auto",
    price: 645.3,
    change: -18.7,
    changePercent: -2.82,
  },
  {
    rank: 2,
    symbol: "ADANIENT",
    sector: "Infra",
    price: 2415.0,
    change: -58.3,
    changePercent: -2.36,
  },
  {
    rank: 3,
    symbol: "SBIN",
    sector: "Banking",
    price: 812.45,
    change: -16.9,
    changePercent: -2.04,
  },
  {
    rank: 4,
    symbol: "MARUTI",
    sector: "Auto",
    price: 12450.0,
    change: -215.0,
    changePercent: -1.7,
  },
  {
    rank: 5,
    symbol: "COALINDIA",
    sector: "Mining",
    price: 435.6,
    change: -6.8,
    changePercent: -1.54,
  },
];

const MOCK_SECTORS: SectorData[] = [
  { name: "IT", change: 2.3, weight: 15, topStock: "TCS" },
  { name: "Pharma", change: 1.8, weight: 8, topStock: "SUNPHARMA" },
  { name: "Energy", change: 1.2, weight: 12, topStock: "RELIANCE" },
  { name: "FMCG", change: 0.4, weight: 10, topStock: "HINDUNILVR" },
  { name: "Metal", change: -0.3, weight: 6, topStock: "TATASTEEL" },
  { name: "Realty", change: -0.8, weight: 3, topStock: "DLF" },
  { name: "Banking", change: -1.1, weight: 25, topStock: "HDFCBANK" },
  { name: "Auto", change: -1.9, weight: 10, topStock: "TATAMOTORS" },
  { name: "Infra", change: -2.2, weight: 5, topStock: "ADANIENT" },
  { name: "Media", change: 0.1, weight: 2, topStock: "ZEEL" },
];

// ---------------------------------------------------------------------------
// Public API functions — swap to apiFetch when FastAPI is ready
// ---------------------------------------------------------------------------

export async function getIndices(): Promise<MarketResponse<IndexData[]>> {
  // TODO: return apiFetch<MarketResponse<IndexData[]>>("/api/market/indices", { revalidate: 15, tags: ["indices"] });
  return { data: MOCK_INDICES, updatedAt: new Date().toISOString(), stale: false };
}

export async function getSnapshot(): Promise<MarketResponse<SnapshotData>> {
  return { data: MOCK_SNAPSHOT, updatedAt: new Date().toISOString(), stale: false };
}

export async function getMood(): Promise<MarketResponse<MoodData>> {
  return { data: MOCK_MOOD, updatedAt: new Date().toISOString(), stale: false };
}

export async function getGainers(): Promise<MarketResponse<StockData[]>> {
  return { data: MOCK_GAINERS, updatedAt: new Date().toISOString(), stale: false };
}

export async function getLosers(): Promise<MarketResponse<StockData[]>> {
  return { data: MOCK_LOSERS, updatedAt: new Date().toISOString(), stale: false };
}

export async function getSectors(): Promise<MarketResponse<SectorData[]>> {
  return { data: MOCK_SECTORS, updatedAt: new Date().toISOString(), stale: false };
}
