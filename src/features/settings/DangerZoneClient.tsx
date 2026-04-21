"use client";

import { AlertTriangle, Download, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { fadeInUp, stagger } from "@/lib/motion/variants";

interface DangerZoneClientProps {
  email: string;
}

export function DangerZoneClient({ email }: DangerZoneClientProps) {
  const [confirmEmail, setConfirmEmail] = useState("");
  const [isExporting, setIsExporting] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const handleExport = useCallback(async () => {
    setIsExporting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsExporting(false);
    toast.success("Data export started. You'll receive an email with the download link.");
  }, []);

  const handleDelete = useCallback(async () => {
    if (confirmEmail !== email) {
      toast.error("Email does not match");
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast.success("Account deletion request submitted");
    setDeleteOpen(false);
  }, [confirmEmail, email]);

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-6">
      {/* Export Data */}
      <motion.div variants={fadeInUp}>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-semibold text-[var(--text)]">Export My Data</h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  Download all your data including watchlists, preferences, and course progress. The
                  export will be sent to your email as a JSON file.
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={handleExport} disabled={isExporting}>
                <Download className="mr-2 h-4 w-4" />
                {isExporting ? "Exporting..." : "Export"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Delete Account */}
      <motion.div variants={fadeInUp}>
        <Card className="border-[var(--bear)]/20">
          <CardContent className="p-5">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--bear)]" />
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--bear)]">Delete Account</h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  Permanently delete your account and all associated data. This action cannot be
                  undone. Active subscriptions will be cancelled immediately.
                </p>
                <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
                  <DialogTrigger
                    render={<Button variant="destructive" size="sm" className="mt-3" />}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete Account
                  </DialogTrigger>
                  <DialogContent className="bg-[var(--surface-1)]">
                    <DialogHeader>
                      <DialogTitle className="text-[var(--bear)]">
                        Confirm Account Deletion
                      </DialogTitle>
                      <DialogDescription>
                        This will permanently delete your account, all data, and cancel any active
                        subscriptions. Type your email to confirm.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-2">
                      <label
                        htmlFor="confirm-email"
                        className="text-sm font-medium text-[var(--text)]"
                      >
                        Type <span className="font-mono text-[var(--bear)]">{email}</span> to
                        confirm
                      </label>
                      <Input
                        id="confirm-email"
                        value={confirmEmail}
                        onChange={(e) => setConfirmEmail(e.target.value)}
                        placeholder={email}
                        className="border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]"
                      />
                    </div>
                    <DialogFooter>
                      <Button
                        variant="destructive"
                        onClick={handleDelete}
                        disabled={confirmEmail !== email}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Permanently Delete
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
