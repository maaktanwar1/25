"use client";

import { Camera, Save, User } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { fadeInUp, stagger } from "@/lib/motion/variants";

const EXPERIENCE_OPTIONS = [
  { value: "beginner", label: "Beginner (< 1 year)" },
  { value: "intermediate", label: "Intermediate (1-3 years)" },
  { value: "advanced", label: "Advanced (3-5 years)" },
  { value: "expert", label: "Expert (5+ years)" },
] as const;

const BROKER_OPTIONS = [
  { value: "zerodha", label: "Zerodha" },
  { value: "groww", label: "Groww" },
  { value: "angelone", label: "Angel One" },
  { value: "upstox", label: "Upstox" },
  { value: "icici", label: "ICICI Direct" },
  { value: "hdfc", label: "HDFC Securities" },
  { value: "kotak", label: "Kotak Securities" },
  { value: "other", label: "Other" },
] as const;

interface ProfileFormProps {
  email: string;
  fullName: string | null;
}

export function ProfileForm({ email, fullName }: ProfileFormProps) {
  const [name, setName] = useState(fullName ?? "");
  const [phone, setPhone] = useState("");
  const [experience, setExperience] = useState("beginner");
  const [broker, setBroker] = useState("zerodha");
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = useCallback(async () => {
    setIsSaving(true);
    // Mock save delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSaving(false);
    toast.success("Profile updated successfully");
  }, []);

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-6">
      {/* Avatar section */}
      <motion.div variants={fadeInUp}>
        <Card>
          <CardContent className="flex items-center gap-5 p-5">
            <div className="relative">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--accent-soft)]">
                <User className="h-8 w-8 text-[var(--accent)]" />
              </div>
              <button
                type="button"
                className="absolute -right-1 -bottom-1 flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-3)] hover:text-[var(--text)]"
                aria-label="Change avatar"
              >
                <Camera className="h-3.5 w-3.5" />
              </button>
            </div>
            <div>
              <p className="font-semibold text-[var(--text)]">{name || "Your Name"}</p>
              <p className="text-sm text-[var(--text-muted)]">{email}</p>
              <p className="mt-1 text-xs text-[var(--text-subtle)]">
                Click the camera icon to upload a photo
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Form fields */}
      <motion.div variants={fadeInUp}>
        <Card>
          <CardContent className="space-y-5 p-5">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label htmlFor="profile-name" className="text-sm font-medium text-[var(--text)]">
                Full Name
              </label>
              <Input
                id="profile-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]"
              />
            </div>

            {/* Email (read-only) */}
            <div className="space-y-1.5">
              <label htmlFor="profile-email" className="text-sm font-medium text-[var(--text)]">
                Email
              </label>
              <Input
                id="profile-email"
                value={email}
                readOnly
                disabled
                className="border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)]"
              />
              <p className="text-xs text-[var(--text-subtle)]">Email cannot be changed</p>
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label htmlFor="profile-phone" className="text-sm font-medium text-[var(--text)]">
                Phone Number
              </label>
              <Input
                id="profile-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]"
              />
            </div>

            {/* Trading Experience */}
            <div className="space-y-1.5">
              <span className="text-sm font-medium text-[var(--text)]">Trading Experience</span>
              <Select value={experience} onValueChange={(v) => v != null && setExperience(v)}>
                <SelectTrigger className="w-full border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {EXPERIENCE_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Preferred Broker */}
            <div className="space-y-1.5">
              <span className="text-sm font-medium text-[var(--text)]">Preferred Broker</span>
              <Select value={broker} onValueChange={(v) => v != null && setBroker(v)}>
                <SelectTrigger className="w-full border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {BROKER_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Save button */}
      <motion.div variants={fadeInUp}>
        <Button variant="gold" size="default" onClick={handleSave} disabled={isSaving}>
          <Save className="mr-2 h-4 w-4" />
          {isSaving ? "Saving..." : "Save Changes"}
        </Button>
      </motion.div>
    </motion.div>
  );
}
