import type {
  MoodDetailData,
  MoodDetailResponse,
  MoodFeedEntry,
  MoodFeedResponse,
  MoodHistoryPoint,
  MoodHistoryResponse,
} from "@/types/mood";

function mockMoodDetail(): MoodDetailData {
  return {
    score: 68,
    label: "Bullish",
    inputs: [
      {
        key: "pcr",
        label: "Put-Call Ratio",
        value: 1.18,
        status: "Bullish",
        contribution: 20,
        interpretation:
          "PCR above 1 indicates higher Put writing, suggesting market participants expect support to hold.",
        history: [0.95, 1.02, 1.08, 0.99, 1.12, 1.15, 1.18],
      },
      {
        key: "vix",
        label: "India VIX",
        value: 13.42,
        status: "Low",
        contribution: 18,
        interpretation:
          "VIX below 15 signals low fear. Markets tend to grind higher in low-volatility regimes.",
        history: [15.8, 14.9, 14.2, 13.8, 13.5, 13.6, 13.42],
      },
      {
        key: "fii",
        label: "FII Flow",
        value: 1245,
        status: "Net Buyer",
        contribution: 15,
        interpretation:
          "Foreign institutional investors are net buyers at ₹1,245 Cr, providing upward momentum.",
        history: [-820, -450, 230, 560, 890, 1100, 1245],
      },
      {
        key: "breadth",
        label: "Market Breadth",
        value: 68,
        status: "Positive",
        contribution: 15,
        interpretation:
          "68% of F&O stocks are advancing — broad-based rally, not concentrated in a few names.",
        history: [52, 55, 58, 62, 60, 65, 68],
      },
    ],
    updatedAt: new Date().toISOString(),
  };
}

function mockHistory(): MoodHistoryPoint[] {
  const points: MoodHistoryPoint[] = [];
  const now = new Date();
  const events: Record<number, string> = {
    5: "RBI policy unchanged",
    12: "FII selling spike",
    20: "Q4 earnings beat",
    25: "Global risk-off",
  };

  for (let i = 30; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const base = 55 + Math.sin(i * 0.3) * 15 + (Math.random() - 0.5) * 10;
    const score = Math.round(Math.max(10, Math.min(90, base)));
    const point: MoodHistoryPoint = {
      date: date.toISOString().split("T")[0] as string,
      score,
    };
    if (events[i]) {
      point.event = events[i];
    }
    points.push(point);
  }
  return points;
}

function mockFeed(): MoodFeedEntry[] {
  return [
    {
      id: "f1",
      timestamp: new Date(Date.now() - 2 * 3600_000).toISOString(),
      oldScore: 55,
      newScore: 68,
      cause: "FII turned net buyer + VIX dropped below 14",
    },
    {
      id: "f2",
      timestamp: new Date(Date.now() - 26 * 3600_000).toISOString(),
      oldScore: 62,
      newScore: 55,
      cause: "Breadth weakened as midcaps corrected 1.5%",
    },
    {
      id: "f3",
      timestamp: new Date(Date.now() - 74 * 3600_000).toISOString(),
      oldScore: 48,
      newScore: 62,
      cause: "PCR spiked above 1.1 with heavy Put writing at support",
    },
    {
      id: "f4",
      timestamp: new Date(Date.now() - 120 * 3600_000).toISOString(),
      oldScore: 60,
      newScore: 48,
      cause: "Global risk-off: US yields surged, FII outflows ₹2,100 Cr",
    },
  ];
}

export async function getMoodDetail(): Promise<MoodDetailResponse> {
  const data = mockMoodDetail();
  return { data, updatedAt: data.updatedAt, stale: false };
}

export async function getMoodHistory(): Promise<MoodHistoryResponse> {
  const data = mockHistory();
  return { data, updatedAt: new Date().toISOString(), stale: false };
}

export async function getMoodFeed(): Promise<MoodFeedResponse> {
  const data = mockFeed();
  return { data, updatedAt: new Date().toISOString(), stale: false };
}
