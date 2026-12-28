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
    <div className="min-h-screen bg-[#FAF7F2] text-[#141619]">
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-12">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5B5750] transition-colors hover:text-[#6E1423]"
          >
            <ArrowLeft size={14} />
            Back to Home
          </Link>
        </div>

        <Surface className="editorial-panel animate-reveal rounded-3xl p-8 sm:p-10">
          <Form onSubmit={onSubmit}>
            <Fieldset className="w-full">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B8965A]">
                Member Access
              </p>
              <Fieldset.Legend className="font-display mt-1.5 text-4xl font-medium tracking-tight text-[#141619]">
                Sign In
              </Fieldset.Legend>
              <Description className="mb-7 mt-1.5 text-sm text-[#5B5750]">
                Welcome back — enter your credentials to continue.
              </Description>

              <Fieldset.Group className="space-y-5">
                <TextField isRequired name="email" type="email">
                  <Label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B5750]">
                    Email Address
                  </Label>
                  <Input
                    placeholder="you@example.com"
                    variant="secondary"
                    className="w-full rounded-xl border border-[#141619]/12 bg-[#FAF7F2]/60 px-4 py-3 text-sm text-[#141619] placeholder-[#8C867C] transition-all focus:border-[#6E1423] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#6E1423]/10"
                  />
                  <FieldError className="mt-1 text-xs text-[#6E1423]" />
                </TextField>

                <TextField isRequired name="password" type="password">
                  <Label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B5750]">
                    Password
                  </Label>
                  <Input
                    placeholder="••••••••"
                    variant="secondary"
                    className="w-full rounded-xl border border-[#141619]/12 bg-[#FAF7F2]/60 px-4 py-3 text-sm text-[#141619] placeholder-[#8C867C] transition-all focus:border-[#6E1423] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#6E1423]/10"
                  />
                  <FieldError className="mt-1 text-xs text-[#6E1423]" />
                </TextField>
              </Fieldset.Group>

              <Button
                type="submit"
                isDisabled={submitting}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[#6E1423] py-3.5 text-sm font-medium text-[#FAF7F2] shadow-[0_4px_14px_rgba(110,20,35,0.2)] transition-all duration-300 hover:bg-[#4F0D18] disabled:opacity-60"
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

          <p className="mt-8 border-t border-[#141619]/[0.08] pt-6 text-center text-sm text-[#5B5750]">
            New to BloodBridge?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#6E1423] underline decoration-[#6E1423]/30 underline-offset-4 transition-colors hover:text-[#4F0D18]"
            >
              Create an account
            </Link>
          </p>
        </Surface>
      </div>
    </div>
  );
}
