import type {
  CourseData,
  CourseDetailResponse,
  CourseListResponse,
  CourseStats,
} from "@/types/learn";

const COURSES: CourseData[] = [
  {
    slug: "price-action-basics",
    title: "Price Action Basics",
    description:
      "Learn to read price charts like a pro. Understand candlestick patterns, support/resistance, and trend identification without indicators.",
    initials: "PA",
    gradient: "from-emerald-600 to-teal-500",
    requiredPlan: "free",
    lessonCount: 8,
    completedCount: 3,
    enrolled: true,
    lessons: [
      {
        slug: "what-is-price-action",
        title: "What is Price Action?",
        order: 1,
        durationMinutes: 12,
        completed: true,
      },
      {
        slug: "candlestick-anatomy",
        title: "Candlestick Anatomy",
        order: 2,
        durationMinutes: 15,
        completed: true,
      },
      {
        slug: "support-resistance",
        title: "Support & Resistance Levels",
        order: 3,
        durationMinutes: 18,
        completed: true,
      },
      {
        slug: "trend-identification",
        title: "Trend Identification",
        order: 4,
        durationMinutes: 14,
        completed: false,
      },
      {
        slug: "reversal-patterns",
        title: "Reversal Patterns",
        order: 5,
        durationMinutes: 20,
        completed: false,
      },
      {
        slug: "continuation-patterns",
        title: "Continuation Patterns",
        order: 6,
        durationMinutes: 16,
        completed: false,
      },
      {
        slug: "volume-analysis",
        title: "Volume Analysis",
        order: 7,
        durationMinutes: 13,
        completed: false,
      },
      {
        slug: "putting-it-together",
        title: "Putting It All Together",
        order: 8,
        durationMinutes: 22,
        completed: false,
      },
    ],
  },
  {
    slug: "intermediate-swing-trading",
    title: "Intermediate Swing Trading",
    description:
      "Master multi-day setups, risk management, and position sizing for consistent swing trading in Indian F&O markets.",
    initials: "ST",
    gradient: "from-amber-600 to-yellow-500",
    requiredPlan: "pro",
    lessonCount: 12,
    completedCount: 0,
    enrolled: false,
    lessons: [
      {
        slug: "swing-vs-intraday",
        title: "Swing vs Intraday Trading",
        order: 1,
        durationMinutes: 10,
        completed: false,
      },
      {
        slug: "timeframe-selection",
        title: "Timeframe Selection",
        order: 2,
        durationMinutes: 14,
        completed: false,
      },
      {
        slug: "entry-criteria",
        title: "Entry Criteria & Setup Filters",
        order: 3,
        durationMinutes: 18,
        completed: false,
      },
      {
        slug: "stop-loss-placement",
        title: "Stop Loss Placement",
        order: 4,
        durationMinutes: 15,
        completed: false,
      },
      {
        slug: "position-sizing",
        title: "Position Sizing & Risk",
        order: 5,
        durationMinutes: 20,
        completed: false,
      },
      {
        slug: "sector-rotation",
        title: "Sector Rotation for Swing",
        order: 6,
        durationMinutes: 16,
        completed: false,
      },
      {
        slug: "gap-trading",
        title: "Gap Trading Strategies",
        order: 7,
        durationMinutes: 12,
        completed: false,
      },
      {
        slug: "earnings-season",
        title: "Trading Earnings Season",
        order: 8,
        durationMinutes: 17,
        completed: false,
      },
      {
        slug: "multi-leg-setups",
        title: "Multi-Leg Setups",
        order: 9,
        durationMinutes: 22,
        completed: false,
      },
      {
        slug: "journaling",
        title: "Trade Journaling",
        order: 10,
        durationMinutes: 11,
        completed: false,
      },
      {
        slug: "psychology",
        title: "Trading Psychology",
        order: 11,
        durationMinutes: 19,
        completed: false,
      },
      {
        slug: "building-system",
        title: "Building Your System",
        order: 12,
        durationMinutes: 25,
        completed: false,
      },
    ],
  },
  {
    slug: "advanced-options-strategies",
    title: "Advanced Options Strategies",
    description:
      "Deep dive into multi-leg option strategies, Greeks, IV analysis, and payoff diagrams for NIFTY & BANKNIFTY.",
    initials: "AO",
    gradient: "from-rose-600 to-orange-500",
    requiredPlan: "premium",
    lessonCount: 15,
    completedCount: 0,
    enrolled: false,
    lessons: [
      {
        slug: "options-refresher",
        title: "Options Refresher",
        order: 1,
        durationMinutes: 15,
        completed: false,
      },
      {
        slug: "greeks-deep-dive",
        title: "The Greeks Deep Dive",
        order: 2,
        durationMinutes: 25,
        completed: false,
      },
      {
        slug: "iv-analysis",
        title: "Implied Volatility Analysis",
        order: 3,
        durationMinutes: 20,
        completed: false,
      },
      {
        slug: "bull-call-spread",
        title: "Bull Call Spread",
        order: 4,
        durationMinutes: 18,
        completed: false,
      },
      {
        slug: "bear-put-spread",
        title: "Bear Put Spread",
        order: 5,
        durationMinutes: 18,
        completed: false,
      },
      {
        slug: "iron-condor",
        title: "Iron Condor",
        order: 6,
        durationMinutes: 22,
        completed: false,
      },
      {
        slug: "straddle-strangle",
        title: "Straddle & Strangle",
        order: 7,
        durationMinutes: 20,
        completed: false,
      },
      {
        slug: "butterfly",
        title: "Butterfly Spreads",
        order: 8,
        durationMinutes: 19,
        completed: false,
      },
      {
        slug: "ratio-spreads",
        title: "Ratio Spreads",
        order: 9,
        durationMinutes: 17,
        completed: false,
      },
      {
        slug: "calendar-spreads",
        title: "Calendar Spreads",
        order: 10,
        durationMinutes: 21,
        completed: false,
      },
      {
        slug: "adjustments",
        title: "Trade Adjustments",
        order: 11,
        durationMinutes: 24,
        completed: false,
      },
      {
        slug: "expiry-trading",
        title: "Expiry Day Trading",
        order: 12,
        durationMinutes: 20,
        completed: false,
      },
      {
        slug: "oi-pcr-strategy",
        title: "OI & PCR Based Strategy",
        order: 13,
        durationMinutes: 18,
        completed: false,
      },
      {
        slug: "risk-management",
        title: "Options Risk Management",
        order: 14,
        durationMinutes: 22,
        completed: false,
      },
      {
        slug: "real-trades",
        title: "Real Trade Walkthroughs",
        order: 15,
        durationMinutes: 30,
        completed: false,
      },
    ],
  },
  {
    slug: "market-structure-trends",
    title: "Market Structure & Trends",
    description:
      "Understand how Indian markets move — FII/DII flows, global correlations, sector cycles, and institutional behavior.",
    initials: "MS",
    gradient: "from-amber-600 to-orange-500",
    requiredPlan: "pro",
    lessonCount: 10,
    completedCount: 0,
    enrolled: false,
    lessons: [
      {
        slug: "market-participants",
        title: "Market Participants",
        order: 1,
        durationMinutes: 14,
        completed: false,
      },
      {
        slug: "fii-dii-flows",
        title: "FII/DII Flows",
        order: 2,
        durationMinutes: 16,
        completed: false,
      },
      {
        slug: "global-correlations",
        title: "Global Correlations",
        order: 3,
        durationMinutes: 18,
        completed: false,
      },
      {
        slug: "sector-cycles",
        title: "Sector Cycles",
        order: 4,
        durationMinutes: 15,
        completed: false,
      },
      {
        slug: "monetary-policy",
        title: "RBI & Monetary Policy",
        order: 5,
        durationMinutes: 20,
        completed: false,
      },
      {
        slug: "budget-impact",
        title: "Union Budget Impact",
        order: 6,
        durationMinutes: 17,
        completed: false,
      },
      {
        slug: "derivatives-data",
        title: "Derivatives Data Reading",
        order: 7,
        durationMinutes: 22,
        completed: false,
      },
      {
        slug: "institutional-patterns",
        title: "Institutional Patterns",
        order: 8,
        durationMinutes: 19,
        completed: false,
      },
      {
        slug: "sentiment-indicators",
        title: "Sentiment Indicators",
        order: 9,
        durationMinutes: 16,
        completed: false,
      },
      {
        slug: "macro-framework",
        title: "Building a Macro Framework",
        order: 10,
        durationMinutes: 25,
        completed: false,
      },
    ],
  },
];

