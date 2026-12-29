"use client";

import { authClient } from "@/lib/auth-client";
import {
  Button,
  Description,
  FieldError,
  Fieldset,
  Form,
  Input,
  Label,
  Surface,
  TextField,
} from "@heroui/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { ArrowLeft, Loader2 } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeProvider";

export default function SignInPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const credentials = Object.fromEntries(formData.entries());

    try {
      const { error } = await authClient.signIn.email({
        ...credentials,
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message || "Invalid email or password.");
        setSubmitting(false);
        return;
      }

      toast.success("Welcome back.");
      router.push("/");
    } catch {
      toast.error("Unable to sign in. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-300">
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-12">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)] transition-colors hover:text-[#650D1B] dark:hover:text-[#C5A46D]"
          >
            <ArrowLeft size={14} />
            Back to Home
          </Link>
          <ThemeToggle />
        </div>

        <Surface className="editorial-panel animate-reveal rounded-3xl p-8 sm:p-10">
          <Form onSubmit={onSubmit}>
            <Fieldset className="w-full">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A46D]">
                Member Access
              </p>
              <Fieldset.Legend className="font-display mt-1.5 text-4xl font-medium tracking-tight text-[var(--text-primary)]">
                Sign In
              </Fieldset.Legend>
              <Description className="mb-7 mt-1.5 text-sm text-[var(--text-secondary)]">
                Welcome back — enter your credentials to continue.
              </Description>

              <Fieldset.Group className="space-y-5">
                <TextField isRequired name="email" type="email">
                  <Label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    Email Address
                  </Label>
                  <Input
                    placeholder="you@example.com"
                    variant="secondary"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-all focus:border-[#650D1B] dark:focus:border-[#C5A46D] focus:bg-[var(--bg-surface)] focus:outline-none focus:ring-4 focus:ring-[#650D1B]/10"
                  />
                  <FieldError className="mt-1 text-xs text-[#A6192E]" />
                </TextField>

                <TextField isRequired name="password" type="password">
                  <Label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    Password
                  </Label>
                  <Input
                    placeholder="••••••••"
                    variant="secondary"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-all focus:border-[#650D1B] dark:focus:border-[#C5A46D] focus:bg-[var(--bg-surface)] focus:outline-none focus:ring-4 focus:ring-[#650D1B]/10"
                  />
                  <FieldError className="mt-1 text-xs text-[#A6192E]" />
                </TextField>
              </Fieldset.Group>

              <Button
                type="submit"
                isDisabled={submitting}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[#650D1B] py-3.5 text-sm font-medium text-[#FAF8F3] shadow-[0_4px_14px_rgba(101,13,27,0.22)] transition-all duration-300 hover:bg-[#A6192E] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Signing In…
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
            </Fieldset>
          </Form>

          <p className="mt-8 border-t border-[var(--border-subtle)] pt-6 text-center text-sm text-[var(--text-secondary)]">
            New to BloodBridge?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#650D1B] dark:text-[#C5A46D] underline decoration-[#650D1B]/30 underline-offset-4 transition-colors hover:text-[#A6192E]"
            >
              Create an account
            </Link>
          </p>
        </Surface>
      </div>
    </div>
  );
}
