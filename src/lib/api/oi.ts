import { sum } from "@/lib/array/safe";
import type { OIChainData, OIChainResponse, OIIndex } from "@/types/oi";

function generateStrikes(atm: number, step: number, maxPain: number): OIChainData["strikes"] {
  const strikes: OIChainData["strikes"] = [];
  const start = atm - 7 * step;

  // Pre-generate OI values for finding max
  const rawRows: {
    strike: number;
    callOI: number;
    callOIChg: number;
    putOI: number;
    putOIChg: number;
    pcr: number;
  }[] = [];

  for (let i = 0; i < 15; i++) {
    const strike = start + i * step;
    const distFromATM = Math.abs(strike - atm) / step;

    // OI tends to be higher near ATM, with calls higher above ATM and puts higher below
    const callBase =
      strike >= atm ? 800_000 + Math.random() * 400_000 : 300_000 + Math.random() * 200_000;
    const putBase =
      strike <= atm ? 700_000 + Math.random() * 500_000 : 200_000 + Math.random() * 150_000;

    // Reduce OI for far-from-ATM strikes
    const decay = Math.max(0.3, 1 - distFromATM * 0.08);
    const callOI = Math.round(callBase * decay);
    const putOI = Math.round(putBase * decay);

    rawRows.push({
      strike,
      callOI,
      callOIChg: Math.round((Math.random() - 0.4) * 100_000),
      putOI,
      putOIChg: Math.round((Math.random() - 0.45) * 120_000),
      pcr: putOI / Math.max(callOI, 1),
    });
  }

  let maxCallOIVal = 0;
  let maxPutOIVal = 0;
  let maxCallIdx = 0;
  let maxPutIdx = 0;

  for (let i = 0; i < rawRows.length; i++) {
    const row = rawRows[i];
    if (row && row.callOI > maxCallOIVal) {
      maxCallOIVal = row.callOI;
      maxCallIdx = i;
    }
    if (row && row.putOI > maxPutOIVal) {
      maxPutOIVal = row.putOI;
      maxPutIdx = i;
    }
  }

  for (let i = 0; i < rawRows.length; i++) {
    const row = rawRows[i];
    if (!row) continue;
    strikes.push({
      ...row,
      isATM: row.strike === atm,
      isMaxPain: row.strike === maxPain,
      isMaxCallOI: i === maxCallIdx,
      isMaxPutOI: i === maxPutIdx,
    });
  }

  return strikes;
}

function mockChainData(index: OIIndex): OIChainData {
  const configs: Record<OIIndex, { spot: number; atm: number; step: number; maxPain: number }> = {
    NIFTY: { spot: 24350.75, atm: 24350, step: 50, maxPain: 24300 },
    BANKNIFTY: { spot: 51872.3, atm: 51900, step: 100, maxPain: 51800 },
    FINNIFTY: { spot: 23195.6, atm: 23200, step: 50, maxPain: 23150 },
  };

  const cfg = configs[index];
  const strikes = generateStrikes(cfg.atm, cfg.step, cfg.maxPain);

  const totalCallOI = sum(strikes.map((s) => s.callOI));
  const totalPutOI = sum(strikes.map((s) => s.putOI));

  return {
    index,
    spotPrice: cfg.spot,
    atmStrike: cfg.atm,
    maxPainStrike: cfg.maxPain,
    totalCallOI,
    totalPutOI,
    pcr: totalPutOI / Math.max(totalCallOI, 1),
    strikes,
    updatedAt: new Date().toISOString(),
  };
}

export async function getOIChain(index: OIIndex): Promise<OIChainResponse> {
  // TODO: swap to apiFetch(`/oi/chain?index=${index}`) when FastAPI ready
  const data = mockChainData(index);
  return {
    data,
    updatedAt: data.updatedAt,
    stale: false,
  };
}
