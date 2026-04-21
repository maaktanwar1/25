"use client";

import { AlertTriangle, Clock, Copy, ExternalLink, Key, Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { fadeInUp, stagger } from "@/lib/motion/variants";
import type { Plan } from "@/types/database";

interface ApiKey {
  id: string;
  name: string;
  keyPreview: string;
  createdAt: string;
  lastUsed: string | null;
}

const MOCK_KEYS: ApiKey[] = [
  {
    id: "key_1",
    name: "Production",
    keyPreview: "ms_live_****...a3f2",
    createdAt: "2026-03-15T10:00:00Z",
    lastUsed: "2026-04-18T14:30:00Z",
  },
  {
    id: "key_2",
    name: "Development",
    keyPreview: "ms_test_****...b7e1",
    createdAt: "2026-04-01T08:00:00Z",
    lastUsed: null,
  },
];

interface ApiKeysClientProps {
  plan: Plan;
}

export function ApiKeysClient({ plan }: ApiKeysClientProps) {
  const [keys, setKeys] = useState<ApiKey[]>(plan === "premium" ? MOCK_KEYS : []);
  const isPremium = plan === "premium";

  const handleGenerate = useCallback(() => {
    const newKey: ApiKey = {
      id: `key_${Date.now()}`,
      name: `Key ${keys.length + 1}`,
      keyPreview: `ms_live_****...${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
      lastUsed: null,
    };
    setKeys((prev) => [...prev, newKey]);
    toast.success("API key generated. Copy it now — it won't be shown again.");
  }, [keys.length]);

  const handleRevoke = useCallback((id: string) => {
    setKeys((prev) => prev.filter((k) => k.id !== id));
    toast.success("API key revoked");
  }, []);

  const handleCopy = useCallback((preview: string) => {
    navigator.clipboard.writeText(preview);
    toast.success("Key copied to clipboard");
  }, []);

  if (!isPremium) {
    return (
      <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
        <Card>
          <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)]">
              <Key className="h-7 w-7 text-[var(--accent)]" />
            </div>
            <div>
              <h3 className="font-semibold text-[var(--text)]">API Access is Premium Only</h3>
              <p className="mt-1 max-w-sm text-sm text-[var(--text-muted)]">
                Upgrade to Premium to access the Money Saarthi API for programmatic trading data.
              </p>
            </div>
            <Button
              variant="gold"
              size="default"
              onClick={() => (window.location.href = "/checkout?plan=premium")}
            >
              Upgrade to Premium
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-6">
      {/* Rate limits info */}
      <motion.div variants={fadeInUp}>
        <Card className="border-[var(--accent)]/10">
          <CardContent className="flex items-center gap-3 p-4">
            <Clock className="h-4 w-4 shrink-0 text-[var(--accent)]" />
            <p className="text-sm text-[var(--text-muted)]">
              Rate limit: <span className="font-semibold text-[var(--text)]">60 requests/min</span>{" "}
              per API key.{" "}
              <button
                type="button"
                className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
              >
                View docs
                <ExternalLink className="h-3 w-3" />
              </button>
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Generate button */}
      <motion.div variants={fadeInUp}>
        <Button variant="gold" size="default" onClick={handleGenerate}>
          <Plus className="mr-2 h-4 w-4" />
          Generate New Key
        </Button>
      </motion.div>

      {/* Keys table */}
      <motion.div variants={fadeInUp}>
        {keys.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center">
              <p className="text-sm text-[var(--text-muted)]">
                No API keys yet. Generate one to get started.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Key</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Last Used</TableHead>
                  <TableHead className="w-[100px]" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {keys.map((key) => (
                  <TableRow key={key.id}>
                    <TableCell className="text-sm font-medium text-[var(--text)]">
                      {key.name}
                    </TableCell>
                    <TableCell>
                      <code className="rounded bg-[var(--surface-3)] px-1.5 py-0.5 font-mono text-xs text-[var(--text-muted)]">
                        {key.keyPreview}
                      </code>
                    </TableCell>
                    <TableCell className="text-sm text-[var(--text-muted)]">
                      {new Date(key.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </TableCell>
                    <TableCell className="text-sm text-[var(--text-muted)]">
                      {key.lastUsed
                        ? new Date(key.lastUsed).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                          })
                        : "Never"}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          className="rounded-md p-1.5 text-[var(--text-subtle)] transition-colors hover:bg-[var(--surface-3)] hover:text-[var(--text)]"
                          onClick={() => handleCopy(key.keyPreview)}
                          aria-label="Copy key"
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          className="rounded-md p-1.5 text-[var(--text-subtle)] transition-colors hover:bg-[var(--bear)]/10 hover:text-[var(--bear)]"
                          onClick={() => handleRevoke(key.id)}
                          aria-label="Revoke key"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </motion.div>

      {/* Warning */}
      <motion.div variants={fadeInUp}>
        <div className="flex items-start gap-2 rounded-lg border border-[var(--bear)]/10 bg-[var(--bear)]/5 p-3">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--bear)]" />
          <p className="text-xs text-[var(--text-muted)]">
            Keep your API keys secret. Do not share them in client-side code or public repositories.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
