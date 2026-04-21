import type { WatchlistResponse, WatchlistStockData } from "@/types/watchlist";

/** In-memory mock watchlist store */
let mockItems: WatchlistStockData[] = [
  {
    symbol: "RELIANCE",
    price: 2845.6,
    change: 32.15,
    changePercent: 1.14,
    volume: 12_450_000,
    addedAt: new Date(Date.now() - 86_400_000 * 3).toISOString(),
  },
  {
    symbol: "HDFCBANK",
    price: 1672.35,
    change: -8.9,
    changePercent: -0.53,
    volume: 8_320_000,
    addedAt: new Date(Date.now() - 86_400_000 * 2).toISOString(),
  },
  {
    symbol: "INFY",
    price: 1534.2,
    change: 18.45,
    changePercent: 1.22,
    volume: 6_780_000,
    addedAt: new Date(Date.now() - 86_400_000).toISOString(),
  },
];

function addJitter(stock: WatchlistStockData): WatchlistStockData {
  const jitter = (Math.random() - 0.5) * 2;
  const newPrice = Number.parseFloat((stock.price + jitter).toFixed(2));
  const newChange = Number.parseFloat((stock.change + (Math.random() - 0.5) * 0.5).toFixed(2));
  return {
    ...stock,
    price: newPrice,
    change: newChange,
    changePercent: Number.parseFloat(((newChange / (newPrice - newChange)) * 100).toFixed(2)),
  };
}

export async function getWatchlist(): Promise<WatchlistResponse> {
  // Apply small price jitter to simulate live updates
  const data = mockItems.map(addJitter);
  return {
    data,
    updatedAt: new Date().toISOString(),
    stale: false,
    count: data.length,
  };
}

export async function addToWatchlist(
  symbol: string,
): Promise<{ success: boolean; error?: string }> {
  if (mockItems.some((item) => item.symbol === symbol)) {
    return { success: false, error: "Already in watchlist" };
  }
  const newItem: WatchlistStockData = {
    symbol,
    price: 1000 + Math.random() * 2000,
    change: (Math.random() - 0.5) * 40,
    changePercent: (Math.random() - 0.5) * 3,
    volume: Math.round(1_000_000 + Math.random() * 15_000_000),
    addedAt: new Date().toISOString(),
  };
  newItem.price = Number.parseFloat(newItem.price.toFixed(2));
  newItem.change = Number.parseFloat(newItem.change.toFixed(2));
  newItem.changePercent = Number.parseFloat(newItem.changePercent.toFixed(2));
  mockItems = [newItem, ...mockItems];
  return { success: true };
}

export async function removeFromWatchlist(symbol: string): Promise<{ success: boolean }> {
  mockItems = mockItems.filter((item) => item.symbol !== symbol);
  return { success: true };
}
