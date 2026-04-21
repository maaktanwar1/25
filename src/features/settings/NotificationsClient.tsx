"use client";

import { Bell, Mail, MessageSquare, Smartphone } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { fadeInUp, stagger } from "@/lib/motion/variants";
import type { Plan } from "@/types/database";

interface NotificationToggle {
  id: string;
  label: string;
  description: string;
  icon: typeof Mail;
  defaultOn: boolean;
  premiumOnly?: boolean;
}

const EMAIL_TOGGLES: NotificationToggle[] = [
  {
    id: "weekly-summary",
    label: "Weekly Summary",
    description: "Market recap and your portfolio highlights every Monday",
    icon: Mail,
    defaultOn: true,
  },
  {
    id: "price-alerts",
    label: "Price Alerts",
    description: "Get notified when watchlist stocks hit your target price",
    icon: Mail,
    defaultOn: true,
  },
  {
    id: "strategy-recs",
    label: "Strategy Recommendations",
    description: "AI-powered strategy suggestions based on market conditions",
    icon: Mail,
    defaultOn: false,
  },
  {
    id: "course-updates",
    label: "Course Updates",
    description: "New lessons and course content announcements",
    icon: Mail,
    defaultOn: false,
  },
];

interface NotificationsClientProps {
  plan: Plan;
}

export function NotificationsClient({ plan }: NotificationsClientProps) {
  const [toggles, setToggles] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const toggle of EMAIL_TOGGLES) {
      initial[toggle.id] = toggle.defaultOn;
    }
    initial.push = false;
    initial.sms = false;
    return initial;
  });

  const handleToggle = useCallback((id: string, checked: boolean) => {
    setToggles((prev) => ({ ...prev, [id]: checked }));
  }, []);

  const handleSave = useCallback(async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    toast.success("Notification preferences saved");
  }, []);

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-6">
      {/* Email Preferences */}
      <motion.div variants={fadeInUp} className="space-y-3">
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4 text-[var(--accent)]" />
          <h3 className="text-sm font-semibold text-[var(--text)]">Email Notifications</h3>
        </div>
        <Card>
          <CardContent className="divide-y divide-[var(--border)] p-0">
            {EMAIL_TOGGLES.map((toggle) => (
              <div key={toggle.id} className="flex items-center justify-between gap-4 p-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[var(--text)]">{toggle.label}</p>
                  <p className="text-xs text-[var(--text-muted)]">{toggle.description}</p>
                </div>
                <Switch
                  checked={toggles[toggle.id] ?? false}
                  onCheckedChange={(checked) => handleToggle(toggle.id, checked)}
                />
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Push Notifications */}
      <motion.div variants={fadeInUp} className="space-y-3">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-[var(--accent)]" />
          <h3 className="text-sm font-semibold text-[var(--text)]">Push Notifications</h3>
        </div>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-medium text-[var(--text)]">Browser Push Notifications</p>
                <p className="text-xs text-[var(--text-muted)]">
                  Get real-time alerts in your browser
                </p>
              </div>
              <Switch
                checked={toggles.push ?? false}
                onCheckedChange={(checked) => handleToggle("push", checked)}
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* SMS Notifications */}
      <motion.div variants={fadeInUp} className="space-y-3">
        <div className="flex items-center gap-2">
          <Smartphone className="h-4 w-4 text-[var(--accent)]" />
          <h3 className="text-sm font-semibold text-[var(--text)]">SMS Notifications</h3>
          <Badge variant="secondary" className="text-[10px]">
            Premium
          </Badge>
        </div>
        <Card className={plan !== "premium" ? "opacity-60" : ""}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-medium text-[var(--text)]">SMS Alerts</p>
                <p className="text-xs text-[var(--text-muted)]">
                  Critical alerts via SMS to your registered mobile number
                </p>
              </div>
              <Switch
                checked={toggles.sms ?? false}
                onCheckedChange={(checked) => handleToggle("sms", checked)}
                disabled={plan !== "premium"}
              />
            </div>
            {plan !== "premium" && (
              <p className="mt-2 text-xs text-[var(--accent)]">
                Upgrade to Premium to enable SMS alerts
              </p>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Save */}
      <motion.div variants={fadeInUp}>
        <Button variant="gold" size="default" onClick={handleSave}>
          <MessageSquare className="mr-2 h-4 w-4" />
          Save Preferences
        </Button>
      </motion.div>
    </motion.div>
  );
}
