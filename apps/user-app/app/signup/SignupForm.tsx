"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Button } from "@repo/ui/button";
import { signupUser } from "../lib/actions/signup";

type Feedback = {
  type: "success" | "error";
  message: string;
} | null;

export function SignupForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<Feedback>(null);

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        setFeedback(null);

        startTransition(async () => {
          const result = await signupUser(formData);
          if (!result.ok) {
            setFeedback({ type: "error", message: result.message });
            return;
          }

          setFeedback({ type: "success", message: result.message });

          const signinResult = await signIn("credentials", {
            email: String(formData.get("email") || ""),
            password: String(formData.get("password") || ""),
            redirect: false,
          });

          if (signinResult?.error) {
            setFeedback({
              type: "error",
              message:
                "Your account was created, but automatic sign-in failed. Please sign in manually.",
            });
            router.push("/signin");
            return;
          }

          router.replace("/dashboard");
          router.refresh();
        });
      }}
    >
      <div className="space-y-2">
        <label htmlFor="name" className="block text-sm font-medium text-slate-800">
          Full name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Yash Jha"
          required
          minLength={2}
          className="block min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-950 shadow-inner transition focus:border-[#6a51a6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6a51a6]/30"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="block text-sm font-medium text-slate-800">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          placeholder="you@example.com"
          required
          className="block min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-950 shadow-inner transition focus:border-[#6a51a6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6a51a6]/30"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="number" className="block text-sm font-medium text-slate-800">
          Phone number
        </label>
        <input
          id="number"
          name="number"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="9876543210"
          required
          className="block min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-950 shadow-inner transition focus:border-[#6a51a6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6a51a6]/30"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="password" className="block text-sm font-medium text-slate-800">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          required
          minLength={8}
          className="block min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-950 shadow-inner transition focus:border-[#6a51a6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6a51a6]/30"
        />
        <p className="text-xs text-slate-500">Use at least 8 characters.</p>
      </div>

      {feedback ? (
        <div
          role="status"
          className={`rounded-2xl border p-4 text-sm shadow-sm ${
            feedback.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-rose-200 bg-rose-50 text-rose-900"
          }`}
        >
          <div className="font-semibold">
            {feedback.type === "success" ? "Account ready" : "Signup failed"}
          </div>
          <div className="mt-1 text-xs opacity-80">{feedback.message}</div>
        </div>
      ) : null}

      <Button
        type="submit"
        disabled={isPending}
        className="min-h-11 w-full rounded-xl bg-[#6a51a6] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#59438d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6a51a6]/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Creating account..." : "Create account"}
      </Button>

      <p className="text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link
          href="/signin"
          className="font-semibold text-[#6a51a6] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6a51a6]/30"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
