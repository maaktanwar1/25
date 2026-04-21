/** SEBI compliance and Indian market regulatory utilities */

/** NSE market hours: 9:15 AM to 3:30 PM IST */
export const MARKET_OPEN_HOUR = 9;
export const MARKET_OPEN_MINUTE = 15;
export const MARKET_CLOSE_HOUR = 15;
export const MARKET_CLOSE_MINUTE = 30;

/** NSE holidays for 2026 (sample) */
const NSE_HOLIDAYS_2026 = new Set([
  "2026-01-26", // Republic Day
  "2026-03-10", // Holi
  "2026-03-30", // Id-ul-Fitr
  "2026-04-02", // Ram Navami
  "2026-04-06", // Mahavir Jayanti
  "2026-04-14", // Dr. Ambedkar Jayanti
  "2026-05-01", // Maharashtra Day
  "2026-06-05", // Id-ul-Zuha
  "2026-07-06", // Muharram
  "2026-08-15", // Independence Day
  "2026-08-19", // Ganesh Chaturthi
  "2026-10-02", // Mahatma Gandhi Jayanti
  "2026-10-20", // Dussehra
  "2026-11-09", // Diwali (Lakshmi Puja)
  "2026-11-10", // Diwali (Balipratipada)
  "2026-11-30", // Guru Nanak Jayanti
  "2026-12-25", // Christmas
]);

/** Check if a given date is a trading day (not weekend, not holiday) */
export function isTradingDay(date: Date): boolean {
  const day = date.getDay();
  if (day === 0 || day === 6) return false; // Weekend
  const key = toISTDateKey(date);
  return !NSE_HOLIDAYS_2026.has(key);
}

/** Check if market is currently open (IST) */
export function isMarketOpen(now?: Date): boolean {
  const date = now ?? new Date();
  if (!isTradingDay(date)) return false;

  const ist = getISTTime(date);
  const minutesFromMidnight = ist.hours * 60 + ist.minutes;
  const openMinutes = MARKET_OPEN_HOUR * 60 + MARKET_OPEN_MINUTE;
  const closeMinutes = MARKET_CLOSE_HOUR * 60 + MARKET_CLOSE_MINUTE;

  return minutesFromMidnight >= openMinutes && minutesFromMidnight < closeMinutes;
}

/** Get IST hours/minutes from a UTC Date */
export function getISTTime(date: Date): { hours: number; minutes: number } {
  const utcMs = date.getTime();
  const istMs = utcMs + 5.5 * 60 * 60 * 1000;
  const ist = new Date(istMs);
  return {
    hours: ist.getUTCHours(),
    minutes: ist.getUTCMinutes(),
  };
}

/** Convert Date to IST date key (YYYY-MM-DD) */
export function toISTDateKey(date: Date): string {
  const utcMs = date.getTime();
  const istMs = utcMs + 5.5 * 60 * 60 * 1000;
  return new Date(istMs).toISOString().slice(0, 10);
}

/** SEBI lot sizes for major F&O instruments */
export const LOT_SIZES: Record<string, number> = {
  NIFTY: 25,
  BANKNIFTY: 15,
  FINNIFTY: 25,
  MIDCPNIFTY: 50,
  SENSEX: 10,
};

/** Get lot size for a symbol, defaults to 1 for unknown */
export function getLotSize(symbol: string): number {
  return LOT_SIZES[symbol.toUpperCase()] ?? 1;
}

/** Validate that a strike price is a valid round number for the instrument */
export function isValidStrike(symbol: string, strike: number): boolean {
  const upper = symbol.toUpperCase();
  if (upper === "NIFTY" || upper === "FINNIFTY" || upper === "MIDCPNIFTY") {
    return strike % 50 === 0;
  }
  if (upper === "BANKNIFTY") {
    return strike % 100 === 0;
  }
  if (upper === "SENSEX") {
    return strike % 100 === 0;
  }
  return strike % 50 === 0; // default
}

/** SEBI disclaimer text */
export const SEBI_DISCLAIMER =
  "Investment in securities market are subject to market risks. Read all the related documents carefully before investing. Registration granted by SEBI is not a guarantee of returns on investment.";
