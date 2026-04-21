import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { ViewTransitions } from "next-view-transitions";
import { MotionProvider } from "@/components/motion/MotionConfig";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { PostHogProvider } from "@/lib/analytics/posthog-provider";
import "./globals.css";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import { cn } from "@/lib/utils";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  title: {
    default: "Money Saarthi — Indian F&O Trading Analytics",
    template: "%s | Money Saarthi",
  },
  description:
    "Real-time F&O analytics, OI heatmaps, AI strategy recommendations, and market mood tracking for Indian retail traders.",
  keywords: [
    "options trading",
    "F&O analytics",
    "NIFTY",
    "BANKNIFTY",
    "open interest",
    "Indian stock market",
  ],
  authors: [{ name: "Money Saarthi" }],
  metadataBase: new URL("https://moneysaarthi.in"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Money Saarthi",
    title: "Money Saarthi — Indian F&O Trading Analytics",
    description:
      "Real-time F&O analytics, OI heatmaps, AI strategy recommendations for Indian retail traders.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Money Saarthi",
    description: "Indian F&O Trading Analytics for retail traders.",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" className={cn("h-full antialiased", "font-sans", dmSans.variable, jetbrainsMono.variable)}>
        <body className="min-h-full flex flex-col">
          <PostHogProvider>
            <MotionProvider>
              <SmoothScrollProvider>{children}</SmoothScrollProvider>
            </MotionProvider>
          </PostHogProvider>
          <Analytics />
          <SpeedInsights />
        </body>
      </html>
    </ViewTransitions>
  );
}