/** Lesson content (mock — in production would come from MDX) */
const LESSON_CONTENT: Record<string, string> = {
  "what-is-price-action":
    "Price action trading is a methodology that relies on historical prices to make trading decisions. Unlike indicator-based trading, price action focuses on the raw price movement of a security.\n\n## Key Principles\n\n1. **Price discounts everything** — all known information is already reflected in the price.\n2. **History tends to repeat** — patterns that worked before often work again.\n3. **Context matters** — the same pattern can mean different things depending on where it forms.\n\n## Why Price Action for Indian Markets?\n\nIndian F&O markets are highly liquid, making price action patterns more reliable. NIFTY and BANKNIFTY futures provide clean charts with well-defined support and resistance levels.",
  "candlestick-anatomy":
    "Every candlestick tells a story of the battle between buyers and sellers during a specific time period.\n\n## Components\n\n- **Open** — the first traded price\n- **Close** — the last traded price\n- **High** — the highest price reached\n- **Low** — the lowest price reached\n- **Body** — the area between open and close\n- **Wicks/Shadows** — the lines extending above and below the body\n\n## Bullish vs Bearish\n\nA green (bullish) candle means close > open. A red (bearish) candle means close < open. The body size shows conviction — larger bodies indicate stronger moves.",
  "support-resistance":
    "Support and resistance are the most fundamental concepts in price action trading.\n\n## Support Levels\n\nA support level is a price point where buying interest is strong enough to prevent further decline. Think of it as a floor.\n\n## Resistance Levels\n\nA resistance level is a price point where selling pressure prevents further advance. Think of it as a ceiling.\n\n## Key Rules\n\n1. The more times a level is tested, the stronger it becomes\n2. When support breaks, it often becomes resistance (and vice versa)\n3. Round numbers (e.g., NIFTY 22000) act as psychological S/R\n4. Previous day high/low are important intraday S/R levels",
};

