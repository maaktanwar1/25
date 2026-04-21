"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Mail } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { easeOutCubic } from "@/lib/motion/easings";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const forgotSchema = z.object({
  email: z.string().email("Enter a valid email address"),
});

type ForgotFormData = z.infer<typeof forgotSchema>;

export default function ForgotPasswordPage() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotFormData>({
    resolver: zodResolver(forgotSchema),
  });

  async function onSubmit(data: ForgotFormData) {
    setServerError(null);
    const supabase = createClient();

    const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
      redirectTo: `${window.location.origin}/auth/callback?type=recovery`,
    });

    if (error) {
      setServerError(error.message);
      return;
    }

    setSent(true);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: easeOutCubic }}
    >
      <Card className="border-border-default bg-surface-1/80 backdrop-blur-xl">
        <CardHeader className="items-center gap-1 pb-2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="mb-4 text-center"
          >
            <span className="text-h3">
              <span className="text-text-muted">Money</span>{" "}
              <span className="text-accent-gold">Saarthi</span>
            </span>
          </motion.div>
          <h2 className="text-h2 text-text">Reset password</h2>
          <p className="text-caption">
            {sent
              ? "Check your email for a reset link."
              : "Enter your email and we'll send a reset link."}
          </p>
        </CardHeader>

        <CardContent className="pt-2">
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="space-y-4 text-center"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-bull-soft">
                <Mail className="h-6 w-6 text-bull" />
              </div>
              <p className="text-sm text-text-muted">
                If an account exists with that email, you&apos;ll receive a password reset link
                shortly.
              </p>
              <Link
                href="/login"
                className="inline-flex items-center gap-1 text-sm text-accent-gold hover:underline"
              >
                <ArrowLeft className="h-3 w-3" />
                Back to sign in
              </Link>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {serverError && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-lg bg-bear-soft p-3 text-sm text-bear"
                >
                  {serverError}
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4, ease: easeOutCubic }}
                className="space-y-2"
              >
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-text-muted" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className={cn("pl-10", errors.email && "border-bear")}
                    {...register("email")}
                  />
                </div>
                {errors.email && <p className="text-xs text-bear">{errors.email.message}</p>}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.26, duration: 0.4, ease: easeOutCubic }}
              >
                <Button
                  type="submit"
                  variant="gold"
                  size="xl"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending…" : "Send Reset Link"}
                </Button>
              </motion.div>
            </form>
          )}

          {!sent && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.32, duration: 0.3 }}
              className="mt-6 text-center text-sm text-text-muted"
            >
              Remember your password?{" "}
              <Link href="/login" className="text-accent-gold hover:underline">
                Sign in →
              </Link>
            </motion.p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
