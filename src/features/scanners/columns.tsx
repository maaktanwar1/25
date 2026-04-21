import { AnimatedPrice } from "@/components/ui/AnimatedPrice";
import type { ColumnDef, ScannerStockData, SwingSignalData } from "@/types/scanner";
import { formatVolume } from "./ScannerTable";

function ChangeCell({ value }: { value: number }) {
  return (
    <span className={`font-data text-sm font-semibold ${value >= 0 ? "text-bull" : "text-bear"}`}>
      {value >= 0 ? "+" : ""}
      {value.toFixed(2)}%
    </span>
  );
}

function SymbolCell({ symbol }: { symbol: string }) {
  return (
    <span
      className="font-data text-sm font-semibold text-text"
      style={{ viewTransitionName: `symbol-${symbol}` }}
    >
      {symbol}
    </span>
  );
}

function SectorTag({ sector }: { sector?: string }) {
  if (!sector) return null;
  return (
    <span className="rounded bg-surface-3 px-1.5 py-0.5 text-xs text-text-muted">{sector}</span>
  );
}

function StarRating({ strength }: { strength: number }) {
  return (
    <span className="text-xs text-accent-gold">
      {"★".repeat(strength)}
      {"☆".repeat(5 - strength)}
    </span>
  );
}

// --- Column sets ---

export const gainersColumns: ColumnDef<ScannerStockData>[] = [
  {
    key: "rank",
    header: "#",
    align: "center",
    className: "w-12",
    sortable: false,
    render: (row) => <span className="text-xs text-text-muted">{row.rank}</span>,
    sortValue: (row) => row.rank,
  },
  {
    key: "symbol",
    header: "Symbol",
    sortable: true,
    render: (row) => (
      <div className="flex items-center gap-2">
        <SymbolCell symbol={row.symbol} />
        <SectorTag sector={row.sector} />
      </div>
    ),
    sortValue: (row) => row.symbol,
  },
  {
    key: "price",
    header: "LTP",
    align: "right",
    sortable: true,
    render: (row) => <AnimatedPrice value={row.price} size="sm" currency="INR" />,
    sortValue: (row) => row.price,
  },
  {
    key: "change",
    header: "Change",
    align: "right",
    sortable: true,
    render: (row) => (
      <span className={`font-data text-sm ${row.change >= 0 ? "text-bull" : "text-bear"}`}>
        {row.change >= 0 ? "+" : ""}
        {row.change.toFixed(2)}
      </span>
    ),
    sortValue: (row) => row.change,
  },
  {
    key: "changePercent",
    header: "% Change",
    align: "right",
    sortable: true,
    render: (row) => <ChangeCell value={row.changePercent} />,
    sortValue: (row) => row.changePercent,
  },
  {
    key: "volume",
    header: "Volume",
    align: "right",
    sortable: true,
    render: (row) => (
      <span className="font-data text-sm text-text-muted">{formatVolume(row.volume)}</span>
    ),
    sortValue: (row) => row.volume,
  },
];

export const losersColumns = gainersColumns;

const rankCol = gainersColumns[0] as ColumnDef<ScannerStockData>;
const symbolCol = gainersColumns[1] as ColumnDef<ScannerStockData>;
const priceCol = gainersColumns[2] as ColumnDef<ScannerStockData>;
const pctChangeCol = gainersColumns[4] as ColumnDef<ScannerStockData>;
const volumeCol = gainersColumns[5] as ColumnDef<ScannerStockData>;

export const highVolumeColumns: ColumnDef<ScannerStockData>[] = [
  rankCol,
  symbolCol,
  priceCol,
  pctChangeCol,
  volumeCol,
  {
    key: "volumeRatio",
    header: "Vol Ratio",
    align: "right",
    sortable: true,
    render: (row) => (
      <span
        className={`font-data text-sm font-semibold ${
          (row.volumeRatio ?? 1) >= 2 ? "text-accent-gold" : "text-text-muted"
        }`}
      >
        {(row.volumeRatio ?? 1).toFixed(2)}x
      </span>
    ),
    sortValue: (row) => row.volumeRatio ?? 1,
  },
];

export const swingSignalColumns: ColumnDef<SwingSignalData>[] = [
  {
    key: "rank",
    header: "#",
    align: "center",
    className: "w-12",
    sortable: false,
    render: (row) => <span className="text-xs text-text-muted">{row.rank}</span>,
    sortValue: (row) => row.rank,
  },
  {
    key: "symbol",
    header: "Symbol",
    sortable: true,
    render: (row) => (
      <div className="flex items-center gap-2">
        <SymbolCell symbol={row.symbol} />
        <SectorTag sector={row.sector} />
      </div>
    ),
    sortValue: (row) => row.symbol,
  },
  {
    key: "signal",
    header: "Signal",
    sortable: true,
    render: (row) => (
      <span
        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
          row.signal === "Bullish" ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear"
        }`}
      >
        {row.signal}
      </span>
    ),
    sortValue: (row) => row.signal,
  },
  {
    key: "strength",
    header: "Strength",
    align: "center",
    sortable: true,
    render: (row) => <StarRating strength={row.strength} />,
    sortValue: (row) => row.strength,
  },
  {
    key: "entry",
    header: "Entry",
    align: "right",
    sortable: true,
    render: (row) => (
      <span className="font-data text-sm text-text">{row.entry ? `₹${row.entry.toLocaleString("en-IN")}` : "\u2014"}</span>
    ),
    sortValue: (row) => row.entry,
  },
  {
    key: "stop",
    header: "Stop",
    align: "right",
    sortable: true,
    render: (row) => (
      <span className="font-data text-sm text-bear">{row.stop ? `₹${row.stop.toLocaleString("en-IN")}` : "\u2014"}</span>
    ),
    sortValue: (row) => row.stop,
  },
  {
    key: "target",
    header: "Target",
    align: "right",
    sortable: true,
    render: (row) => (
      <span className="font-data text-sm text-bull">{row.target ? `₹${row.target.toLocaleString("en-IN")}` : "\u2014"}</span>
    ),
    sortValue: (row) => row.target,
  },
  {
    key: "rr",
    header: "R:R",
    align: "right",
    sortable: true,
    render: (row) => (
      <span className="font-data text-sm font-semibold text-accent-gold">{row.rr.toFixed(2)}</span>
    ),
    sortValue: (row) => row.rr,
  },
];
