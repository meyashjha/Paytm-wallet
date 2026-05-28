import { Suspense } from "react";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../lib/auth";
import { SigninForm } from "./SigninForm";

export default async function SigninPage() {
  const session = await getServerSession(authOptions);

  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-[calc(100vh-57px)] bg-gradient-to-br from-slate-50 via-white to-[#f3f0ff] px-4 py-12">
      <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[1fr_420px]">
        <section className="space-y-5">
          <div className="inline-flex rounded-full border border-[#6a51a6]/20 bg-white/80 px-3 py-1 text-xs font-semibold text-[#6a51a6] shadow-sm">
            Welcome back
          </div>
          <div className="space-y-3">
            <h1 className="max-w-xl text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">
              Sign in to manage your wallet.
            </h1>
            <p className="max-w-xl text-base leading-7 text-slate-600">
              Use your email and password to view your balance, add money, and
              track every transaction.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 text-sm text-slate-600 shadow-sm">
            Need an account first?{" "}
            <Link
              href="/signup"
              className="font-semibold text-[#6a51a6] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6a51a6]/30"
            >
              Sign up here
            </Link>
            .
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/70">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-950">Sign in</h2>
            <p className="mt-1 text-sm text-slate-500">
              Existing users can continue from here.
            </p>
          </div>
          <Suspense fallback={<div className="text-sm text-slate-500">Loading sign-in form...</div>}>
            <SigninForm />
          </Suspense>
        </section>
      </div>
    </main>
  );
}
