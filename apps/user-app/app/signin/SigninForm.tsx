"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { Button } from "@repo/ui/button";

type Feedback = {
  message: string;
} | null;

const getSafeCallbackUrl = (value: string | null) => {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/dashboard";
  }

  return value;
};

export function SigninForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<Feedback>(null);

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const callbackUrl = getSafeCallbackUrl(searchParams.get("callbackUrl"));

        setFeedback(null);

        startTransition(async () => {
          const result = await signIn("credentials", {
            email: String(formData.get("email") || ""),
            password: String(formData.get("password") || ""),
            redirect: false,
            callbackUrl,
          });

          if (result?.error) {
            setFeedback({
              message: "That email and password combination did not work.",
            });
            return;
          }

          router.replace(callbackUrl);
          router.refresh();
        });
      }}
    >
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
        <label htmlFor="password" className="block text-sm font-medium text-slate-800">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Your password"
          required
          className="block min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-950 shadow-inner transition focus:border-[#6a51a6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6a51a6]/30"
        />
      </div>

      {feedback ? (
        <div
          role="alert"
          className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900 shadow-sm"
        >
          <div className="font-semibold">Sign in failed</div>
          <div className="mt-1 text-xs opacity-80">{feedback.message}</div>
        </div>
      ) : null}

      <Button
        type="submit"
        disabled={isPending}
        className="min-h-11 w-full rounded-xl bg-[#6a51a6] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#59438d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6a51a6]/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Signing in..." : "Sign in"}
      </Button>

      <p className="text-center text-sm text-slate-500">
        New here?{" "}
        <Link
          href="/signup"
          className="font-semibold text-[#6a51a6] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6a51a6]/30"
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}