export function getLessonContent(lessonSlug: string): string {
  return (
    LESSON_CONTENT[lessonSlug] ??
    "This lesson content is being prepared. Check back soon for the full material with examples, charts, and practice exercises."
  );
}

function calculateStats(plan: string): CourseStats {
  const planOrder = { free: 0, pro: 1, premium: 2 };
  const userPlanLevel = planOrder[plan as keyof typeof planOrder] ?? 0;
  const available = COURSES.filter((c) => (planOrder[c.requiredPlan] ?? 0) <= userPlanLevel).length;
  const totalLessons = COURSES.reduce((sum, c) => sum + c.lessonCount, 0);

  return {
    totalCourses: COURSES.length,
    totalLessons,
    availableToYou: available,
    plan,
  };
}

export async function getCourses(plan: string): Promise<CourseListResponse> {
  return {
    courses: COURSES,
    stats: calculateStats(plan),
    updatedAt: new Date().toISOString(),
  };
}

export async function getCourseBySlug(slug: string): Promise<CourseDetailResponse | null> {
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) return null;

  const firstIncomplete = course.lessons.find((l) => !l.completed);
  return {
    course,
    currentLesson: firstIncomplete ?? course.lessons[0] ?? null,
    updatedAt: new Date().toISOString(),
  };
}

export async function markLessonComplete(
  courseSlug: string,
  lessonSlug: string,
): Promise<{ success: boolean }> {
  const course = COURSES.find((c) => c.slug === courseSlug);
  if (!course) return { success: false };

  const lesson = course.lessons.find((l) => l.slug === lessonSlug);
  if (!lesson) return { success: false };

  if (!lesson.completed) {
    lesson.completed = true;
    course.completedCount += 1;
  }
  return { success: true };
}
